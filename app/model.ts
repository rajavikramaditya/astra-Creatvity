import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Product } from "./data";

function painted(draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  draw(canvas.getContext("2d")!);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
// Softboxes and dark flags reflected by the rounded glass and cap.
function studio() {
  const map = painted((c) => {
    const grad = c.createLinearGradient(0, 0, 0, 512);
    ["#ffeede", "#77717a", "#11080b", "#170008", "#a23b38", "#160009"].forEach(
      (v, i) => grad.addColorStop(i / 5, v),
    );
    c.fillStyle = grad;
    c.fillRect(0, 0, 1024, 512);
    for (const [x, w, y, h] of [
      [22, 90, 90, 300],
      [185, 26, 100, 245],
      [245, 120, 80, 300],
      [560, 45, 100, 240],
      [630, 8, 110, 185],
      [795, 78, 85, 260],
      [950, 25, 40, 355],
    ]) {
      const g = c.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, "#fffdf6");
      g.addColorStop(0.24, "#fff8eb");
      g.addColorStop(1, "#ffffff22");
      c.fillStyle = g;
      c.fillRect(x, y, w, h);
    }
  });
  map.mapping = T.EquirectangularReflectionMapping;
  return map;
}
export function mount(
  canvas: HTMLCanvasElement,
  p: Product,
  tone: string,
  hero: boolean,
  onReady: () => void,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, innerWidth < 650 ? 1.35 : 1.7),
  );
  renderer.transmissionResolutionScale = 0.6;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 1, 0.1, 50);
  scene.environment = studio();
  scene.environmentIntensity = 1.5;
  const root = new T.Group(),
    model = new T.Group();
  scene.add(root);
  root.add(model);
  const light = new T.DirectionalLight(0xffeee1, 1.55);
  light.position.set(-4, 4, 5);
  scene.add(light);
  const rim = new T.DirectionalLight(0xffb292, 2.4);
  rim.position.set(4, 2, -4);
  scene.add(rim);
  const metal = new T.MeshPhysicalMaterial({
    color: 0xffede0,
    metalness: 1,
    roughness: 0.115,
    clearcoat: 0.28,
  });
  const dark = new T.MeshStandardMaterial({
    color: 0x210608,
    metalness: 0.67,
    roughness: 0.22,
  });
  const glass = new T.MeshPhysicalMaterial({
    color: tone ? "#fff6e8" : "#ff9393",
    transmission: 0.93,
    thickness: 0.31,
    ior: 1.51,
    roughness: 0.07,
    clearcoat: 0.85,
    clearcoatRoughness: 0.075,
    envMapIntensity: 0.5,
  });
  const fill = new T.MeshPhysicalMaterial({
    color: tone || "#58000e",
    roughness: 0.33,
    metalness: 0.16,
    clearcoat: 0.38,
    emissive: tone ? "#130b06" : "#200003",
  });
  if (!tone) {
    fill.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        "#include <color_fragment>\nfloat side = smoothstep(0.0,0.83,abs(normalize(vViewPosition).x*10.0+0.23)); diffuseColor.rgb *= mix(vec3(0.23),vec3(3.2,0.74,0.9),side);",
      );
    };
  }
  function mesh(g: T.BufferGeometry, m: T.Material, y = 0) {
    const part = new T.Mesh(g, m);
    part.position.y = y;
    model.add(part);
    return part;
  }
  function turn(profile: number[][], material: T.Material) {
    return mesh(
      new T.LatheGeometry(
        profile.map(([r, y]) => new T.Vector2(r, y)),
        96,
      ),
      material,
    );
  }
  function ring(r: number, y: number, h: number, m: T.Material) {
    turn(
      [
        [0, y],
        [r - 0.015, y],
        [r, y + 0.012],
        [r, y + h - 0.012],
        [r - 0.015, y + h],
        [0, y + h],
      ],
      m,
    );
  }
  function print(r: number, y: number, h: number, flat = false) {
    const ink = painted((c) => {
      c.fillStyle =
        flat || (tone && p.id !== "midnight-muse") ? "#3c1014" : "#fff1d9";
      c.textAlign = "center";
      c.font = "88px Times New Roman";
      c.fillText("A F T E R  A L L", 512, h > 1 ? 145 : 266, 880);
      if (h > 1) {
        c.font = "52px Arial";
        c.fillText(p.name.toUpperCase().split("").join(" "), 512, 314, 850);
        c.font = "35px Arial";
        c.fillText(p.type.toUpperCase(), 512, 375);
        c.font = "32px Arial";
        c.fillText(p.size.toUpperCase(), 512, 480);
      }
    });
    ink.anisotropy = 4;
    const label = mesh(
      flat
        ? new T.PlaneGeometry(1.75, 0.84)
        : new T.CylinderGeometry(
            r + 0.006,
            r + 0.006,
            h,
            80,
            1,
            true,
            -1.02,
            2.04,
          ),
      new T.MeshBasicMaterial({
        map: ink,
        transparent: true,
        depthWrite: false,
      }),
      y,
    );
    if (flat) label.position.z = 0.42;
    label.renderOrder = 5;
  }
  if (p.id === "first-light") {
    mesh(
      new RoundedBoxGeometry(2.7, 1.94, 0.83, 8, 0.29),
      new T.MeshStandardMaterial({ color: 0xffe3bb, roughness: 0.48 }),
    );
    print(1, 0, 0.8, true);
  } else if (p.id === "midnight-muse") {
    ring(0.41, -1.84, 1.65, dark);
    ring(0.42, -0.27, 0.105, metal);
    ring(0.336, -0.16, 0.9, metal);
    const bullet = turn(
      [
        [0, 0.64],
        [0.269, 0.64],
        [0.27, 1.47],
        [0.266, 1.53],
        [0.24, 1.58],
        [0.2, 1.61],
        [0, 1.615],
      ],
      fill,
    );
    const a = bullet.geometry.attributes.position;
    for (let i = 0; i < a.count; i++)
      if (a.getY(i) > 1) a.setY(i, a.getY(i) + a.getX(i) * 0.76);
    bullet.geometry.computeVertexNormals();
    print(0.41, -0.99, 0.39);
  } else if (["soft-focus", "night-fall"].includes(p.id)) {
    const powder = p.id === "soft-focus";
    ring(1.27, -0.72, 0.92, fill);
    ring(1.31, -0.8, 1.04, glass);
    ring(1.28, 0.24, 0.05, dark);
    turn(
      [
        [0, 0.29],
        [1.26, 0.29],
        [1.29, 0.32],
        [1.3, 0.43],
        [1.28, 0.6],
        [1.245, 0.67],
        [1.16, 0.735],
        [0.94, 0.79],
        [0.52, 0.821],
        [0, 0.833],
      ],
      powder ? dark : metal,
    );
    ring(1.305, 0.31, 0.04, metal);
    print(1.31, -0.21, 0.85);
    if (powder) model.scale.y = 0.69;
  } else {
    ring(0.647, -1.765, 0.165, tone ? metal : dark);
    turn(
      [
        [0, -1.58],
        [0.54, -1.58],
        [0.59, -1.55],
        [0.603, -1.5],
        [0.603, 0.48],
        [0.58, 0.54],
        [0.43, 0.58],
        [0.4, 0.66],
        [0, 0.66],
      ],
      fill,
    );
    turn(
      [
        [0, -1.8],
        [0.51, -1.8],
        [0.6, -1.795],
        [0.64, -1.78],
        [0.669, -1.74],
        [0.68, -1.67],
        [0.68, 0.48],
        [0.675, 0.54],
        [0.653, 0.6],
        [0.61, 0.635],
        [0.47, 0.65],
        [0.455, 0.69],
        [0.45, 0.78],
        [0, 0.78],
      ],
      glass,
    );
    ring(0.453, 0.687, 0.06, dark);
    ring(0.486, 0.746, 0.125, metal);
    ring(0.48, 0.87, 0.032, dark);
    const cap = turn(
      [
        [0, 0.902],
        [0.486, 0.902],
        [0.534, 0.916],
        [0.563, 0.95],
        [0.606, 1.07],
        [0.637, 1.22],
        [0.641, 1.32],
        [0.628, 1.43],
        [0.591, 1.53],
        [0.535, 1.61],
        [0.45, 1.68],
        [0.35, 1.728],
        [0.22, 1.759],
        [0.12, 1.772],
        [0, 1.776],
      ],
      p.id === "glass-veil" ? dark : metal,
    );
    const verts = cap.geometry.attributes.position;
    for (let i = 0; i < verts.count; i++) {
      const v = verts.getY(i) - 0.9;
      verts.setY(i, verts.getY(i) + v * verts.getX(i) * 0.46);
      verts.setX(i, verts.getX(i) + 0.13 * v);
    }
    cap.geometry.computeVertexNormals();
    if (p.id === "liquid-light") model.scale.set(0.77, 1, 0.77);
    print(0.68, -0.48, 1.38);
  }
  let visible = false,
    raf = 0,
    drawn = false,
    dirty = true,
    x = 0,
    y = 0,
    drag = 0,
    down = false,
    last = 0,
    progress = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const broad = ["first-light", "night-fall", "soft-focus"].includes(p.id);
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dirty = true;
    wake();
  };
  function wake() {
    if (visible && !raf) raf = requestAnimationFrame(frame);
  }
  function frame() {
    raf = 0;
    if (!visible) return;
    const scroll =
      hero && !reduced
        ? Math.min(
            1,
            Math.max(
              0,
              -canvas.closest("section")!.getBoundingClientRect().top /
                innerHeight,
            ),
          )
        : 0;
    const yaw = drag + x * 0.35,
      tilt = (hero ? -0.27 : -0.11) + x * 0.06 + scroll * 1.08;
    const pitch = (broad ? 0.26 : -0.045) + y * 0.16;
    const delta =
      Math.abs(root.rotation.y - yaw) +
      Math.abs(root.rotation.z - tilt) +
      Math.abs(root.rotation.x - pitch) +
      Math.abs(progress - scroll);
    if (!dirty && delta < 0.001) return;
    const k = !drawn || reduced ? 1 : 0.115;
    root.rotation.y += (yaw - root.rotation.y) * k;
    root.rotation.x += (pitch - root.rotation.x) * k;
    root.rotation.z += (tilt - root.rotation.z) * k;
    progress += (scroll - progress) * k;
    const distance =
      Math.max(broad ? 7 : 8.55, (broad ? 6.5 : 4.65) / camera.aspect) *
      (1 - progress * 0.075);
    camera.position.set(
      Math.sin(progress * 1.65) * distance,
      progress * 1.7,
      Math.cos(progress * 1.65) * distance,
    );
    camera.lookAt(0, progress * 0.045, 0);
    scene.environmentRotation.y = progress * 0.89 + x * 0.16;
    renderer.render(scene, camera);
    if (!drawn) {
      onReady();
      drawn = true;
    }
    dirty = false;
    wake();
  }
  function move(e: PointerEvent) {
    if (down) {
      drag += (e.clientX - last) * 0.015;
      last = e.clientX;
    }
    if (!reduced) {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
    }
    wake();
  }
  function press(e: PointerEvent) {
    last = e.clientX;
    down = true;
    canvas.setPointerCapture(e.pointerId);
  }
  function release() {
    down = false;
  }
  function key(e: KeyboardEvent) {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      drag += e.key === "ArrowLeft" ? -0.4 : 0.4;
      wake();
    }
  }
  canvas.addEventListener("pointerdown", press);
  canvas.addEventListener("lostpointercapture", release);
  canvas.addEventListener("keydown", key);
  window.addEventListener("pointermove", move);
  window.addEventListener("scroll", wake);
  const obs = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  obs.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  return () => {
    cancelAnimationFrame(raf);
    obs.disconnect();
    ro.disconnect();
    canvas.removeEventListener("pointerdown", press);
    canvas.removeEventListener("lostpointercapture", release);
    canvas.removeEventListener("keydown", key);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("scroll", wake);
    model.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
    scene.environment?.dispose();
    renderer.dispose();
  };
}

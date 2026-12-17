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
  onReady: () => void, black:HTMLImageElement, white:HTMLImageElement,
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
  const wash = p.id === "first-light", jar = p.id === "night-fall", serum = p.id === "second-skin";
  const lid = new T.Group();
  model.add(lid);
  const porcelain = new T.MeshPhysicalMaterial({color:0xffe6ca,roughness:.33,clearcoat:.32});
  const coral = new T.MeshStandardMaterial({color:0xf05434});
  function print(r:number,y:number,h:number){
    const light=wash || (tone && p.id!=="midnight-muse");
    const ink=painted(c=>{
      const aspect=r*2/h;
      c.canvas.height=Math.round(1024/aspect);
      const H=c.canvas.height;
      c.fillStyle=light?"#2e1314":"#fff3db";
      c.textAlign="center";
      const w=Math.min(560,H*.69);
      c.drawImage(light?black:white,512-w/2,H*.04,w,w*.57);
      if(p.id==="midnight-muse") return;
      function line(txt:string,size:number,offset:number){
        c.font=size+"px Arial";
        c.fillText(txt,512,H*offset,870);
      }
      c.font=Math.min(119,H*.18)+"px Times New Roman";
      c.fillText(p.name,512,H*.62,800);
      line(p.type.toUpperCase(),Math.min(54,H*.094),.76);
      line((wash?"01   CLEANSE   /   AM + PM":serum?"02   PRESS   /   AM + PM":jar?"03   SEAL   /   PM":"AFTER ALL   /   COLOUR")+"     •     "+p.size,Math.min(45,H*.08),.95);
    });
    ink.anisotropy=8;
    function wrap(texture:T.Texture,angle:number){
      mesh(new T.CylinderGeometry(r+.009,r+.009,h,80,1,true,angle-1,2),
        new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}),y).renderOrder=5;
    }
    wrap(ink,0);
    if(!tone)wrap(painted(c=>{
      c.textAlign="center";c.fillStyle=light?"#311012":"#ffeede";
      c.font="48px Arial";
      [p.name.toUpperCase(),...p.ritual.match(/.{1,30}(?:\s|$)/g)!,p.size].forEach((l,i)=>c.fillText(l,512,70+i*77,850))
    }),Math.PI)
  }
  function movable(start:number){
    model.children.slice(start).forEach(o=>lid.add(o));
  }
  if(wash || serum){
    const r=wash?.64:.765, top=wash?.66:.13;
    turn([[0,-1.79],[r-.12,-1.79],[r-.03,-1.77],[r,-1.7],[r,top],[r-.012,top+.07],[r-.05,top+.14],[r-.15,top+.2],[.37,top+.23],[.33,top+.27],[.33,top+.42],[.28,top+.42],[.28,top+.21],[0,top+.18]],wash?porcelain:glass);
    if(serum){
      turn([[0,-1.64],[.61,-1.64],[.685,-1.58],[.696,.09],[.685,.13],[0,.13]],fill);
      ring(.342,.41,.05,metal);
    }
    print(r,wash?-.49:-.705,wash?1.93:1.54);
    if(wash){
      ring(.389,.94,.34,dark);ring(.393,.95,.045,metal);
      ring(.16,1.28,.31,metal);
      const start=model.children.length;
      ring(.28,1.52,.21,dark);
      mesh(new RoundedBoxGeometry(1.19,.14,.39,5,.06),dark,1.717).position.x=.33;
      mesh(new RoundedBoxGeometry(.16,.15,.23,4,.04),dark,1.61).position.x=.842;
      movable(start);
    }else{
      const start=model.children.length;
      ring(.437,.505,.457,metal); ring(.44,.536,.032,coral);
      turn([[0,.95],[.255,.95],[.236,1.03],[.212,1.09],[.211,1.56],[.20,1.64],[.16,1.71],[.103,1.758],[0,1.78]],porcelain);
      turn([[0,-1.36],[.048,-1.36],[.05,-1.23],[.095,-1.12],[.095,.52],[0,.52]],glass);
      ring(.064,-1.1,1.3,new T.MeshPhysicalMaterial({color:0xffad61,clearcoat:1}));
      movable(start);
    }
  } else if(jar){
    ring(1.26,-.64,.96,fill);
    turn([[0,-.81],[1.21,-.81],[1.32,-.78],[1.365,-.69],[1.365,.16],[1.34,.23],[1.25,.25],[1.25,.34],[1.19,.34],[1.19,.18]],glass);
    ring(1.32,.212,.039,metal);
    print(1.365,-.245,.83);
    const cream=turn([[0,.57],[.17,.48],[.41,.405],[.78,.37],[1.18,.336],[1.19,.32]],porcelain);
    const pos=cream.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),z=pos.getZ(i),r=Math.hypot(x,z);
      pos.setY(i,pos.getY(i)+.08*r*(1.2-r)*Math.sin(4*Math.atan2(x,z)+r*7))
    }
    cream.geometry.computeVertexNormals();
    const start=model.children.length;
    ring(1.347,.26,.54,dark);ring(1.35,.27,.036,metal);ring(1.19,.8,.025,metal);
    movable(start);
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
  const broad = ["night-fall", "soft-focus"].includes(p.id);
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
      (hero || canvas.closest(".display")) && !reduced
        ? Math.min(
            1,
            Math.max(
              0,
              -canvas.closest("section,.display")!.getBoundingClientRect().top /
                (innerHeight*.69),
            ),
          )
        : 0;
    const yaw = drag + x * 0.35,
      tilt = (hero ? -0.27 : -0.11) + x * 0.06 + scroll * .27;
    const pitch = (broad ? 0.26 : 0.025) + y * 0.16;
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
    const reveal=Math.min(1,progress*1.2);
    lid.position.y=wash?-.19*Math.sin(reveal*Math.PI):reveal*(jar?1.22:2.08);
    lid.rotation.y=wash?0:reveal*2.4;
    model.position.y=wash?0:-lid.position.y*.5;
    const distance =
      Math.max(broad ? 7 : 8.55, (broad ? 6.5 : 4.65) / camera.aspect) *
      (1 + progress * (serum?.48:jar?.16:0));
    camera.position.set(
      Math.sin(progress * .58) * distance,
      progress * (jar?3:1.2),
      Math.cos(progress * .58) * distance,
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

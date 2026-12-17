"use client";
import { useEffect, useRef, useState } from "react";
import { Product } from "./data";
export function Viewer({
  product,
  hero = false,
  tone = "",
}: {
  product: Product;
  hero?: boolean;
  tone?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    let stop: (() => void) | undefined,
      active = true;
    const fallback = () => setReady(false);
    setReady(false);
    const obs = new IntersectionObserver(
      ([item]) => {
        if (!item.isIntersecting) return;
        obs.disconnect();
        Promise.all([import("./model"), ...["mark","ivory"].map(name=>{const img=new Image(); img.src="/"+name+".svg"; return img.decode().then(()=>img)})] as const)
          .then(([{ mount },black,white]) => {
            if (
              active &&
              el.getContext("webgl2", { alpha: true, antialias: true })
            )
              stop = mount(el, product, tone, hero, () => setReady(true),black,white);
          })
          .catch(fallback);
      },
      { rootMargin: "250px" },
    );
    obs.observe(el);
    el.addEventListener("webglcontextlost", fallback);
    return () => {
      active = false;
      obs.disconnect();
      stop?.();
      el.removeEventListener("webglcontextlost", fallback);
    };
  }, [product, hero, tone]);
  return (
    <div className={"viewer " + (ready ? "loaded" : "")}>
      <img
        alt={product.name + " " + product.type}
        src={"/" + product.id + ".webp"}
      />
      <canvas
        tabIndex={ready ? 0 : -1}
        ref={ref}
        aria-label={
          product.name + " in 3D. Drag or use left and right arrows to rotate."
        }
      />
    </div>
  );
}

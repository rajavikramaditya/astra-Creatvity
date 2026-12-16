"use client";
import Link from "next/link";
import { useState } from "react";
import { money, Product, note } from "../../data";
import { Viewer } from "../../viewer";
import { useBag, Arrow } from "../../shop";
export default function Detail({ p }: { p: Product }) {
  const [shade, set] = useState(Object.keys(p.shades || {})[0] || "");
  const { rows, change } = useBag();
  const qty = rows.find((r) => r.id === p.id && r.shade === shade)?.qty || 0;
  return (
    <>
      <div className="detail">
        <div className="display">
          <Viewer product={p} tone={p.shades?.[shade]} />
          <small>Drag to rotate</small>
        </div>
        <div className="info">
          <Link href="/collection">← &nbsp; Collection</Link>
          <h1>{p.name}</h1>
          <small>
            {p.type} &nbsp; / &nbsp; {p.size}
          </small>
          <p>{p.copy}</p>
          {p.shades && (
            <fieldset>
              <legend>Shade — {shade}</legend>
              {Object.entries(p.shades).map(([name, color]) => (
                <button
                  key={name}
                  style={{ background: color }}
                  aria-label={name}
                  title={name}
                  aria-pressed={name === shade}
                  onClick={() => set(name)}
                />
              ))}
            </fieldset>
          )}
          <button className="buy" onClick={() => change(p.id, shade, qty + 1)}>
            Add to bag <span>{money(p.price)}</span>
          </button>
          <div role="status">
            {qty > 0 && (
              <Link className="under" href="/bag">
                {qty} in bag · View bag <Arrow />
              </Link>
            )}
          </div>
          <details>
            <summary>The ritual</summary>
            <p>{p.ritual}</p>
          </details>
          <p className="note">{note}</p>
        </div>
      </div>
      <div className="closeup">
        <img
          alt="Campaign detail"
          src={
            "/" +
            (p.id === "midnight-muse"
              ? "lip"
              : p.id === "second-skin"
                ? "dew"
                : p.id === "night-fall"
                  ? "silk"
                  : "ritual") +
            ".webp"
          }
        />
        <img alt="Ruby glass in light" src="/ruby.webp" />
      </div>
    </>
  );
}

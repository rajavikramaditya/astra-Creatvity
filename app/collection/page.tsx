"use client";
import Link from "next/link";
import { useState } from "react";
import { products, money, path, note } from "../data";
export default function Collection() {
  const [filter, set] = useState(0);
  return (
    <div className="shop wrap">
      <small>AFTER ALL / SHOP</small>
      <h1>
        The <em>Collection</em>
      </h1>
      <div className="filters">
        {["All products", "Skincare", "Colour"].map((n, i) => (
          <button key={n} aria-pressed={filter === i} onClick={() => set(i)}>
            {n}
          </button>
        ))}
      </div>
      <p className="note">{note}</p>
      <div className="shelf">
        {products
          .filter((p, i) => !filter || (filter === 1 ? i < 3 : i >= 3))
          .map((p) => (
            <Link key={p.id} href={path(p)}>
              <div className="plate">
                <img src={"/" + p.id + ".webp"} alt={p.type} />
              </div>
              <h3>{p.name}</h3>
              <p>
                {p.type} <span>{money(p.price)}</span>
              </p>
            </Link>
          ))}
      </div>
    </div>
  );
}

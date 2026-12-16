"use client";
import Link from "next/link";
import { products, money, path } from "../data";
import { useBag, Arrow } from "../shop";
export default function Bag() {
  const { rows, change } = useBag();
  const items = rows.map((r) => ({
    ...r,
    p: products.find((p) => p.id === r.id)!,
  }));
  return (
    <div className="bag wrap">
      <small>AFTER ALL</small>
      <h1>
        Shopping <em>Bag</em>
      </h1>
      {!items.length ? (
        <p>Your bag is empty.</p>
      ) : (
        <>
          {items.map(({ id, shade, p, qty }) => (
            <div className="item" key={id + shade}>
              <Link href={path(p)}>
                <img src={"/" + id + ".webp"} alt={p.name} />
              </Link>
              <div>
                <Link href={path(p)}>
                  <h3>{p.name}</h3>
                </Link>
                {shade || p.type} · {p.size}
                <br />
                <button className="remove" onClick={() => change(id, shade, 0)}>
                  Remove
                </button>
              </div>
              <div className="qty">
                <button
                  disabled={qty <= 1}
                  aria-label={"Decrease " + p.name}
                  onClick={() => change(id, shade, qty - 1)}
                >
                  −
                </button>
                {qty}
                <button
                  aria-label={"Increase " + p.name}
                  onClick={() => change(id, shade, qty + 1)}
                >
                  +
                </button>
              </div>
              <span>{money(p.price * qty)}</span>
            </div>
          ))}
          <h3 className="total">
            Subtotal{" "}
            <span>
              {money(items.reduce((a, r) => a + r.p.price * r.qty, 0))}
            </span>
          </h3>
          <p>Preview prices only. Checkout is unavailable until launch.</p>
        </>
      )}
      <Link className="under" href="/collection">
        Continue shopping <Arrow />
      </Link>
    </div>
  );
}

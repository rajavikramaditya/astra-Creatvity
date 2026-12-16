"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, createContext, useContext } from "react";
import { products, path } from "./data";
type Row = { id: string; shade: string; qty: number };
const Cart = createContext({
  rows: [] as Row[],
  change: (_id: string, _shade: string, _qty: number) => {},
});
export const useBag = () => useContext(Cart);
export function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="27"
      height="24"
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M1 12H26M18 4l8 8-8 8" />
    </svg>
  );
}
export function Shop({ children }: { children: React.ReactNode }) {
  const [rows, set] = useState<Row[]>([]),
    [query, search] = useState(""),
    [menu, toggle] = useState(false);
  const route = usePathname(),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("after-all") || "[]");
      if (Array.isArray(saved))
        set(
          saved.filter(
            (r) =>
              r &&
              products.some((p) => r.id === p.id) &&
              Number.isSafeInteger(r.qty) &&
              r.qty > 0 &&
              typeof r.shade === "string",
          ),
        );
    } catch {}
  }, []);
  function change(id: string, shade: string, qty: number) {
    const next = rows.slice();
    const index = next.findIndex((r) => r.id === id && r.shade === shade);
    if (index >= 0)
      next.splice(index, 1, ...(qty > 0 ? [{ id, shade, qty }] : []));
    else if (qty > 0) next.push({ id, shade, qty });
    set(next);
    try {
      localStorage.setItem("after-all", JSON.stringify(next));
    } catch {}
  }
  function open(nav: boolean) {
    toggle(nav);
    search("");
    dialog.current?.showModal();
  }
  const links = (
    <>
      <Link href="/collection">Shop</Link>
      <Link href="/#ritual">The Ritual</Link>
      <Link href="/story">Our Story</Link>
    </>
  );
  const matches = products.filter((p) =>
    (p.name + " " + p.type).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Cart.Provider value={{ rows, change }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={route === "/" ? "light" : ""}>
        <nav>{links}</nav>
        <button className="hamb" onClick={() => open(true)} aria-label="Menu">
          <svg width="26" height="18" stroke="currentColor">
            <path d="M0 4h24M0 13h18" />
          </svg>
        </button>
        <Link href="/" className="brand">
          AFTER ALL
        </Link>
        <div className="actions">
          <button aria-label="Search" onClick={() => open(false)}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              width="22"
            >
              <circle cx="10" cy="10" r="7.5" />
              <path d="m16 16 6 6" />
            </svg>
          </button>
          <Link
            href="/bag"
            aria-label={
              "Shopping bag, " + rows.reduce((a, r) => a + r.qty, 0) + " items"
            }
          >
            <svg
              width="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
            >
              <path d="M4 7H20L21 22H3ZM8 9V5a4 4 0 018 0v4" />
            </svg>
            <span>Bag</span> ({rows.reduce((a, r) => a + r.qty, 0)})
          </Link>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label={menu ? "Menu" : "Search"}
        onClick={(e) => {
          if (e.target === dialog.current || (e.target as Element).closest("a"))
            dialog.current?.close();
        }}
      >
        <div>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            ×
          </button>
          {menu ? (
            links
          ) : (
            <>
              <input
                aria-label="Find a product"
                placeholder="Search the collection"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              {matches.map((p) => (
                <Link href={path(p)} key={p.id}>
                  {p.name} <small>{p.type}</small>
                </Link>
              ))}
              {!matches.length && <p>No matches. Try “serum”.</p>}
            </>
          )}
        </div>
      </dialog>
      <main id="main" key={route}>
        {children}
      </main>
      <footer>
        <div className="mark">
          <svg
            viewBox="0 0 102 62"
            width="98"
            fill="currentColor"
            aria-label="After All"
          >
            <path
              d="M2 60 22 2 42 60M11 31H101"
              stroke="currentColor"
              strokeWidth="1.7"
              fill="none"
            />
            <text x="34" y="25" fontSize="23" letterSpacing="2">
              FTER
            </text>
            <text x="47" y="59" fontSize="24">
              LL.
            </text>
          </svg>
        </div>
        <nav>
          {links}
          <Link href="/bag">Shopping Bag</Link>
        </nav>
        <small>© AFTER ALL 2026</small>
      </footer>
    </Cart.Provider>
  );
}

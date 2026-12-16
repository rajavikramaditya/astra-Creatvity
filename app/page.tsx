"use client";
import Link from "next/link";
import { useState } from "react";
import { products, path } from "./data";
import { Viewer } from "./viewer";
import { Arrow } from "./shop";
function Exhibit({ hero = false }: { hero?: boolean }) {
  const [index, select] = useState(0);
  const p = products[index];
  const controls = (
    <div className="controls">
      {[-1, 1].map((n) => (
        <button
          aria-label={n === 1 ? "Next product" : "Previous product"}
          key={n}
          onClick={() =>
            select((index + n + products.length) % products.length)
          }
        >
          <Arrow angle={n === 1 ? 0 : 180} />
        </button>
      ))}
    </div>
  );
  if (hero)
    return (
      <section className="opening">
        <div className="hero">
          <Viewer
            key={p.id}
            product={p}
            hero
            tone={Object.values(p.shades || {})[0]}
          />
          <div className="lead">
            <h1>
              Beauty in
              <br />
              <em>Every</em>
              <br />
              Dimension
            </h1>
            <Link className="cta" href="/collection">
              Shop the collection <Arrow />
            </Link>
          </div>
          <div className="base">
            <a href="#texture" className="scroll">
              <Arrow angle={90} /> Scroll to explore
            </a>
            <div className="selector">
              <Link href={path(p)} aria-live="polite">
                <small>0{index + 1} / 07</small>
                {p.name}
              </Link>
              {controls}
            </div>
          </div>
        </div>
      </section>
    );
  return (
    <section className="exhibit">
      <div>
        <small>03 &nbsp; / &nbsp; The collection</small>
        <h2>{p.name}</h2>
        <p>{p.type}</p>
        <Link className="under" href={path(p)}>
          Discover product <Arrow />
        </Link>
      </div>
      <Viewer key={p.id} product={p} tone={Object.values(p.shades || {})[0]} />
      {controls}
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Exhibit hero />
      <section id="texture" className="split">
        <img
          loading="lazy"
          src="/dew.webp"
          alt="Golden serum with suspended droplets"
        />
        <div>
          <small>02 &nbsp; / &nbsp; The texture</small>
          <h2>
            From a drop
            <br />
            <em>to a veil.</em>
          </h2>
          <p>
            Second Skin begins as a bead of light on your fingertips. Press it
            in and watch the glint soften to a sheen.
          </p>
          <Link className="under" href="/product/second-skin">
            Explore the serum <Arrow />
          </Link>
        </div>
      </section>
      <Exhibit />
      <section className="canvas">
        <img
          loading="lazy"
          src="/face.webp"
          alt="A drop of serum catching the light on a cheek"
        />
        <div>
          <small>04 &nbsp; / &nbsp; The human canvas</small>
          <h2>
            Skin in its
            <br />
            <em>own light.</em>
          </h2>
          <Link className="under" href="/story">
            Our story <Arrow />
          </Link>
        </div>
        <img
          loading="lazy"
          src="/lip.webp"
          alt="An oxblood lip in warm light"
        />
      </section>
      <section id="ritual" className="split">
        <div>
          <small>05 &nbsp; / &nbsp; The ritual</small>
          <h2>
            After <em>hours.</em>
          </h2>
          <p>
            Three steps from the last light of the day to the first moment of
            rest.
          </p>
          {[1, 0, 2].map((i, n) => (
            <Link className="step" href={path(products[i])} key={i}>
              <small>0{n + 1}</small>
              {products[i].type}
              <Arrow />
            </Link>
          ))}
        </div>
        <img
          loading="lazy"
          src="/ritual.webp"
          alt="The evening collection in garnet and chrome"
        />
      </section>
      <section className="final">
        <small>06 &nbsp; / &nbsp; AFTER ALL</small>
        <h2>
          When the day falls away,
          <br />
          <em>you remain.</em>
        </h2>
        <Link className="cta" href="/collection">
          Shop the collection <Arrow />
        </Link>
      </section>
    </>
  );
}

import Link from "next/link";
import { Arrow } from "../shop";
export const metadata = { title: "Our Story" };
export default function Story() {
  return (
    <>
      <section className="split story">
        <div>
          <small>Our story</small>
          <h1>
            After the
            <br />
            <em>last light.</em>
          </h1>
          <p>
            There’s a moment at the end of the day when the mirror belongs to
            you again. The colour comes off. The water runs warm. Your hands
            slow down.
          </p>
          <p>That’s where AFTER ALL began.</p>
        </div>
        <img alt="Evening light on bare skin" src="/face.webp" />
      </section>
      <section className="split">
        <img src="/silk.webp" alt="A fold of evening cream" />
        <div>
          <small>The evening ritual</small>
          <h2>
            Three <em>textures.</em>
          </h2>
          <p>
            We built the collection around the way one texture gives way to
            another. A solid cleanser becomes lather. A drop of serum disappears
            into a veil. A scoop of cream leaves a soft finish.
          </p>
          <Link className="under" href="/#ritual">
            Meet the ritual <Arrow />
          </Link>
        </div>
      </section>
      <section className="final">
        <h2>
          Beauty in <em>Every</em> Dimension
        </h2>
        <Link href="/collection" className="cta">
          Explore the collection <Arrow />
        </Link>
      </section>
    </>
  );
}

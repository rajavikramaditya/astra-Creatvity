"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { projects } from "./projects";
import Enquiry from "./enquiry";

function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M3 12H21M13 4l8 8-8 8" />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand flex items-center gap-2" href="#home">
      <svg width="39" height="33" viewBox="0 0 44 36" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 34 14 2h8L8 34zm12 0L26 2h8L20 34zm12 0 9-21 10 21z"
        />
      </svg>
      Afterform
    </a>
  );
}
const services = [
  [
    "Brand identity",
    "Naming, positioning, typography and visual systems. We test the identity on the things people will actually hold, read and use.",
  ],
  [
    "Digital experiences",
    "From the first wireframe to the production build, we design and develop editorial websites, digital products and online stores.",
  ],
  [
    "Art direction",
    "Campaign concepts, object studies, styling and image making for launches across print and digital.",
  ],
  [
    "Motion & 3D",
    "Animated identities, title sequences, product films and interactive prototypes that give a brand its own rhythm.",
  ],
];
type Panel = "reel" | "enquiry" | "menu" | number;
export default function Home() {
  const [slide, setSlide] = useState(0);
  const [panel, setPanel] = useState<Panel | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  function open(value: Panel) {
    setPanel(value);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  function close() {
    dialog.current?.close();
  }
  function change(dir: number) {
    setSlide((i) => (i + dir + projects.length) % projects.length);
  }
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          observer.unobserve(e.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const nav = (
    <>
      {["Work", "Studio", "Services"].map((n) => (
        <a key={n} href={"#" + n.toLowerCase()} onClick={close}>
          {n}
        </a>
      ))}
    </>
  );
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <main>
        <section
          id="home"
          className="hero"
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" && art.current)
              art.current.style.transform =
                "translate(" +
                (e.clientX / innerWidth - 0.5) * 20 +
                "px," +
                (e.clientY / innerHeight - 0.5) * 15 +
                "px)";
          }}
        >
          <header className="flex items-center justify-between">
            <Brand />
            <nav className="desktop flex gap-10">{nav}</nav>
            <div className="flex items-center gap-4">
              <button className="pill" onClick={() => open("enquiry")}>
                Let’s talk <Arrow angle={-45} />
              </button>
              <button
                className="menu"
                aria-label="Open menu"
                onClick={() => open("menu")}
              >
                <span />
                <span />
              </button>
            </div>
          </header>
          <div className="intro">
            <div className="label">
              <span className="dot" />
              Independent digital studio
            </div>
            <h1>
              Afterform<sup>®</sup>
            </h1>
            <p>
              We design brands, digital experiences
              <br />
              and motion for a world in flux.
            </p>
            <button
              className="play flex items-center gap-3"
              onClick={() => open("reel")}
            >
              <span className="disc">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="18"
                  viewBox="0 0 16 18"
                >
                  <path fill="currentColor" d="M1 1L15 9 1 17Z" />
                </svg>
              </span>
              Play showreel <small>00:18</small>
            </button>
          </div>
          <div
            className="stage"
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = start.current - e.changedTouches[0].clientX;
              if (Math.abs(dx) > 45) change(Math.sign(dx));
            }}
          >
            <div ref={art}>
              {projects.map((p, i) => (
                <Image
                  key={p.name}
                  src={"/form" + i + ".webp"}
                  alt={p.material + " sculpture"}
                  width={1254}
                  height={1254}
                  unoptimized
                  preload={i === 0}
                  aria-hidden={slide !== i}
                  className={slide === i ? "active" : ""}
                />
              ))}
            </div>
          </div>
          <div className="bar flex items-center justify-between">
            <a href="#work" className="scroll flex items-center gap-3">
              <Arrow angle={90} />
              <span>Scroll to explore</span>
            </a>
            <div className="controls flex items-center gap-2">
              <span
                aria-live="polite"
                className="counter flex items-center gap-4"
              >
                0{slide + 1}
                <i />
                <span>03</span>
              </span>
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  className="circle"
                  aria-label={(d === 1 ? "Next" : "Previous") + " sculpture"}
                  onClick={() => change(d)}
                >
                  <Arrow angle={d === 1 ? 0 : 180} />
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="work" className="blockpad">
          <div className="flex items-baseline justify-between">
            <h2>Selected work</h2>
            <span className="label">(01—03)</span>
          </div>
          <div className="gallery">
            {projects.map((p, i) => (
              <button
                key={p.name}
                className="project reveal"
                onClick={() => open(i)}
              >
                <span className="frame">
                  <Image
                    src={"/work" + i + ".webp"}
                    alt=""
                    width={622}
                    height={622}
                    unoptimized
                  />
                  {i === 0 && <b>Fold</b>}
                </span>
                <span className="flex justify-between items-center mt-4">
                  <strong>{p.name}</strong>
                  <Arrow angle={-45} />
                </span>
                <span>{p.type}</span>
              </button>
            ))}
          </div>
        </section>
        <section id="studio" className="blockpad dark">
          <div className="label">
            <span className="dot" />
            The studio
          </div>
          <h2 className="reveal">
            Before we draw a logo, we make something move.
          </h2>
          <div className="story">
            <Image
              src="/work3.webp"
              width={622}
              height={622}
              unoptimized
              alt="Sunlight across worktables in a design studio"
            />
            <p>
              Afterform is an independent team of designers, developers and
              motion artists. We start with a small experiment. A sheet of paper
              folded to a beat. A bottle held up to the light.
              <br />
              <br />
              We build on that first gesture until you can recognise the same
              idea in a wordmark, a website and a film.
            </p>
          </div>
        </section>
        <section id="services" className="blockpad">
          <h2>Services</h2>
          {services.map(([title, body], i) => (
            <details key={title} name="service">
              <summary>
                <small>0{i + 1}</small>
                {title}
                <span>+</span>
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </section>
        <footer className="blockpad">
          <div className="label">Project enquiries</div>
          <button onClick={() => open("enquiry")}>
            Let’s talk <Arrow angle={-45} />
          </button>
          <div className="flex justify-between items-center border-t pt-6">
            <Brand />
            <a className="flex items-center gap-2" href="#home">
              Back to top <Arrow angle={-90} />
            </a>
          </div>
        </footer>
      </main>
      <dialog
        aria-label={
          typeof panel === "number" ? projects[panel].name : String(panel)
        }
        ref={dialog}
        onClose={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className={panel === "reel" ? "cinema" : ""}
      >
        <div className="inside">
          <button className="close circle" aria-label="Close" onClick={close}>
            ×
          </button>
          {panel === "menu" && <nav className="mobile">{nav}</nav>}
          {panel === "reel" && (
            <video
              src="/reel.mp4"
              aria-label="Silent montage of studio projects"
              autoPlay
              muted
              playsInline
              controls
            />
          )}
          {panel === "enquiry" && <Enquiry />}
          {typeof panel === "number" && (
            <article key={panel}>
              <div className="label">Concept project / 0{panel + 1}</div>
              <h2>{projects[panel].name}</h2>
              <p>{projects[panel].story}</p>
              <div className="grid grid-cols-2 my-6">
                {["work", "form"].map((k) => (
                  <Image
                    key={k}
                    width={622}
                    height={622}
                    src={"/" + k + panel + ".webp"}
                    unoptimized
                    alt={
                      k === "form"
                        ? projects[panel].material
                        : projects[panel].name
                    }
                  />
                ))}
              </div>
              <p>{projects[panel].detail}</p>
              <button
                className="pill mt-8"
                onClick={() => open((panel + 1) % 3)}
              >
                Next project <Arrow />
              </button>
            </article>
          )}
        </div>
      </dialog>
    </>
  );
}

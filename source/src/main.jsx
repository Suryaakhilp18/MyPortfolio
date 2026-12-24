import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Menu,
  X,
  Phone,
  Mail,
  MessageCircle,
  Waves,
  Wallet,
  ChefHat,
  HeartPulse,
  ChartSpline,
  ShoppingBasket,
  Bus,
  MapPin,
  Move,
  Code2,
  Globe,
  Database,
  Bot,
  ChartColumn,
  Download,
  Map as MapIcon,
} from "lucide-react";
import gsap from "gsap";
import { motion, drag, reduced } from "./motion";
import { profile as p, projects, skills, services } from "./data";
import "@fontsource-variable/geist/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./style.css";
document.title = p.name + " | " + p.role;
const nav = services.length
  ? [...p.nav.slice(0, 3), "Services", ...p.nav.slice(3)]
  : p.nav;
function Loader() {
  const [done, end] = useState(reduced.matches || !!location.hash);
  useEffect(() => {
    if (done) return;
    const obj = { n: 0 },
      counter = document.querySelector(".count");
    const tl = gsap.timeline({ onComplete: () => end(true) });
    tl.to(obj, {
      n: 100,
      duration: 1.32,
      ease: "power2.inOut",
      onUpdate() {
        counter.textContent = Math.floor(obj.n);
      },
    })
      .from(
        ".loader b",
        { filter: "blur(12px)", opacity: 0, stagger: 0.07, duration: 0.38 },
        0,
      )
      .to(".loader", {
        clipPath:
          "polygon(0 8%,100% 8%,100% 32%,0 32%,0 46%,100% 46%,100% 71%,0 71%,0 90%,100% 90%,100% 96%,0 96%)",
        x: 14,
        duration: 0.07,
      })
      .to(".loader", { x: -24, y: 22, duration: 0.08 })
      .to(".loader", { opacity: 0, duration: 0.18 });
    return () => tl.kill();
  }, [done]);
  return (
    !done && (
      <div className="loader">
        <strong className="count">0</strong>
        <div>
          {p.tagline.split(" ").map((w, i) => (
            <b key={i}>{w} </b>
          ))}
        </div>
      </div>
    )
  );
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <em>{p.brand[0]}</em>
      {p.brand.slice(1)}.
    </a>
  );
}
function Links({ close }) {
  return nav.map((x) => (
    <a key={x} href={"#" + x.toLowerCase()} onClick={close}>
      {x}
    </a>
  ));
}
function Header() {
  const [open, set] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") set(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="glass flex items-center justify-between">
      <Brand />
      <nav className={open ? "opened" : ""}>
        <Links close={() => set(false)} />
      </nav>
      <a className="btn primary" href="#contact" onClick={() => set(false)}>
        Let’s talk <ArrowUpRight />
      </a>
      <button
        className="toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Social() {
  return (
    <div className="socials">
      <a href={p.github} target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.24.75-.54v-2.1c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.91.1-.71.38-1.2.69-1.47-2.44-.27-5-1.22-5-5.43 0-1.2.43-2.18 1.14-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.72.77 1.14 1.75 1.14 2.95 0 4.22-2.57 5.15-5.01 5.42.4.34.75 1.01.75 2.04v3.07c0 .3.19.65.76.54A11 11 0 0 0 12 1"
          />
        </svg>
        GitHub
      </a>
      <a href={p.linkedin} target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1M5 9v10h3V9zm1.5-4.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4M10 9v10h3v-5.3c0-2.8 3.3-2.8 3.3 0V19h3v-6c0-5-4.8-4.9-6.3-2.7V9Z"
            fillRule="evenodd"
          />
        </svg>
        LinkedIn
      </a>
      <a href={"mailto:" + p.email}>
        <Mail />
        Email
      </a>
    </div>
  );
}
function Portrait() {
  const strips = [
    [0, 12, 23, 57],
    [13.6, 14, 10, 78],
    [29.2, 41.6, 0, 100],
    [72.4, 14, 13, 76],
    [88, 12, 27, 52],
  ];
  return (
    <div className="art">
      <div className="portrait" role="img" aria-label={p.name}>
        {strips.map(([x, width, y, height], i) => (
          <div
            className="slice"
            key={i}
            style={{
              left: x + "%",
              top: y + "%",
              width: width + "%",
              height: height + "%",
            }}
          >
            <div className="drag" onPointerDown={drag}>
              <div className="shard">
                <div
                  className="photo"
                  style={{
                    backgroundImage: "url(" + p.photo + ")",
                    width: 10000 / width + "%",
                    height: 10000 / height + "%",
                    left: (-100 * x) / width + "%",
                    top: (-100 * y) / height + "%",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <small>
        <Move size={14} />
        Drag to interact
      </small>
    </div>
  );
}
function Hero() {
  return (
    <section id="home" className="hero wrap">
      <div className="banner">
        <Portrait />
        <div className="copy">
          <div className="label">{p.role}</div>
          <h1>
            {p.display}
            <em>.</em>
          </h1>

          <p>{p.intro}</p>
          <div className="flex gap-3 actions">
            <a className="btn primary" href="#projects">
              Explore my work <ArrowDown />
            </a>
            <a className="btn" href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <Social />
        </div>
      </div>
      <div className="baseline flex justify-between">
        <a href="#stats">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <span>
          <MapPin size={15} />
          {p.location}
        </span>
      </div>
    </section>
  );
}
function Stats() {
  return (
    <div id="stats" className="wrap glass stats">
      {p.stats.map(([n, label]) => (
        <div className="stat" key={label}>
          <strong>{n}</strong>
          <p>{label}</p>
          <i />
        </div>
      ))}
    </div>
  );
}
const icons = {
  Waves,
  Wallet,
  Mail,
  ChefHat,
  HeartPulse,
  Chart: ChartSpline,
  Basket: ShoppingBasket,
  Bus,
  Map: MapIcon,
};
function Cover({ project: a, i, still }) {
  const Icon = icons[a.icon];
  return (
    <div
      className={"cover cover" + i}
      style={{ "--tone": a.color, "--delay": -i * 1.4 + "s" }}
      aria-hidden="true"
    >
      <svg
        className="lines"
        viewBox="0 0 400 200"
        preserveAspectRatio="xMidYMid slice"
      >
        {Array.from({ length: 24 }, (_, j) =>
          i % 3 === 0 ? (
            <path
              key={j}
              d={
                "M-10 " +
                (60 + j * 6) +
                " Q120 " +
                (240 - j * 4) +
                " 220 " +
                (62 + j * 6) +
                " T430 " +
                (80 + j * 6)
              }
            />
          ) : i % 3 === 1 ? (
            <ellipse
              key={j}
              cx="200"
              cy="100"
              rx={65 + j * 7}
              ry={28 + j * 4}
              transform={"rotate(" + j * 4 + " 200 100)"}
            />
          ) : (
            <rect
              key={j}
              x={150 - j * 7}
              y={50 - j * 5}
              width={100 + 14 * j}
              height={100 + j * 10}
              rx="23"
              transform={"rotate(" + j * 3 + " 200 100)"}
            />
          ),
        )}
      </svg>
      <div className={still ? "" : "flip"}>
        <Icon strokeWidth={1.5} />
        {!still && <strong>{a.category}</strong>}
      </div>
    </div>
  );
}
function Modal({ index, set }) {
  const a = projects[index],
    dialog = useRef();
  useEffect(() => {
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  function step(d) {
    set((index + d + projects.length) % projects.length);
  }
  return (
    <dialog
      ref={dialog}
      onClose={() => set(null)}
      onClick={(e) => {
        if (e.target === dialog.currentTarget) set(null);
      }}
      aria-labelledby="projectTitle"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <article>
        <Cover project={a} i={index} still />
        <button
          className="close"
          aria-label="Close project"
          onClick={() => set(null)}
        >
          <X />
        </button>
        <div className="p-6 md:p-8">
          <h3 id="projectTitle">{a.title}</h3>
          <p className="my-4">{a.description}</p>
          <Pills data={a.tags} />
          <div className="mt-7 flex gap-3 items-center">
            <a
              className="mr-auto flex gap-2"
              href={a.url}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub <ArrowUpRight />
            </a>
            <button aria-label="Previous" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </article>
    </dialog>
  );
}
function Work() {
  const [index, set] = useState(null);
  return (
    <section id="projects">
      <div className="stage wrap">
        <div className="flex justify-between items-center">
          <h2>Projects</h2>
          <a className="link" href={p.github + "?tab=repositories"}>
            GitHub <ArrowUpRight />
          </a>
        </div>
        <div className="gallery">
          {projects.map((a, i) => (
            <button
              key={a.title}
              className="card"
              onClick={() => set(i)}
              aria-label={a.title}
            >
              <Cover project={a} i={i} />
              <span>
                {a.title} <ArrowUpRight size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>
      {index !== null && <Modal index={index} set={set} />}
    </section>
  );
}
function Pills({ data }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {data.map((x) => (
        <span className="pill" key={x}>
          {x}
        </span>
      ))}
    </div>
  );
}
function About() {
  return (
    <section className="wrap blockspace about" id="about">
      <div>
        <h2>About me</h2>
        <p className="my-7">{p.bio}</p>
        <Pills data={p.focus} />
        <a href={p.resume} className="link mt-7" download>
          Download resume <Download size={18} />
        </a>
      </div>
      <div className="education glass">
        <div className="label">Education</div>
        <h3>{p.education[0]}</h3>
        {p.education.slice(1).map((x) => (
          <p key={x}>{x}</p>
        ))}
        <Pills data={p.tools} />
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section id="skills" className="wrap blockspace">
      <h2>Skills</h2>
      <div className="cards">
        {skills.map(([name, tools, use], i) => {
          const Icon = [Code2, Globe, Database, Bot, ChartColumn][i];
          return (
            <div className="glass skill" key={name}>
              <Icon />
              <h3>{name}</h3>
              <p>{tools}</p>
              <small>{use}</small>
              {p.levels[name] && <p>{p.levels[name]}</p>}
            </div>
          );
        })}
      </div>
      <div className="tiles">
        {skills.flatMap(([, tools], i) =>
          tools.split(", ").map((t) => {
            const Icon = [Code2, Globe, Database, Bot, ChartColumn][i];
            return (
              <div key={t}>
                <Icon size={18} />
                {t}
              </div>
            );
          }),
        )}
      </div>
    </section>
  );
}
function Contact() {
  const [status, set] = useState(""),
    enabled = p.formspree || p.web3forms,
    phone = p.phone.replace(/\D/g, "");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      f = new FormData(form);
    if (!enabled) {
      location.href =
        "mailto:" +
        p.email +
        "?subject=" +
        encodeURIComponent("Portfolio inquiry from " + f.get("name")) +
        "&body=" +
        encodeURIComponent(f.get("message") + "\n\n" + f.get("email"));
      return;
    }
    set("Sending…");
    try {
      if (!p.formspree) f.append("access_key", p.web3forms);
      const res = await fetch(
        p.formspree
          ? "https://formspree.io/f/" + p.formspree
          : "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: f,
          signal: AbortSignal.timeout(20000),
        },
      );
      const data = await res.json();
      if (!res.ok || !(p.formspree ? data.ok === true : data.success === true))
        throw Error();
      set("Message sent. Thank you!");
      form.reset();
    } catch {
      set("Delivery not confirmed. Please email me directly.");
    }
  }
  return (
    <section id="contact" className="wrap blockspace contact">
      <div>
        <h2>Get in touch</h2>
        <div className="available">
          <i />
          {p.available}
        </div>
        <a href={"https://wa.me/" + phone}>
          <MessageCircle /> WhatsApp
        </a>
        <a href={"tel:+" + phone}>
          <Phone /> {p.phone}
        </a>
        <a href={"mailto:" + p.email}>
          <Mail />
          {p.email}
        </a>
        <div className="profiles">
          <a href={p.github}>
            GitHub repositories <ArrowUpRight />
          </a>
          <a href={p.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>
      <form onSubmit={submit} className="glass">
        <label>
          Name
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Email
          <input autoComplete="email" type="email" name="email" required />
        </label>
        <label>
          Message
          <textarea name="message" required rows="4" />
        </label>
        <button className="btn primary" disabled={status === "Sending…"}>
          {enabled ? "Send message" : "Open email draft"} <ArrowUpRight />
        </button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
function App() {
  useEffect(motion, []);
  return (
    <>
      <Loader />
      <div className="ambient">
        {Array.from({ length: 45 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 31) % 100) + "%",
              top: ((i * 47) % 100) + "%",
              animationDelay: -i * 0.74 + "s",
            }}
          />
        ))}
      </div>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Work />
        <About />
        {services.length > 0 && (
          <section className="wrap blockspace" id="services">
            <h2>Services</h2>
            {services.map(([name, price], i) => (
              <div
                className="service"
                key={name}
                onPointerMove={(e) =>
                  e.currentTarget.style.setProperty(
                    "--x",
                    e.clientX -
                      e.currentTarget.getBoundingClientRect().left +
                      "px",
                  )
                }
              >
                {i + 1}. {name}
                <span>{price}</span>
              </div>
            ))}
          </section>
        )}
        <Skills />
        <Contact />
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-6">
        <Brand />
        <div>
          <Links />
        </div>
        <div>
          <a href={p.github}>GitHub</a>
          <a href={p.linkedin}>LinkedIn</a>
          <a href={"mailto:" + p.email}>Email</a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);

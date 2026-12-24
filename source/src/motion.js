import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CatmullRomCurve3, Vector3 } from "three";
gsap.registerPlugin(ScrollTrigger);
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export function drag(e) {
  if (reduced.matches || e.button !== 0) return;
  const el = e.currentTarget,
    x = e.clientX,
    y = e.clientY;
  el.setPointerCapture(e.pointerId);
  el.onpointermove = (ev) => {
    let dx = gsap.utils.clamp(-130, 130, ev.clientX - x),
      dy = gsap.utils.clamp(-100, 100, ev.clientY - y);
    gsap.to(el, {
      x: dx,
      y: dy,
      rotation: dx / 12,
      duration: 0.1,
      overwrite: true,
    });
  };
  el.onlostpointercapture = () => {
    el.onpointermove = null;
    gsap.to(el, {
      x: 0,
      y: 0,
      rotation: 0,
      overwrite: true,
      duration: 1.2,
      ease: "elastic.out(1,.34)",
    });
  };
}
export function motion() {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const hero = document.querySelector(".hero"),
      portrait = hero.querySelector(".portrait");
    function tilt(e) {
      if (e.pointerType === "mouse")
        gsap.to(portrait, {
          rotateY: 4 * (e.clientX / innerWidth - 0.5),
          rotateX: 4 * (0.5 - e.clientY / innerHeight),
          duration: 0.55,
          overwrite: "auto",
        });
    }
    hero.addEventListener("pointermove", tilt);
    gsap.utils.toArray(".about>div,.skill,.contact>div,form").forEach((el, i) =>
      gsap.from(el, {
        y: 34,
        autoAlpha: 0,
        duration: 0.68,
        delay: (i % 2) * 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 96%", once: true },
      }),
    );
    gsap.to(".slice", {
      xPercent: (i) => [-27, -12, 6, 29, 8][i],
      yPercent: (i) => [10, -24, -22, 10, 28][i],
      rotation: (i) => (i - 2) * 16,
      opacity: 0,
      ease: "power1.in",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "85% top",
        scrub: 0.4,
      },
    });
    gsap.utils.toArray(".stat").forEach((el) => {
      const num = el.querySelector("strong"),
        n = +num.textContent;
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 95%" } })
        .fromTo(
          num,
          { textContent: 0 },
          {
            textContent: n,
            snap: { textContent: Number.isInteger(n) ? 1 : 0.01 },
            duration: 1,
          },
        )
        .from(el.querySelector("i"), { scaleX: 0, duration: 1 }, 0);
    });
    const gallery = document.querySelector(".gallery"),
      cards = [...gallery.children];
    let webgl = false;
    try {
      webgl = !!document.createElement("canvas").getContext("webgl2");
    } catch {}
    if (
      webgl &&
      innerHeight > 595 &&
      CSS.supports("transform-style", "preserve-3d")
    ) {
      gallery.classList.add("animated");
      const curve = new CatmullRomCurve3(
        [
          [-0.65, 0.6, -670],
          [0.28, 0.22, -165],
          [-0.26, -0.05, 40],
          [0.27, -0.26, -130],
          [0, -0.46, -300],
        ].map((v) => new Vector3(...v)),
      );
      const set = cards.map((c) => gsap.quickSetter(c, "css"));
      function render(p) {
        const w = gallery.clientWidth,
          h = gallery.clientHeight;
        cards.forEach((card, i) => {
          const t = p * 0.93 + (8 - i) * 0.052,
            point = curve.getPointAt(Math.min(1, t));
          const k = gsap.utils.clamp(0, 1, (p - 0.4 - i * 0.035) / 0.31),
            s = 1 - k * k * (3 - 2 * k);
          set[i]({
            x:
              (w * 0.5 - card.offsetLeft - card.offsetWidth / 2 + point.x * w) *
              s,
            y:
              (h * 0.5 - card.offsetTop - card.offsetHeight / 2 + point.y * h) *
              s,
            z: point.z * s,
            rotationY: point.x * 68 * s,
            rotationZ: point.x * 24 * s,
            scale: 1 + s * (w < 600 ? -0.28 : -0.1),
          });
        });
      }
      ScrollTrigger.create({
        trigger: ".stage",
        start: "top top",
        end: () => "+=" + innerHeight * (innerWidth < 700 ? 1 : 1.6),
        pin: true,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });
    }
    let last = 0;
    function spark(e) {
      if (e.pointerType !== "mouse" || performance.now() - last < 34) return;
      last = performance.now();
      const dot = document.createElement("i");
      dot.className = "spark";
      document.body.append(dot);
      gsap.fromTo(
        dot,
        { left: e.clientX, top: e.clientY },
        {
          x: Math.random() * 24 - 12,
          y: 25,
          scale: 0,
          opacity: 0,
          duration: 0.55,
          onComplete: () => dot.remove(),
        },
      );
    }
    window.addEventListener("pointermove", spark);
    return () => {
      gallery.classList.remove("animated");
      hero.removeEventListener("pointermove", tilt);
      window.removeEventListener("pointermove", spark);
      gsap.set(cards, { clearProps: "transform" });
    };
  });
  return () => mm.revert();
}

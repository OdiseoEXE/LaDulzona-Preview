
"use client";

import { useEffect, useRef, useState } from "react";
import { Btn } from "./ui";
import { asset } from "@/lib/asset";

const T = "LA DULZONA";

const Pane = ({
  on,
  right = false,
  children,
}: {
  on: boolean;
  right?: boolean;
  children: React.ReactNode;
}) => (
  <div
    inert={!on}
    className={`pointer-events-none absolute inset-0 flex items-center px-6 max-md:justify-center max-md:text-center md:px-[6.5vw] ${
      right ? "justify-end text-right" : ""
    }`}
  >
    <div
      className={`w-full max-w-xl transition-all duration-700 ease-out ${
        on
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      }`}
    >
      {children}
    </div>
  </div>
);

const h2 =
  "font-serif text-4xl font-semibold leading-[1.05] text-marfil sm:text-5xl md:text-7xl";

export default function ScrollHero() {
  const wrap = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);

    const w = wrap.current;
    const v = vid.current;

    if (!w || !v) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let target = 0;
    let cur = 0;
    let last = -1;
    let raf = 0;

    v.muted = true;
    v.pause();

    const read = () => {
      const r = w.getBoundingClientRect();

      const distance = r.height - window.innerHeight;

      target = Math.min(
        1,
        Math.max(0, -r.top / distance)
      );

      setStage(
        target < 0.2
          ? 0
          : target < 0.45
          ? 1
          : target < 0.7
          ? 2
          : 3
      );
    };

    const tick = () => {
      cur += (target - cur) * (reduce ? 1 : 0.14);

      if (v.duration && Number.isFinite(v.duration)) {
        const t = Math.min(
          cur * v.duration,
          v.duration - 0.05
        );

        if (Math.abs(t - last) > 0.015) {
          last = t;
          v.currentTime = t;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    read();

    window.addEventListener("scroll", read, {
      passive: true,
    });

    window.addEventListener("resize", read);

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);

      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  // Animación de entrada de las letras
  const renderLetters = (word: string, offset = 0) =>
    [...word].map((c, i) => (
      <span
        key={`${offset}-${i}`}
        aria-hidden="true"
        className="inline-block overflow-hidden py-2"
      >
        <span
          className={`inline-block transition-transform duration-700 ease-out ${
            ready ? "translate-y-0" : "translate-y-full"
          }`}
          style={{
            transitionDelay: `${(i + offset) * 60}ms`,
          }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      </span>
    ));

  return (
    <section
      id="hero"
      ref={wrap}
      className="relative h-[500vh] bg-bosque"
    >
      <div className="sticky top-0 h-svh overflow-hidden text-marfil">

        {/* VÍDEO DE FONDO */}
        <video
          ref={vid}
          className="absolute inset-0 h-full w-full object-cover"
          src={asset("/video/hero.mp4")}
          poster={asset("/video/hero.jpg")}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* OSCURECIMIENTO */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/15"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,24,16,.5), rgba(10,24,16,.3) 30%, rgba(8,18,12,.3) 60%, rgba(8,18,12,.6))",
          }}
        />

        {/* TÍTULO PRINCIPAL */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-4 text-center transition-all duration-500 ease-out ${
            stage === 0
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-5 opacity-0"
          }`}
        >
          <h1
            aria-label="La Dulzona"
            className="font-serif font-semibold text-marfil [text-shadow:0_2px_30px_rgba(0,0,0,.25)]"
          >

            {/* MÓVIL: LA DULZONA EN DOS LÍNEAS */}
            <span className="flex flex-col items-center whitespace-nowrap text-[clamp(64px,17vw,112px)] leading-[0.88] md:hidden">
              <span className="block">
                {renderLetters("LA", 0)}
              </span>

              <span className="block">
                {renderLetters("DULZONA", 3)}
              </span>
            </span>

            {/* ORDENADOR: UNA SOLA LÍNEA */}
            <span className="hidden whitespace-nowrap text-[clamp(52px,15vw,240px)] leading-none md:block">
              {renderLetters(T)}
            </span>

          </h1>

          {/* SUBTÍTULO */}
          <p
            className={`mt-5 text-lg text-crema transition-opacity duration-700 md:mt-3 md:text-2xl ${
              stage === 0 && ready
                ? "opacity-100 delay-500"
                : "opacity-0"
            }`}
          >
            Cítricos de Murcia
          </p>
        </div>

        {/* ESCENA 1 */}
        <Pane on={stage === 1}>
          <p className="k !text-citrico">
            Cítricos de Murcia
          </p>

          <h2 className={h2}>
            De nuestra tierra, a toda España
          </h2>
        </Pane>

        {/* ESCENA 2 */}
        <Pane on={stage === 2} right>
          <h2 className={h2}>
            Naranja, limón y mandarina
          </h2>

          <p className="mt-5 text-base leading-relaxed text-crema sm:text-lg">
            Cultivamos, seleccionamos y comercializamos
            cítricos murcianos, con origen mediterráneo
            y vocación nacional.
          </p>
        </Pane>

        {/* ESCENA 3 */}
        <Pane on={stage === 3}>
          <h2 className={h2}>
            Del campo murciano al comprador
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Btn href="/citricos">
              Conoce nuestros cítricos
            </Btn>

            <Btn href="/contacto" alt>
              Solicita presupuesto
            </Btn>
          </div>
        </Pane>

        {/* INDICADOR DE SCROLL */}
        <div
          className={`absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 whitespace-nowrap text-[11px] font-semibold text-crema transition-opacity duration-500 ${
            stage === 0
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        >
          <span className="relative block h-8 w-5 rounded-full border border-marfil/70">
            <span className="drop absolute left-1/2 top-1.5 h-1.5 w-0.5 -translate-x-1/2 rounded bg-marfil" />
          </span>

          Desliza para descubrir
        </div>

      </div>
    </section>
  );
}

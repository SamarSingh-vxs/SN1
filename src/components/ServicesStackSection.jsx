/** @format */

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { SERVICES_LIST, SERVICES_META } from "../data/servicesData";
import "../styles/services-stack.css";

export function ServicesStackSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const panels = Array.from(container.querySelectorAll("[data-stack-panel]"));
    if (prefersReduced || !panels.length) return;

    let rafId = null;

    const updateStack = () => {
      rafId = null;
      const vh = window.innerHeight || 900;

      panels.forEach((panel, idx) => {
        const nextPanel = panels[idx + 1];
        let progress = 0;

        if (nextPanel) {
          const nextRect = nextPanel.getBoundingClientRect();
          const start = vh * 0.9;
          const end = vh * 0.2;
          progress = Math.min(
            1,
            Math.max(0, (start - nextRect.top) / (start - end)),
          );
        }

        panel.style.setProperty(
          "--stack-zoom",
          (1 + progress * 0.045).toFixed(4),
        );
        panel.style.setProperty(
          "--stack-depth",
          `${(-progress * 42).toFixed(1)}px`,
        );
        panel.style.setProperty(
          "--stack-lift",
          `${(-progress * 8).toFixed(1)}px`,
        );
      });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateStack);
    };

    updateStack();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className='sn1-services-stage bg-[#241f1c] py-8 sm:py-16 px-3 sm:px-8'>
      <div className='mx-auto max-w-6xl'>
        <header className='rounded-3xl bg-[#f7f2ea] px-5 sm:px-10 py-7 sm:py-10 text-center text-[#231c18] shadow-lg mb-6 sm:mb-10'>
          <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6d5f56]'>
            {SERVICES_META.eyebrow}
          </p>
          <h1 className='mt-2 font-serif text-3xl sm:text-5xl font-bold tracking-tight'>
            {SERVICES_META.heading}
          </h1>
          <p className='mx-auto mt-2.5 max-w-xl text-xs sm:text-base text-[#544942]'>
            {SERVICES_META.subheading}
          </p>
        </header>

        <div className='space-y-5 sm:space-y-10'>
          {SERVICES_LIST.map((service, idx) => {
            const reverse = idx % 2 === 1;
            const { panelBg, cardBg, ink, accent } = service.palette;

            return (
              <article
                key={service.id}
                data-stack-panel
                style={{
                  backgroundColor: panelBg,
                  color: ink,
                  zIndex: idx + 1,
                }}
                className='sn1-stack-panel rounded-3xl sm:rounded-[2.25rem] p-3.5 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-white/40'>
                <div className='grid gap-4 sm:gap-7 lg:grid-cols-12 items-center'>
                  <div
                    className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                    <div className='sn1-3d-frame overflow-hidden rounded-2xl sm:rounded-[1.75rem] shadow-md'>
                      <img
                        src={service.image.src}
                        alt={service.image.alt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding='async'
                        className='aspect-[16/10] lg:aspect-[4/5] w-full object-cover'
                      />
                    </div>
                  </div>

                  <div
                    style={{ backgroundColor: cardBg }}
                    className={`lg:col-span-7 rounded-2xl sm:rounded-[1.75rem] p-4 sm:p-8 border border-black/5 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}>
                    <div className='flex items-center justify-between gap-3'>
                      <span
                        style={{ color: accent }}
                        className='text-xs font-extrabold tracking-[0.2em]'>
                        {service.index}
                      </span>
                      <Link
                        to={SERVICES_META.ctaHref}
                        style={{ color: accent }}
                        className='text-[11px] font-semibold uppercase tracking-[0.14em] underline underline-offset-4'>
                        {SERVICES_META.ctaLabel}
                      </Link>
                    </div>

                    <h2 className='mt-2 font-serif text-2xl sm:text-4xl font-bold tracking-tight'>
                      {service.title}
                    </h2>
                    <p className='mt-2 text-xs sm:text-base opacity-80 leading-snug'>
                      {service.summary}
                    </p>

                    <ul className='mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm'>
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className='rounded-xl bg-black/[0.035] px-3 py-2 font-medium'>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className='mt-8 sm:mt-10 rounded-3xl bg-[#f7f2ea] px-5 sm:px-10 py-9 sm:py-12 text-center text-[#231c18] shadow-xl'>
          <h2 className='font-serif text-2xl sm:text-4xl font-bold'>
            {SERVICES_META.closing.title}
          </h2>
          <p className='mt-2 text-xs sm:text-base text-[#544942]'>
            {SERVICES_META.closing.body}
          </p>
          <a
            href={SERVICES_META.closing.bookingUrl}
            target='_blank'
            rel='noreferrer'
            className='mt-5 inline-flex rounded-full bg-[#231c18] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#f7f2ea] transition hover:opacity-90'>
            {SERVICES_META.closing.button}
          </a>
        </div>
      </div>
    </section>
  );
}

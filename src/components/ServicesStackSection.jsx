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
          const overlapStart = vh * 0.92;
          const overlapEnd = vh * 0.16;
          progress = Math.min(
            1,
            Math.max(
              0,
              (overlapStart - nextRect.top) / (overlapStart - overlapEnd),
            ),
          );
        }

        const zoom = 1 + progress * 0.05;
        const depth = -progress * 48;
        const lift = -progress * 10;

        panel.style.setProperty("--stack-zoom", zoom.toFixed(4));
        panel.style.setProperty("--stack-depth", `${depth.toFixed(1)}px`);
        panel.style.setProperty("--stack-lift", `${lift.toFixed(1)}px`);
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
      className='sn1-services-stage bg-[#2b2522] py-14 sm:py-20 px-4 sm:px-8'>
      <div className='mx-auto max-w-6xl'>
        {/* Editorial Header */}
        <div className='rounded-[2rem] bg-[#f7f2ea] px-6 sm:px-12 py-12 text-center text-[#231c18] shadow-xl mb-8'>
          <span className='sn1-glass-tag inline-block rounded-full px-4 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase'>
            {SERVICES_META.eyebrow}
          </span>
          <h1 className='mt-4 font-serif text-4xl sm:text-6xl font-bold tracking-tight'>
            {SERVICES_META.heading}
          </h1>
          <p className='mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#544942] leading-relaxed'>
            {SERVICES_META.subheading}
          </p>
        </div>

        {/* Stacking 3D Service Panels */}
        <div className='space-y-8 sm:space-y-12'>
          {SERVICES_LIST.map((service, idx) => {
            const reverse = idx % 2 === 1;
            const { panelBg, cardBg, ink, accent, pillBg } = service.palette;

            return (
              <article
                key={service.id}
                data-stack-panel
                style={{
                  backgroundColor: panelBg,
                  color: ink,
                  zIndex: idx + 1,
                }}
                className='sn1-stack-panel rounded-[2.25rem] p-5 sm:p-10 shadow-[0_28px_70px_rgba(0,0,0,0.34)] border border-white/40'>
                <div className='grid gap-8 lg:grid-cols-12 items-center'>
                  {/* Mock Image Frame */}
                  <div
                    className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                    <div className='sn1-3d-frame overflow-hidden rounded-[1.75rem] shadow-lg'>
                      <img
                        src={service.image.src}
                        alt={service.image.alt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding='async'
                        className='aspect-[4/5] w-full object-cover'
                      />
                    </div>
                  </div>

                  {/* Copy & Deliverables */}
                  <div
                    style={{ backgroundColor: cardBg }}
                    className={`lg:col-span-7 rounded-[1.75rem] p-6 sm:p-9 border border-black/5 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}>
                    <div className='flex items-center justify-between gap-4'>
                      <span
                        style={{ backgroundColor: pillBg, color: accent }}
                        className='rounded-full px-3.5 py-1 text-xs font-bold tracking-[0.16em]'>
                        {service.index}
                      </span>
                      <Link
                        to={SERVICES_META.ctaHref}
                        style={{ color: accent }}
                        className='text-xs font-semibold tracking-[0.14em] uppercase underline underline-offset-4'>
                        {SERVICES_META.ctaLabel}
                      </Link>
                    </div>

                    <h2 className='mt-4 font-serif text-3xl sm:text-4xl font-bold tracking-tight'>
                      {service.title}
                    </h2>

                    <p className='mt-3 text-sm sm:text-base opacity-85 leading-relaxed'>
                      {service.lead}
                    </p>

                    <p className='mt-5 text-xs font-bold uppercase tracking-[0.14em] opacity-75'>
                      What&apos;s included:
                    </p>

                    <ul className='mt-3 grid gap-2 sm:grid-cols-2 text-sm'>
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className='flex items-start gap-2 leading-snug'>
                          <span style={{ color: accent }} className='font-bold'>
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className='mt-6 italic text-sm opacity-75'>
                      {service.outro}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing CTA Panel */}
        <div className='mt-10 rounded-[2.25rem] bg-[#f7f2ea] px-6 sm:px-12 py-14 text-center text-[#231c18] shadow-2xl'>
          <h2 className='font-serif text-3xl sm:text-5xl font-bold tracking-tight'>
            {SERVICES_META.closing.title}
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#544942] leading-relaxed'>
            {SERVICES_META.closing.body}
          </p>
          <p className='mt-5 text-sm font-bold'>
            {SERVICES_META.closing.prompt}
          </p>
          <a
            href={SERVICES_META.closing.bookingUrl}
            target='_blank'
            rel='noreferrer'
            className='mt-6 inline-flex items-center justify-center rounded-full border border-[#231c18] bg-[#231c18] px-9 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#f7f2ea] transition hover:bg-transparent hover:text-[#231c18]'>
            {SERVICES_META.closing.button}
          </a>
        </div>
      </div>
    </section>
  );
}

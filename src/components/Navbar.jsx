/** @format */

import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BRAND, NAV_LINKS } from "../data/siteData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28);
        rafId = null;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <header className='sticky top-0 z-50 transition-all duration-300'>
        <div
          className={`overflow-hidden bg-[#f5f3ef]/90 text-[#1c1917] text-center text-[11px] font-medium transition-all duration-300 ${
            scrolled ?
              "max-h-0 py-0 opacity-0"
            : "max-h-10 py-1.5 px-4 opacity-100"
          }`}>
          <Link
            to='/contact'
            className='underline underline-offset-2 hover:opacity-80'>
            {BRAND.topbarNote}
          </Link>
        </div>

        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled ? "max-w-4xl px-3 pt-2" : "max-w-6xl px-4 sm:px-6 pt-3"
          }`}>
          <div
            className={`ios-glass-nav relative flex items-center justify-between gap-3 rounded-full text-white transition-all duration-300 ${
              scrolled ?
                "h-12 px-4 shadow-[0_14px_34px_rgba(0,0,0,0.28)]"
              : "h-16 px-5 sm:px-6 shadow-[0_18px_46px_rgba(0,0,0,0.2)]"
            }`}>
            <Link
              to='/'
              onClick={() => setMenuOpen(false)}
              className='water-pill font-black tracking-wider text-base sm:text-lg px-3 py-1.5 rounded-full'>
              {BRAND.name}
            </Link>

            <nav className='hidden md:flex items-center gap-1 text-[11px] tracking-[0.14em]'>
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `water-pill rounded-full px-3.5 py-2 transition ${
                      isActive ?
                        "water-pill--active text-white"
                      : "text-stone-200 hover:text-white"
                    }`
                  }>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className='flex items-center gap-2'>
              <Link
                to='/contact'
                className={`water-pill water-cta rounded-full bg-[#f5f3ef]/90 text-[#1c1917] font-semibold tracking-[0.12em] transition-all ${
                  scrolled ?
                    "px-3.5 py-1.5 text-[10px]"
                  : "px-4 sm:px-5 py-2 text-[11px]"
                }`}>
                {BRAND.ctaPrimary}
              </Link>

              <button
                type='button'
                aria-label='Toggle navigation'
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className='md:hidden water-pill h-9 w-9 rounded-full flex flex-col items-center justify-center gap-1'>
                <span
                  className={`h-0.5 w-4 bg-white transition ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`h-0.5 w-4 bg-white transition ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`h-0.5 w-4 bg-white transition ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
                />
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className='md:hidden mx-3 mt-2 rounded-3xl ios-glass-nav p-3 text-white shadow-2xl'>
            <nav className='flex flex-col gap-1 text-xs tracking-[0.14em]'>
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `water-pill rounded-2xl px-4 py-3 ${
                      isActive ?
                        "water-pill--active font-semibold"
                      : "text-stone-200"
                    }`
                  }>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Mobile bottom floating glass dock */}
      <nav
        aria-label='Mobile quick navigation'
        className='md:hidden fixed bottom-3 inset-x-3 z-40 ios-glass-nav rounded-full px-2 py-1.5 flex items-center justify-around text-[10px] text-white shadow-2xl'>
        {NAV_LINKS.slice(0, 4).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `water-pill rounded-full px-3 py-1.5 ${
                isActive ? "water-pill--active font-semibold" : "text-stone-200"
              }`
            }>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

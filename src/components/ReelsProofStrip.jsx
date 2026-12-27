/** @format */

import { Link } from "react-router-dom";
import { TiltCard } from "./TiltCard";
import { BRAND, IMAGES, REEL_STATS } from "../data/siteData";

export function ReelsProofStrip() {
  return (
    <section className='below-fold relative bg-[#e6e2dc] pb-16'>
      <div className='relative h-56 overflow-hidden bg-neutral-900 flex items-center justify-center'>
        <img
          src={IMAGES.reelsBannerBg}
          alt='Short-form reels banner'
          className='absolute inset-0 h-full w-full object-cover opacity-55'
        />
        <Link
          to='/contact'
          className='glass-light relative z-10 rounded-full px-8 py-3 text-xs font-semibold tracking-[0.18em] text-[#1c1917] shadow-lg transition hover:-translate-y-0.5 hover:bg-white'>
          {BRAND.ctaGrowth}
        </Link>
      </div>

      <div className='mx-auto -mt-8 max-w-6xl px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3'>
        {REEL_STATS.map((item) => (  
          <TiltCard
            key={item.id}
            maxTilt={10}
            className='group relative aspect-[9/15] overflow-hidden rounded-md bg-neutral-800 text-white shadow-md'>
            <img
              src={item.src}
              alt={item.tag}
              className='h-full w-full object-cover transition duration-500 group-hover:scale-105'
            />
            <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-2.5'>
              <span className='glass-dark inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold'>
                {item.metric}
              </span>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

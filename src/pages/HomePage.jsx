/** @format */

import { Link } from "react-router-dom";
import { SplitSection } from "../components/SplitSection";
import { ReelsProofStrip } from "../components/ReelsProofStrip";
import { Summon3D } from "../components/Summon3D";
import heroImg from "../assets/hero.png";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className='relative min-h-[78vh] flex items-center justify-center bg-[#1c1917] text-white overflow-hidden px-6'>
        <img
          src={heroImg}
          alt=''
          className='absolute inset-0 h-full w-full object-cover opacity-35'
        />
        <div className='relative z-10 max-w-4xl text-center'>
          <Summon3D>
            <h1 className='text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none'>
              The results-driven social first agency you&apos;ve been looking
              for
            </h1>
            <p className='mt-5 text-base sm:text-lg text-stone-200 max-w-2xl mx-auto'>
              We make sure people love your brand, buy from your brand, and
              share your brand.
            </p>
            <Link
              to='/contact'
              className='mt-8 inline-block rounded-full bg-[#f5f3ef] text-[#1c1917] px-8 py-3 text-xs font-semibold tracking-[0.18em] hover:bg-white transition'>
              GET IN TOUCH
            </Link>
          </Summon3D>
        </div>
      </section>

      {/* Dark Growth Band */}
      <SplitSection
        theme='dark'
        frameOffset
        media={
          <img
            src={heroImg}
            alt='Client growth results'
            className='w-full h-80 object-cover'
          />
        }>
        <blockquote className='text-2xl sm:text-4xl font-bold leading-snug'>
          &ldquo;Our strategies have helped clients achieve 800% growth in reach
          and increase revenue by 50% within 4 months.&rdquo;
        </blockquote>
        <p className='mt-6 text-sm text-stone-300'>
          Results delivered through data-driven strategies and consistent
          execution.
        </p>
      </SplitSection>

      {/* Founder Quote Band */}
      <SplitSection
        theme='light'
        reverse
        media={
          <img
            src={heroImg}
            alt='Founder'
            className='w-full h-80 object-cover'
          />
        }>
        <blockquote className='text-2xl sm:text-4xl font-bold leading-snug'>
          &ldquo;When done <em className='italic'>properly</em>, social media
          has the power to transform businesses overnight. It transformed
          mine.&rdquo;
        </blockquote>
        <p className='mt-5 text-xs uppercase tracking-[0.14em] text-stone-600'>
          — Nishu Lathwal, Founder &amp; CEO
        </p>
      </SplitSection>

      {/* Centered Section Title */}
      <div className='bg-white pb-12 text-center'>
        <h2 className='text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#1c1917]'>
          Glimpse of success
        </h2>
      </div>

      {/* Stone Manifesto Band */}
      <SplitSection
        theme='stone'
        media={
          <img
            src={heroImg}
            alt='Social media growth strategy'
            className='w-full h-96 object-cover'
          />
        }>
        <h2 className='text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none'>
          The art of social media growth
        </h2>
        <div className='mt-6 space-y-4 text-sm sm:text-base text-stone-700 leading-relaxed'>
          <p>
            From the very beginning, we recognized that social media success is
            about more than posting content—it&apos;s about creating strategies
            that drive measurable results and ROI.
          </p>
          <p>
            With a <strong className='italic'>90-day strategy</strong> and
            proven techniques, we help brands reach{" "}
            <strong className='italic'>multi-millions</strong>.
          </p>
        </div>
      </SplitSection>

      {/* Reels Strip */}
      <ReelsProofStrip mediaSrc={heroImg} />
    </main>
  );
}

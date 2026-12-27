/** @format */

import { SplitSection } from "../components/SplitSection";
import heroImg from "../assets/hero.png";

export default function AboutPage() {
  return (
    <main className='min-h-[75vh] bg-white'>
      <SplitSection
        theme='stone'
        frameOffset
        media={
          <img
            src={heroImg}
            alt='About Socialnix'
            className='w-full h-96 object-cover'
          />
        }>
        <h1 className='text-4xl sm:text-5xl font-black uppercase tracking-tight'>
          About Us
        </h1>
        <p className='mt-5 text-sm sm:text-base text-stone-700 leading-relaxed'>
          Founded in 2022, our agency focuses on strategy-first social media
          growth—pairing creative storytelling with measurable business
          outcomes.
        </p>
      </SplitSection>
    </main>
  );
}

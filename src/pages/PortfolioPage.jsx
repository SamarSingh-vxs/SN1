/** @format */

import { Summon3D } from "../components/Summon3D";
import { ReelsProofStrip } from "../components/ReelsProofStrip";
import heroImg from "../assets/hero.png";
import { InsightPhonesSection } from "../components/InsightPhonesSection";
export default function PortfolioPage() {
  return (
    <main className='min-h-[75vh] bg-[#e6e2dc] text-[#1c1917] pt-20'>
      <div className='mx-auto max-w-6xl px-6 md:px-14 pb-12'>
        <Summon3D>
          <h1 className='text-4xl sm:text-5xl font-black uppercase tracking-tight'>
            Portfolio
          </h1>
          <Summon3D>
            <InsightPhonesSection />
          </Summon3D>
          <p className='mt-3 text-stone-700 max-w-xl'>
            Selected short-form campaigns and reach milestones.
          </p>
        </Summon3D>
      </div>
      <ReelsProofStrip mediaSrc={heroImg} />
    </main>
  );
}

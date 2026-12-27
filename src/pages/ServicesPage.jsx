/** @format */

import { Summon3D } from "../components/Summon3D";
import { TiltCard } from "../components/TiltCard";

const SERVICES = [
  {
    title: "90-Day Growth Roadmap",
    desc: "Audience research, content pillars, hook frameworks, and a weekly publishing calendar.",
  },
  {
    title: "Short-Form Production",
    desc: "Scroll-stopping Reels and TikToks scripted, edited, and optimized for retention.",
  },
  {
    title: "Conversion & Community",
    desc: "DM funnels, story sequences, and engagement systems that turn views into revenue.",
  },
];

export default function ServicesPage() {
  return (
    <main className='min-h-[75vh] bg-[#e6e2dc] text-[#1c1917] py-20 px-6 md:px-14'>
      <div className='mx-auto max-w-6xl'>
        <Summon3D>
          <h1 className='text-4xl sm:text-5xl font-black uppercase tracking-tight'>
            Services
          </h1>
          <p className='mt-3 text-stone-700 max-w-xl'>
            Built around repeatable systems that compound reach and sales.
          </p>
        </Summon3D>

        <div className='mt-12 grid gap-6 md:grid-cols-3'>
          {SERVICES.map((s, i) => (
            <Summon3D key={s.title} delay={i * 100}>
              <TiltCard className='h-full rounded-sm bg-white p-8 shadow-sm'>
                <h2 className='text-xl font-bold'>{s.title}</h2>
                <p className='mt-3 text-sm text-stone-600 leading-relaxed'>
                  {s.desc}
                </p>
              </TiltCard>
            </Summon3D>
          ))}
        </div>
      </div>
    </main>
  );
}

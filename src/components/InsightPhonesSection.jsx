/** @format */

import { useEffect, useRef, useState } from "react";
import { AnimatedCounter } from "./AnimatedCounter";
import { TiltCard } from "./TiltCard";
import { IMPACT_STATS, INSIGHT_PHONES } from "../data/siteData";

function DonutChart({ followersPct, active, delay = 0 }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const followersLen = active ? (followersPct / 100) * circumference : 0;
  const nonFollowersLen =
    active ? ((100 - followersPct) / 100) * circumference : 0;

  return (
    <svg viewBox='0 0 64 64' className='h-14 w-14 -rotate-90 shrink-0'>
      <circle
        cx='32'
        cy='32'
        r={radius}
        fill='none'
        stroke='#e5e7eb'
        strokeWidth='7'
      />
      <circle
        cx='32'
        cy='32'
        r={radius}
        fill='none'
        stroke='#7c3aed'
        strokeWidth='7'
        strokeDasharray={`${nonFollowersLen} ${circumference}`}
        strokeLinecap='round'
        style={{
          transition: `stroke-dasharray 1250ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        }}
      />
      <circle
        cx='32'
        cy='32'
        r={radius}
        fill='none'
        stroke='#ec4899'
        strokeWidth='7'
        strokeDasharray={`${followersLen} ${circumference}`}
        strokeDashoffset={-nonFollowersLen}
        style={{
          transition: `stroke-dasharray 1250ms cubic-bezier(0.16, 1, 0.3, 1) ${delay + 120}ms`,
        }}
      />
    </svg>
  );
}

function PhoneFrame({ phone, active, index }) {
  const baseDelay = index * 120;

  return (
    <div
      className='phone-reveal snap-center shrink-0 w-[78vw] max-w-[272px] sm:w-full sm:max-w-none'
      style={{
        opacity: active ? 1 : 0,
        transform:
          active ?
            "translate3d(0, 0, 0) scale(1)"
          : "translate3d(0, 36px, 0) scale(0.96)",
        transition: `transform 720ms cubic-bezier(0.16, 1, 0.3, 1) ${baseDelay}ms, opacity 520ms ease-out ${baseDelay}ms`,
      }}>
      <TiltCard
        maxTilt={6}
        className='mx-auto w-full rounded-[2.4rem] border-[6px] border-[#1c1917] bg-white p-3.5 text-[#111827] shadow-[0_22px_50px_rgba(0,0,0,0.16)]'>
        {/* Notch */}
        <div className='mx-auto mb-2 h-4 w-24 rounded-full bg-[#1c1917]' />

        {/* Status bar */}
        <div className='flex items-center justify-between px-1 text-[10px] font-semibold'>
          <span>{phone.time}</span>
          <span className='tracking-tighter'>••• 5G</span>
        </div>

        {/* App header */}
        <div className='mt-2 flex items-center justify-between border-b border-stone-200 pb-2 text-xs font-bold'>
          <span>&lsaquo;</span>
          <span>{phone.header}</span>
          <span className='inline-flex h-4 w-4 items-center justify-center rounded-full border border-stone-400 text-[9px]'>
            i
          </span>
        </div>

        {/* Date pill */}
        <div className='mt-2.5 flex items-center justify-between text-[10px]'>
          <span className='rounded-md bg-stone-100 px-2 py-0.5 font-semibold'>
            {phone.rangeLabel} ⌄
          </span>
          <span className='font-semibold text-stone-700'>
            {phone.dateRange}
          </span>
        </div>

        {phone.type === "views" ?
          <>
            <div className='mt-4 text-center'>
              <p className='text-xl font-black tracking-tight'>
                <AnimatedCounter
                  end={phone.mainValue}
                  formatCommas
                  active={active}
                  duration={1650}
                  delay={baseDelay}
                />
              </p>
              <p className='text-[10px] text-stone-500'>{phone.mainLabel}</p>
            </div>

            <div className='mt-3 flex items-center justify-center gap-2.5'>
              <div className='text-right text-[9px]'>
                <p className='font-bold'>{phone.followersPct}%</p>
                <p className='text-stone-500'>Followers •</p>
              </div>
              <DonutChart
                followersPct={phone.followersPct}
                active={active}
                delay={baseDelay}
              />
              <div className='text-left text-[9px]'>
                <p className='font-bold'>{phone.nonFollowersPct}%</p>
                <p className='text-stone-500'>• Non-followers</p>
              </div>
            </div>

            <div className='mt-4 flex items-center justify-between border-t border-stone-100 pt-2.5 text-[10px]'>
              <span className='text-stone-600'>{phone.rowLabel}</span>
              <div className='text-right'>
                <p className='font-bold'>
                  <AnimatedCounter
                    end={phone.rowValue}
                    formatCommas
                    active={active}
                    duration={1500}
                    delay={baseDelay + 100}
                  />
                </p>
                {phone.rowDelta && (
                  <p className='text-[9px] font-semibold text-emerald-600'>
                    {phone.rowDelta}
                  </p>
                )}
              </div>
            </div>

            <div className='mt-4'>
              <p className='text-[10px] font-bold'>By content type</p>
              <div className='mt-1.5 flex gap-1 text-[8px]'>
                <span className='rounded bg-sky-100 px-2 py-0.5 font-semibold text-sky-700'>
                  All
                </span>
                <span className='rounded bg-stone-100 px-2 py-0.5 text-stone-600'>
                  Followers
                </span>
                <span className='rounded bg-stone-100 px-2 py-0.5 text-stone-600'>
                  Non-followers
                </span>
              </div>

              <div className='mt-3 space-y-2.5'>
                {phone.bars.map((bar, bIdx) => (
                  <div key={bar.label}>
                    <div className='mb-1 flex justify-between text-[9px]'>
                      <span className='font-semibold'>{bar.label}</span>
                      <span className='text-stone-500'>{bar.pct}%</span>
                    </div>
                    <div className='flex h-1.5 w-full overflow-hidden rounded-full bg-stone-100'>
                      <div
                        className='h-full bg-pink-500'
                        style={{
                          width: active ? `${bar.followPct}%` : "0%",
                          transition: `width 950ms cubic-bezier(0.16, 1, 0.3, 1) ${
                            baseDelay + bIdx * 90
                          }ms`,
                        }}
                      />
                      <div
                        className='h-full bg-violet-600'
                        style={{
                          width:
                            active ?
                              `${Math.max(0, bar.pct - bar.followPct)}%`
                            : "0%",
                          transition: `width 1150ms cubic-bezier(0.16, 1, 0.3, 1) ${
                            baseDelay + 140 + bIdx * 90
                          }ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='mt-4 flex items-center justify-between border-t border-stone-100 pt-2.5 text-[10px] font-semibold'>
              <span>{phone.footerLeft}</span>
              {phone.footerRight && (
                <span className='text-sky-600'>{phone.footerRight}</span>
              )}
            </div>
          </>
        : <>
            <div className='mt-4'>
              <p className='text-xs font-bold'>Audience</p>
              <p className='mt-2 text-[10px] font-semibold text-stone-600'>
                Top age ranges
              </p>
              <div className='mt-2.5 space-y-2.5'>
                {phone.ageRanges.map((age, aIdx) => (
                  <div key={age.label}>
                    <div className='mb-1 flex justify-between text-[9px]'>
                      <span className='font-semibold'>{age.label}</span>
                      <span className='text-stone-500'>{age.pct}%</span>
                    </div>
                    <div className='h-1.5 w-full overflow-hidden rounded-full bg-stone-100'>
                      <div
                        className='h-full rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-600'
                        style={{
                          width: active ? `${age.pct}%` : "0%",
                          transition: `width 1050ms cubic-bezier(0.16, 1, 0.3, 1) ${
                            baseDelay + aIdx * 85
                          }ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='mt-5 space-y-2.5 border-t border-stone-100 pt-3 text-[10px]'>
              <div className='flex justify-between'>
                <span className='font-bold'>Profile activity</span>
                <div className='text-right'>
                  <p className='font-bold'>
                    <AnimatedCounter
                      end={phone.activityTotal}
                      formatCommas
                      active={active}
                      delay={baseDelay + 120}
                    />
                  </p>
                  <p className='text-[9px] font-semibold text-emerald-600'>
                    {phone.activityDelta}
                  </p>
                </div>
              </div>
              <div className='flex justify-between'>
                <span className='text-stone-600'>Profile visits</span>
                <div className='text-right'>
                  <p className='font-semibold'>
                    <AnimatedCounter
                      end={phone.profileVisits}
                      formatCommas
                      active={active}
                      delay={baseDelay + 180}
                    />
                  </p>
                  <p className='text-[9px] text-emerald-600'>
                    {phone.profileVisitsDelta}
                  </p>
                </div>
              </div>
              <div className='flex justify-between'>
                <span className='text-stone-600'>External link taps</span>
                <div className='text-right'>
                  <p className='font-semibold'>
                    <AnimatedCounter
                      end={phone.linkTaps}
                      formatCommas
                      active={active}
                      delay={baseDelay + 240}
                    />
                  </p>
                  <p className='text-[9px] text-emerald-600'>
                    {phone.linkTapsDelta}
                  </p>
                </div>
              </div>
            </div>
          </>
        }

        {/* Home indicator bar */}
        <div className='mx-auto mt-4 h-1 w-24 rounded-full bg-[#1c1917]/85' />
      </TiltCard>
    </div>
  );
}

export function InsightPhonesSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className='below-fold bg-[#faf7f2] py-16 sm:py-20 px-4 sm:px-6 md:px-14'>
      <div className='mx-auto max-w-6xl'>
        {/* Responsive Accelerating Stat Counters */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center'>
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className='stat-chip rounded-2xl border border-stone-200/80 bg-white/80 px-3 py-5 sm:p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md'
              style={{
                opacity: visible ? 1 : 0,
                transform:
                  visible ? "translate3d(0, 0, 0)" : "translate3d(0, 22px, 0)",
                transition: `transform 600ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 80}ms, opacity 450ms ease-out ${idx * 80}ms`,
              }}>
              <p className='text-[clamp(1.75rem,5vw,3rem)] font-black leading-none tracking-tight text-[#3f3a36]'>
                <AnimatedCounter
                  start={stat.start}
                  end={stat.value}
                  suffix={stat.suffix}
                  active={visible}
                  duration={1700}
                  delay={idx * 80}
                />
              </p>
              <p className='mt-2.5 text-[11px] sm:text-sm leading-snug text-[#57534e]'>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Snap Carousel -> Desktop 4-Column Grid */}
        <div className='phones-track mt-12 sm:mt-14 flex sm:grid gap-5 sm:gap-7 sm:grid-cols-2 lg:grid-cols-4 items-start overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0'>
          {INSIGHT_PHONES.map((phone, index) => (
            <PhoneFrame
              key={phone.id}
              phone={phone}
              active={visible}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

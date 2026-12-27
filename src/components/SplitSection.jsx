/** @format */

import { Summon3D } from "./Summon3D";
import { TiltCard } from "./TiltCard";

export function SplitSection({
  theme = "light",
  reverse = false,
  media,
  frameOffset = false,
  children,
}) {
  const palette = {
    dark: "bg-[#4a4644] text-white",
    light: "bg-white text-[#1c1917]",
    stone: "bg-[#e6e2dc] text-[#1c1917]",
  }[theme];

  return (
    <section className={`below-fold py-20 px-6 md:px-14 ${palette}`}>
      <div
        className={`mx-auto max-w-6xl grid gap-12 items-center md:grid-cols-2 ${
          reverse ? "md:[&>*:first-child]:order-2" : ""
        }`}>
        <Summon3D delay={60}>
          <div className='relative'>
            {frameOffset && (
              <div
                aria-hidden='true'
                className='hidden sm:block absolute -top-6 -left-6 w-2/3 h-2/3 bg-[#dcd7cf]/80'
              />
            )}
            <TiltCard className='relative overflow-hidden rounded-sm'>
              {media}
            </TiltCard>
          </div>
        </Summon3D>

        <Summon3D delay={180}>{children}</Summon3D>
      </div>
    </section>
  );
}

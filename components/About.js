import { rooms } from "@/lib/content";
import { SketchArrow, Tick, Underlined } from "./Marks";

export default function About() {
  return (
    <section
      data-slide
      id="about"
      className="paper relative border-b-2 border-ink"
    >
      <div
        data-fit
        className="mx-auto grid max-w-[calc(1320px/var(--fit,1))] items-center gap-x-10 gap-y-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-stretch lg:gap-x-16 lg:gap-y-6 lg:px-10 lg:py-8"
      >
        {/* Left content */}
        <div className="lg:col-span-7 lg:flex lg:flex-col lg:justify-between lg:py-2">
          <h2 className="display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.05] lg:text-[clamp(3.2rem,min(6.4vw,12.5svh),7rem)] lg:leading-[1.02]">
            The best learning happens when knowledge is{" "}
            <Underlined>put into practice.</Underlined>
          </h2>

          <div className="mt-5 flex items-start gap-3 sm:mt-6" data-ink>
            <p className="max-w-[30ch] -rotate-2 font-hand text-[1.4rem] leading-snug text-ink-2">
              strategy, consulting, analytics, AI/ML &amp; innovation, learned
              by doing
            </p>

            <SketchArrow
              delay={300}
              className="mt-2 hidden h-12 w-20 shrink-0 lg:block"
            />
          </div>
        </div>

        {/* Right content */}
        <ul
          className="grid gap-x-8 sm:grid-cols-2 lg:col-span-5 lg:h-[clamp(420px,68svh,640px)] lg:grid-cols-1 lg:grid-rows-6"
          data-ink
        >
          {rooms.map((r, i) => (
            <li
              key={r}
              className="flex items-center gap-4 border-b border-rule py-3 sm:py-4 lg:py-0 first:border-t-2 first:border-t-ink sm:max-lg:[&:nth-child(2)]:border-t-2 sm:max-lg:[&:nth-child(2)]:border-t-ink"
            >
              <Tick
                delay={200 + i * 140}
                className="h-6 w-7 shrink-0"
              />

              <span className="font-display text-[1.35rem] font-extrabold tracking-[-0.02em] text-ink lg:text-[clamp(1.35rem,min(1.9vw,3.4svh),2rem)]">
                {r}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
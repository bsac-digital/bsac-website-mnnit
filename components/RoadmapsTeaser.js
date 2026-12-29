import Link from "next/link";
import { roadmapCards } from "@/lib/roadmaps";
import { ArrowRight } from "./Icons";
import { Underlined } from "./Marks";
import HubCards from "./roadmaps/HubCards";

export default function RoadmapsTeaser() {
  const cards = roadmapCards();
  return (
    <section data-slide id="roadmaps" className="paper relative border-b-2 border-ink">
      <div data-fit className="mx-auto max-w-[calc(1320px/var(--fit,1))] px-4 py-10 sm:px-6 lg:px-10 lg:py-4">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.6rem,5.6vw,5.2rem)] lg:col-span-8 lg:text-[clamp(3rem,min(6vw,9.5svh),6.4rem)]">
            Roadmaps to learn it <Underlined>in order.</Underlined>
          </h2>
          <p className="max-w-[40ch] font-hand text-[1.4rem] leading-snug text-marker-deep lg:col-span-4 lg:justify-self-end">
            tick things off as you go. your progress saves in your browser
          </p>
        </div>

        <div className="mt-8 lg:mt-[clamp(12px,2.5svh,40px)]">
          <HubCards cards={cards} compact />
        </div>

        <Link
          href="/roadmaps"
          className="group mt-12 inline-block lg:mt-[clamp(10px,2svh,28px)] font-display text-xl font-extrabold tracking-tight text-ink no-underline"
        >
          <span className="mark-hover">See all roadmaps</span>{" "}
          <ArrowRight className="inline h-5 w-5 align-[-0.2em] transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
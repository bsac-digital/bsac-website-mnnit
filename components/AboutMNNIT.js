// BSAC sits under SMS, which sits under MNNIT.
const chain = [
  { id: "about-mnnit", tag: "Institute", name: "MNNIT Allahabad", line: "Institute of National Importance in Prayagraj, established in 1961." },
  { id: "sms", tag: "School under MNNIT", name: "School of Management Studies", line: "Established in 1996. Offers MBA, Executive MBA and PhD programmes." },
  { id: "bsac-club", tag: "Club under SMS", name: "BSAC", line: "Business Strategy and Analytics Club, run by students." },
];

// Placeholder: replace once the real details arrive.
const prof = {
  name: "Prof. Name Surname",
  role: "Faculty Mentor, School of Management Studies",
  note: "This is a placeholder for the professor's note to students about BSAC.",
};

function Node({ item, dark }) {
  return (
    <div id={item.id} className={`w-full max-w-md rounded-2xl border-2 border-ink px-6 py-4 text-center transition-transform hover:-translate-y-1 ${dark ? "bg-marker shadow-[6px_6px_0_0_rgb(17_17_17)]" : "bg-paper"}`}>
      <p className="font-cond text-[13px] font-bold uppercase tracking-[0.16em]">{item.tag}</p>
      <h3 className="mt-1 font-display text-2xl font-black">{item.name}</h3>
      <p className="mt-1 text-[0.95rem] leading-snug">{item.line}</p>
    </div>
  );
}

// The line joining a parent to its child.
function Joint() {
  return (
    <span aria-hidden className="relative block h-9 border-l-2 border-ink">
      <span className="absolute -bottom-0.5 -left-[6px] h-2.5 w-2.5 rounded-full bg-ink" />
    </span>
  );
}

export default function AboutMNNIT() {
  const [mnnit, sms, club] = chain;
  return (
    <section data-slide className="paper relative border-b-2 border-ink">
      <div data-fit className="mx-auto grid max-w-[calc(1320px/var(--fit,1))] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-6">
        <div>
          <h2 className="display text-[clamp(2.4rem,4.6vw,4.2rem)]">Where BSAC belongs</h2>
          <p className="mt-4 font-hand text-[1.4rem] leading-snug text-marker-deep">One institute. One school. One club that learns by doing.</p>

          <figure id="faculty-insights" className="relative mt-10 -rotate-1 border-2 border-ink bg-paper-2 p-8 shadow-[8px_8px_0_0_rgb(17_17_17)] sm:p-12">
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 bg-marker/70" />
            <blockquote className="font-hand text-[1.9rem] leading-snug">{prof.note}</blockquote>
            <figcaption className="mt-10 flex items-center gap-5">
              <span aria-hidden className="h-24 w-24 shrink-0 rounded-full border-2 border-dashed border-ink-3 bg-paper" />
              <span>
                <span className="block font-display text-2xl font-black">{prof.name}</span>
                <span className="block text-base text-ink-2">{prof.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col items-center">
          <Node item={mnnit} />
          <Joint />
          <Node item={sms} />
          <Joint />
          <Node item={club} dark />
        </div>
      </div>
    </section>
  );
}
// Placeholder details: replace once the real ones arrive.
const faculty = {
  name: "Dr. Faculty Name",
  role: "Faculty Mentor",
  quote: "Management education is not only about learning concepts, but about developing the ability to solve real-world problems.",
};

export default function FacultyInsights() {
  return (
    <section id="faculty-insights" className="paper relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:px-10">
        <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)]">Faculty Insights</h2>
        <p className="mt-5 font-hand text-[1.5rem] leading-snug text-marker-deep">Thoughts and guidance from our mentors.</p>

        <figure className="mt-10 grid border-2 border-ink bg-paper md:grid-cols-12">
          <figcaption className="border-b-2 border-ink p-6 sm:p-8 md:col-span-4 md:border-b-0 md:border-r-2">
            <div aria-hidden className="aspect-square w-32 border-2 border-dashed border-ink-3 bg-paper-2" />
            <p className="mt-5 font-display text-xl font-black">{faculty.name}</p>
            <p className="text-ink-2">{faculty.role}</p>
          </figcaption>
          <blockquote className="self-center p-6 font-hand text-[clamp(1.5rem,2.6vw,2.2rem)] leading-relaxed sm:p-10 md:col-span-8">
            “{faculty.quote}”
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
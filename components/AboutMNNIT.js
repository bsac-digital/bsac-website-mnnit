export default function AboutMNNIT() {
  return (
    <section id="about-mnnit" className="paper relative border-b-2 border-ink">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)]">About MNNIT</h2>
          <p className="mt-5 font-hand text-[1.5rem] leading-snug text-marker-deep">An institute built on knowledge, innovation and excellence.</p>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-2">Motilal Nehru National Institute of Technology Allahabad, in Prayagraj, is an Institute of National Importance with programmes in engineering, management and research.</p>
        </div>
        <dl className="self-end border-t-2 border-ink lg:col-span-5">
            <div className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
              <dt className="text-ink-2">Established</dt>
              <dd className="text-right font-display text-2xl font-black">1961</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
              <dt className="text-ink-2">Status</dt>
              <dd className="text-right font-display text-2xl font-black">Institute of National Importance</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
              <dt className="text-ink-2">Campus</dt>
              <dd className="text-right font-display text-2xl font-black">Prayagraj</dd>
            </div>
        </dl>
      </div>
    </section>
  );
}
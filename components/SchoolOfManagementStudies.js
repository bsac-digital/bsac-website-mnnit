export default function SchoolOfManagementStudies() {
  return (
    <section id="sms" className="paper relative border-b-2 border-ink">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)]">School of Management Studies</h2>
          <p className="mt-5 font-hand text-[1.5rem] leading-snug text-marker-deep">Developing future leaders through management education.</p>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-2">The School of Management Studies at MNNIT Allahabad prepares professionals with the knowledge and leadership skills to take on modern business challenges.</p>
        </div>
        <dl className="self-end border-t-2 border-ink lg:col-span-5">
            <div className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
              <dt className="text-ink-2">Established</dt>
              <dd className="text-right font-display text-2xl font-black">1996</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
              <dt className="text-ink-2">Programmes</dt>
              <dd className="text-right font-display text-2xl font-black">MBA, Executive MBA</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
              <dt className="text-ink-2">Research</dt>
              <dd className="text-right font-display text-2xl font-black">PhD</dd>
            </div>
        </dl>
      </div>
    </section>
  );
}
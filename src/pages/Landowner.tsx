import { EnquiryForm } from '../components/EnquiryForm'
import { Parallax } from '../components/Parallax'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { IMAGES, LANDOWNER } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Landowner() {
  useDocumentTitle('Landowner')

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-16 text-bone md:pt-36 md:pb-24">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow text-brass-soft">{LANDOWNER.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,1.7rem+4.2vw,5.6rem)] text-bone">{LANDOWNER.title}</h1>
          </div>
          <div>
            <p className="max-w-md text-[15px] leading-relaxed text-bone/65">{LANDOWNER.intro}</p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/12 pt-5 text-[11px] tracking-[0.12em] text-bone/45 uppercase">
              <span>Registered JV</span>
              <span>Open book account</span>
              <span>12-month defects period</span>
            </div>
          </div>
        </div>
      </header>

      <Parallax
        src={IMAGES.plot.src}
        alt={IMAGES.plot.alt}
        className="h-[46svh] min-h-[300px] w-full"
        strength={12}
        caption="Site review · the plot before anything is built"
      />

      <section className="bg-bone py-16 md:py-24" aria-labelledby="process">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="The process"
              title={<span id="process">Six stages, written down before we start.</span>}
              intro="No verbal promises. Every stage below is documented, and you can inspect the site and the accounts at any point."
            />
          </Reveal>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] bg-line sm:grid-cols-2 lg:grid-cols-3">
            {LANDOWNER.steps.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.04} className="group bg-white p-6 md:p-7">
                <div className="flex items-baseline justify-between">
                  <span className="font-figure text-[13px] tracking-[0.2em] text-brass">{s.id}</span>
                  <span aria-hidden className="h-px w-8 bg-line transition-all duration-500 group-hover:w-14 group-hover:bg-brass/60" />
                </div>
                <h3 className="mt-5 font-display text-[1.4rem] text-navy">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-graphite">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="assurances">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brass">Assurances</p>
            <h2 id="assurances" className="mt-4 font-display text-[clamp(2rem,1.4rem+2.4vw,3.4rem)] text-navy">
              What you get in writing.
            </h2>
            <ul className="mt-8 space-y-4">
              {LANDOWNER.assurances.map((a) => (
                <li key={a} className="flex items-start gap-4 border-b border-line pb-4 text-[14px] leading-relaxed text-graphite">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-[var(--radius-sm)] border border-line bg-bone p-4 text-[11px] leading-relaxed text-graphite">
              This is a design concept. The partnership terms described here are illustrative and are not an offer or legal advice.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <EnquiryForm
              compact
              defaultProject="Landowner partnership"
              heading="Discuss your plot"
              intro="Tell us the area, the location and what you have in mind. We will come back with an initial view of what the site can hold."
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}

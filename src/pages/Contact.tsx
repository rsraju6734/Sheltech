import { Mail, MapPin, Phone } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { EnquiryForm } from '../components/EnquiryForm'
import { LocationExplorer } from '../components/LocationExplorer'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CONTACT, PROJECTS, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Contact() {
  useDocumentTitle('Contact')

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-14 text-bone md:pt-36 md:pb-20">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow text-brass-soft">Contact</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,1.7rem+4.2vw,5.6rem)] text-bone">Start a conversation.</h1>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-bone/60 lg:pb-2">{CONTACT.intro}</p>
        </div>
      </header>

      <section className="bg-bone py-16 md:py-24" aria-labelledby="enquiry">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <EnquiryForm heading="Tell us what you need" intro="One form for homes, commercial floors, land partnerships and general questions." />
          </div>

          <div className="flex flex-col gap-8">
            <Reveal>
              <h2 id="enquiry" className="eyebrow text-navy">
                Direct lines
              </h2>
              <div className="mt-5 divide-y divide-line border-y border-line">
                {CONTACT.departments.map((d) => (
                  <div key={d.name} className="py-4">
                    <p className="text-[13px] font-medium text-navy">{d.name}</p>
                    <div className="mt-1.5 flex flex-col gap-1 text-[13px] text-graphite">
                      <a href={`mailto:${d.email}`} className="link-underline w-fit">
                        {d.email}
                      </a>
                      <a href={`tel:${d.phone.replace(/\s/g, '')}`} className="link-underline w-fit">
                        {d.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="rounded-[var(--radius-lg)] border border-line bg-white p-6">
              <h2 className="eyebrow text-navy">Head office</h2>
              <address className="mt-4 flex gap-3 text-[14px] leading-relaxed text-graphite not-italic">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden />
                <span>
                  {SITE.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <span className="mt-2 block text-[12px] text-graphite/70">{SITE.hours}</span>
                </span>
              </address>
              <div className="mt-5 flex flex-col gap-2 border-t border-line pt-5 text-[14px]">
                <a href={SITE.phoneHref} className="link-underline inline-flex w-fit items-center gap-2 text-navy">
                  <Phone className="size-3.5 text-brass" aria-hidden /> {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`} className="link-underline inline-flex w-fit items-center gap-2 text-navy">
                  <Mail className="size-3.5 text-brass" aria-hidden /> {SITE.email}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="rounded-[var(--radius-lg)] border border-line bg-navy p-6 text-bone">
              <p className="eyebrow text-brass-soft">Media & press</p>
              <p className="mt-3 text-[14px] leading-relaxed text-bone/70">
                For drawings, imagery or comment, contact the media desk and we will send a press pack.
              </p>
              <div className="mt-5">
                <ButtonLink to="/media" variant="outline-light" size="sm">
                  Media center
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="map">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Find us"
              title={<span id="map">Projects and offices across Dhaka.</span>}
              intro="Select a marker to see the address, status and handover. This is an illustrative diagram, not a live map service."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <LocationExplorer projects={PROJECTS} />
          </Reveal>
        </div>
      </section>
    </>
  )
}

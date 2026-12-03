import { ArrowLeft } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { IMAGES } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="on-dark relative flex min-h-svh items-center overflow-hidden bg-navy-deep text-bone">
      <div className="absolute inset-0" aria-hidden>
        <img src={IMAGES.building.src} alt="" className="size-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
      </div>
      <div className="container-page relative py-28">
        <p className="eyebrow text-brass-soft">404</p>
        <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.6rem,1.7rem+4.4vw,5.6rem)] text-bone">This floor does not exist.</h1>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-bone/60">
          The page may have moved, or the link may be out of date. The portfolio is the best place to start again.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/" variant="light" size="md" icon={<ArrowLeft className="size-4" aria-hidden />}>
            Home
          </ButtonLink>
          <ButtonLink to="/projects" variant="outline-light" size="md">
            All projects
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

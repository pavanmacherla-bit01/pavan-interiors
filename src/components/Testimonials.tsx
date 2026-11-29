import { useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { useData } from '../context/DataContext'
import { initials } from '../lib/utils'
import { ReviewForm } from './Forms'
import { DemoNotice, Reveal, SectionHeading } from './ui'

const ReviewAvatar = ({ avatar, name }: { avatar?: string; name: string }) => {
  const [failed, setFailed] = useState(false)

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ink text-xs font-bold text-gold">
      {avatar && !failed ? (
        <img
          src={avatar}
          alt={`${name} profile avatar`}
          className="h-full w-full rounded-full object-cover"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        initials(name)
      )}
    </span>
  )
}

export const Testimonials = () => {
  const { reviews } = useData()
  const [showForm, setShowForm] = useState(false)

  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Client Testimonials"
          title={
            <>
              Stories from <em className="font-normal text-gold-dark">real spaces.</em>
            </>
          }
          description="Only submissions marked verified are shown as verified reviews. Everything else is clearly labelled as sample content until real client feedback is supplied."
          action={
            <button type="button" onClick={() => setShowForm((value) => !value)} className="btn btn-outline">
              {showForm ? 'Close Review Form' : 'Submit a Review'}
            </button>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.slice(0, 6).map((review, index) => (
            <Reveal key={review.id ?? `${review.name}-${index}`} delay={index * 0.07}>
              <article className="flex h-full flex-col border border-ink/10 bg-cream p-6">
                <Quote size={26} className="text-gold/50" />
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={13}
                      className={starIndex < review.rating ? 'fill-gold text-gold' : 'text-ink/20'}
                    />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-7 text-ink/70">“{review.review}”</p>
                <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                  <ReviewAvatar avatar={review.avatar} name={review.name} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{review.name}</p>
                    <p className="text-[10px] text-ink/45">{review.projectType}</p>
                  </div>
                </div>
                <div className="mt-3">
                  {review.verified && !review.demo ? (
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-700">Verified client review</span>
                  ) : (
                    <DemoNotice>Sample review</DemoNotice>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {showForm && (
          <div className="mt-10 grid gap-6 border border-ink/10 bg-cream p-6 md:p-9 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="eyebrow">Share your experience</span>
              <h3 className="mt-4 text-3xl text-ink">Tell us about your space.</h3>
              <p className="mt-3 text-sm leading-7 text-ink/60">
                Reviews are saved with verified status turned off. An administrator can verify a submission after confirming it with the client.
              </p>
            </div>
            <ReviewForm />
          </div>
        )}
      </div>
    </section>
  )
}

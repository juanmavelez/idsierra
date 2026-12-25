import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_SUMMARY } from '../data/reviewsData';
import { BUSINESS_INFO } from '../data/siteData';
import { ExternalTextLink } from './Button';
import { SectionHeader } from './SectionHeader';

const STAR_PATH =
  'M12 2.4 14.7 8.7l6.8.6-5.2 4.5 1.6 6.6L12 16.9 6.1 20.4l1.6-6.6L2.5 9.3l6.8-.6L12 2.4Z';

function GoogleStars({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#B45309]" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" className={`${className} shrink-0`} fill="currentColor">
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  );
}

export function ReviewsSection() {
  const reviewCountLabel = `${GOOGLE_REVIEWS_SUMMARY.totalCount} reseñas en Google`;

  return (
    <section
      id="resenas"
      aria-labelledby="resenas-heading"
      className="bg-[#F8FAFC]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
        <SectionHeader
          className="mb-10"
          label="Reseñas en Google"
          id="resenas-heading"
          title="Lo que dicen nuestros clientes"
          action={
            <div className="flex flex-col items-start gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display text-[28px] leading-none font-extrabold tracking-[-0.02em] text-[#0F172A] tabular-nums">
                  {GOOGLE_REVIEWS_SUMMARY.ratingDisplay}
                </span>
                <GoogleStars />
                <span className="sr-only">
                  Valoración {GOOGLE_REVIEWS_SUMMARY.ratingDisplay} de 5, {reviewCountLabel}
                </span>
              </div>
              <p className="text-base text-[#334155]">{reviewCountLabel}</p>
              <ExternalTextLink href={BUSINESS_INFO.googleMapsUrl}>
                Ver en Google Maps
              </ExternalTextLink>
            </div>
          }
        />

        <ul className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-2 gap-5">
          {GOOGLE_REVIEWS.map((review) => (
            <li key={review.author} className="min-w-0">
              <article className="h-full flex flex-col rounded-3xl bg-white p-6 md:p-8 shadow-[inset_0_0_0_1px_#E2E8F0]">
                <GoogleStars className="w-[18px] h-[18px]" />
                <span className="sr-only">Valoración {review.rating} de 5</span>
                <blockquote className="mt-4 flex-1 m-0">
                  <p className="text-base leading-relaxed text-[#334155]">{review.text}</p>
                </blockquote>
                <footer className="mt-5 pt-4 border-t-2 border-[#E2E8F0]">
                  <p className="font-bold text-[#0F172A]">{review.author}</p>
                  <p className="mt-0.5 text-[15px] text-[#475569]">{review.badge}</p>
                </footer>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GoogleReviewsStrip() {
  return (
    <div className="mb-6 md:mb-8 rounded-[20px] bg-[#F8FAFC] px-5 py-3 md:px-6 shadow-[inset_0_0_0_1px_#E2E8F0] flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
        <GoogleStars className="w-[18px] h-[18px]" />
        <p className="text-base font-bold text-[#0F172A]">
          <span className="tabular-nums">{GOOGLE_REVIEWS_SUMMARY.ratingDisplay}</span>
          {' en Google · '}
          {GOOGLE_REVIEWS_SUMMARY.totalCount} reseñas
        </p>
        <span className="sr-only">
          Valoración {GOOGLE_REVIEWS_SUMMARY.ratingDisplay} de 5 en Google
        </span>
      </div>
      <ExternalTextLink href={BUSINESS_INFO.googleMapsUrl} className="min-h-11">
        Ver reseñas
      </ExternalTextLink>
    </div>
  );
}

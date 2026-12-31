import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import BikeImage from '@/components/BikeImage'
import { bikes, STRAVA_PROFILE_URL } from './bikes'
import { galleryImages } from './gallery'

export default function BikingPage() {
  return (
    <SubpageLayout title="Biking" subtitle="Road biking, routes, gear." wide>
      <div className="max-w-2xl">
        <p className="text-xl leading-relaxed text-soft">
          I&apos;ve been riding bikes my whole life and have been into road biking
          for about 5–6 years. I also enjoy a bit of mountain biking now and then.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-x-12 gap-y-6 border-y border-line py-6 md:flex-row md:items-center md:justify-between">
        <Link href="/biking/wm-challenge" className="group block">
          <h2 className="text-2xl font-semibold transition-colors group-hover:text-accent">
            WM Challenge 2026
          </h2>
          <p className="mt-1 text-soft">One World Cup. 34 match days. Every km counts.</p>
        </Link>
        {/* Strava link — embed removed: Strava widgets show 4EC / "content unavailable" since Jan 2026; re-add StravaEmbed when fixed */}
        <a
          href={STRAVA_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start font-semibold underline-offset-4 hover:underline md:self-auto"
        >
          <StravaIcon className="h-5 w-5 text-[#fc4c02]" />
          Visit my Strava
        </a>
      </div>

      <section className="mt-16">
        <h2 className="mb-8 text-3xl font-semibold">Bikes</h2>
        <ul className="space-y-16 md:space-y-24">
          {bikes.map((bike) => (
            <li key={bike.id}>
              <BikeImage
                src={bike.image}
                alt={bike.name}
                className="-mx-5 aspect-3/2 md:-mx-14 md:aspect-21/9"
              />
              <div className="mt-4 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <h3 className="text-2xl font-semibold md:text-4xl">{bike.name}</h3>
                <p className="max-w-md text-soft md:text-right">
                  {bike.type && <span className="text-ink">{bike.type}. </span>}
                  {bike.spec}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {galleryImages.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 text-3xl font-semibold">Photos</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img, i) => (
              <figure key={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/biking/${img.src}`}
                  alt={img.alt ?? ''}
                  className="aspect-4/3 w-full object-cover"
                />
                {img.alt && <figcaption className="pt-2 text-sm text-soft">{img.alt}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}
    </SubpageLayout>
  )
}

function StravaIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
    </svg>
  )
}

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { HeartIcon } from '@heroicons/react/24/outline';
import { PurpleButton } from './button';
import { MATCH_CAMPAIGN, parseLocalDate } from './dialog';

/**
 * Personal donation appeal from our director, shown on /recap/ right below the
 * install buttons during the 2026 year-end matching-gift campaign.
 *
 * Phones get a centered, stacked layout; from `md` up (where the single
 * "Install RECAP" button becomes four "Add to…" buttons) the photo moves to
 * the left of the message.
 *
 * Like the site-wide banner, it's part of the static page and removes itself
 * in the browser once the campaign is over.
 */
export function RecapDonationBlurb() {
  const [campaignOver, setCampaignOver] = useState(false);
  useEffect(() => {
    setCampaignOver(new Date() > parseLocalDate(MATCH_CAMPAIGN.end, true));
  }, []);
  if (campaignOver) return null;

  return (
    <section
      aria-label="A note from our executive director"
      className="not-prose my-10 flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:gap-8 md:text-left"
    >
      <figure className="flex shrink-0 flex-col items-center md:w-36">
        <Image
          src="/images/team/mike-150x150.jpeg"
          alt="Michael Lissner"
          width={150}
          height={150}
          className="h-24 w-24 rounded-full md:h-28 md:w-28"
        />
        <figcaption className="mt-1.5 md:mt-2 text-sm leading-snug text-gray-600 md:text-center">
          <span className="font-semibold text-gray-900">Michael Lissner</span>
          <span className="md:hidden">, </span>
          <br className="hidden md:inline" />
          Executive Director
          <span className="md:hidden">, </span>
          <br className="hidden md:inline" />
          Free Law Project
        </figcaption>
      </figure>

      <div className="text-lg leading-relaxed text-gray-900 md:text-xl">
        <p className="mb-3 text-xl font-bold md:text-2xl">Please read: We really need your help.</p>
        <p className="mb-6">
          Please contribute to our December fundraiser so Free Law Project can build and maintain
          RECAP, CourtListener, and our other tools for a more accessible legal system.
        </p>
        <PurpleButton
          size="lg"
          href="/2026-match/"
          extraClasses="inline-flex items-center justify-center min-w-[182px] md:min-w-0 md:px-4 md:py-2"
        >
          <HeartIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
          &nbsp;Donate Now
        </PurpleButton>
      </div>
    </section>
  );
}

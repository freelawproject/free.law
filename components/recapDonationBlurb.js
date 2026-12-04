import { useEffect, useState } from 'react';
import Image from 'next/image';
import { HeartIcon } from '@heroicons/react/24/outline';
import { PurpleButton } from './button';
import { MATCH_CAMPAIGN, parseLocalDate } from './dialog';

/**
 * Personal donation appeal from our director, shown on /recap/ right below the
 * install buttons during the 2026 year-end matching-gift campaign.
 *
 * The photo sits on top on phones and to the left of the message from `md` up,
 * where the single "Install RECAP" button becomes four "Add to…" buttons.
 * The border matches the cards on the homepage.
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
    <aside
      aria-labelledby="recap-donation-heading"
      className="not-prose my-10 flex flex-col gap-5 rounded-md border border-gray-400 p-5 md:flex-row md:gap-12 md:p-8"
    >
      <figure className="text-center md:w-36 md:shrink-0">
        <Image
          src="/images/team/mike-150x150.jpeg"
          alt=""
          width={150}
          height={150}
          className="mx-auto h-28 w-28 rounded-full md:h-20 md:w-20"
        />
        <figcaption className="mt-4 text-sm text-gray-600">
          <b className="block text-base text-gray-900">Michael Lissner</b>
          <span className="after:content-[','] md:block md:after:content-none">
            Executive Director
          </span>{' '}
          Free Law Project
        </figcaption>
      </figure>

      <div className="text-lg leading-relaxed text-gray-800">
        <h2 id="recap-donation-heading" className="text-2xl font-bold text-black md:text-lg">
          Please read: We really need your help.
        </h2>
        <p>
          Please contribute to our December fundraiser so Free Law Project can build and maintain
          RECAP, CourtListener, and our other tools for a more accessible legal system.
        </p>
        <PurpleButton
          size="lg"
          href="/2026-match/"
          extraClasses="mx-auto mt-6 flex w-fit gap-2 min-w-[182px] items-center justify-center md:mx-0 md:min-w-0 md:px-4 md:py-2"
        >
          <HeartIcon className="relative -top-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          Donate Now
        </PurpleButton>
      </div>
    </aside>
  );
}

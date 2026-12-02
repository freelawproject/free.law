import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MATCH_CAMPAIGN, parseLocalDate } from './dialog';

/**
 * Site-wide banner for the 2026 year-end matching-gift campaign, shown above
 * the navbar on every page except the homepage (which has the pop-up) and
 * /2026-match/ (which doesn't use Layout). It can't be dismissed, and the
 * whole banner links to the campaign page.
 *
 * It's part of the statically built page, so it doesn't pop in after load.
 * Once the campaign is over it removes itself in the browser, so it goes away
 * on Jan 1 even before the site is rebuilt.
 */
export default function MatchBanner() {
  const [campaignOver, setCampaignOver] = useState(false);
  useEffect(() => {
    setCampaignOver(new Date() > parseLocalDate(MATCH_CAMPAIGN.end, true));
  }, []);
  if (campaignOver) return null;

  return (
    <section aria-label="Matching gift campaign" className="bg-[#eceaf6] text-black font-display">
      {/* The whole banner is one link; only the button shows a hover state. */}
      <Link
        href="/2026-match/"
        className="group block no-underline text-black hover:text-black focus-visible:outline-3 focus-visible:outline-purple-500 focus-visible:-outline-offset-4"
      >
        <span className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-5 md:py-0 md:h-[100px] flex flex-col md:flex-row items-center gap-3 md:gap-5 text-center md:text-left">
          <RobotIcon className="shrink-0 w-[64px] md:w-[84px] h-auto" />
          <span className="block grow min-w-0">
            <span className="block font-semibold text-lg md:text-[19px] uppercase tracking-wide">
              <span aria-hidden="true">❤️</span> Free the law <span aria-hidden="true">❤️</span>
            </span>
            <span className="block text-base md:text-[17px] leading-snug">
              <b className="font-semibold">
                Help keep millions of court records <i>free</i>. Double your impact:
              </b>{' '}
              Every gift is matched through December&nbsp;31.
            </span>
          </span>
          <span className="shrink-0 inline-flex items-center justify-center w-full max-w-xs md:w-[279px] h-[49px] rounded-lg bg-purple-900 group-hover:bg-purple-800 transition-colors text-white text-xl md:text-[22px] font-semibold">
            Donate Now
          </span>
        </span>
      </Link>
    </section>
  );
}

function RobotIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 84 72" aria-hidden="true">
      {/* Antenna */}
      <circle cx="42" cy="6" r="4.2" fill="none" stroke="#432dd7" strokeWidth="3" />
      <rect x="40.5" y="10" width="3" height="10" fill="#432dd7" />
      {/* Ears */}
      <rect x="0" y="31" width="10" height="20" rx="3" fill="#432dd7" />
      <rect x="74" y="31" width="10" height="20" rx="3" fill="#432dd7" />
      {/* Head */}
      <rect x="8" y="19" width="68" height="52" rx="15" fill="#180040" />
      {/* Eyes and smile */}
      <circle cx="29" cy="41" r="5.5" fill="none" stroke="#fff" strokeWidth="3.4" />
      <circle cx="55" cy="41" r="5.5" fill="none" stroke="#fff" strokeWidth="3.4" />
      <path d="M33 55 Q42 61.5 51 55" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

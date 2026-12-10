import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import MatchBanner from './matchBanner';
import { parseLocalDate } from './dialog';
import { campaignFontVariables } from '../lib/campaignFonts';
import lissnerPhoto from '../public/images/banners/directors-letter-2026/lissner-cutout.png';

const LETTER_URL = '/2026/12/09/directors-letter/';

// The director's-letter banner runs through the end of this day (local
// time); after that the matching-gift banner comes back.
export const LETTER_BANNER_END = '2026-12-16';

const RALEWAY = 'font-[family-name:var(--font-raleway)]';

/**
 * The banner above the navbar (see Layout). Until LETTER_BANNER_END it's the
 * director's-letter banner; after that it's the matching-gift banner, which
 * hides itself once that campaign ends.
 *
 * The site is built statically, so the date is checked again in the browser:
 * the switch happens on time even if the site isn't rebuilt.
 */
export default function SiteBanner() {
  const [showLetter, setShowLetter] = useState(() => letterBannerActive());
  useEffect(() => {
    setShowLetter(letterBannerActive());
  }, []);
  return showLetter ? <LetterBanner /> : <MatchBanner />;
}

function letterBannerActive() {
  return new Date() <= parseLocalDate(LETTER_BANNER_END, true);
}

/**
 * "An open letter from Michael Lissner" banner. The whole banner links to the
 * letter. It's left off the letter's own page.
 */
export function LetterBanner() {
  const { asPath } = useRouter();
  if (asPath.split(/[?#]/)[0].replace(/\/?$/, '/') === LETTER_URL) return null;

  return (
    <section aria-label="An open letter from Michael Lissner" className={campaignFontVariables}>
      <Link
        href={LETTER_URL}
        className="group block bg-white hover:bg-[#FBF8FB] border-b border-[#E5E0E6] text-[#1B1A1F] hover:text-[#1B1A1F] no-underline focus-visible:outline-3 focus-visible:outline-[#B292B5] focus-visible:-outline-offset-4"
      >
        <span className="max-w-7xl mx-auto px-5 py-[18px] md:py-0 md:px-8 md:h-[100px] grid grid-cols-[76px_1fr] gap-x-4 gap-y-3.5 items-center md:flex md:gap-6">
          <span className="relative shrink-0 w-[76px] h-[76px] rounded-full overflow-hidden bg-[#EFE6F0]">
            <Image src={lissnerPhoto} alt="" fill sizes="76px" className="object-cover" />
          </span>
          <span className="min-w-0 grow flex flex-col gap-1">
            <span className={`${RALEWAY} font-extrabold text-xs md:text-sm uppercase tracking-[.12em] text-[#663367]`}>
              An open letter from Michael Lissner
            </span>
            <span className={`${RALEWAY} font-bold text-xl md:text-2xl leading-tight`}>
              A Legal System That Works for Everyone
            </span>
          </span>
          <span
            className={`${RALEWAY} col-span-2 shrink-0 inline-flex items-center justify-center h-11 md:h-[46px] px-7 rounded-md bg-[#663367] group-hover:bg-[#401F41] text-white font-extrabold text-lg`}
          >
            Read the letter
          </span>
        </span>
      </Link>
    </section>
  );
}

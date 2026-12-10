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

const MONO = 'font-[family-name:var(--font-plex-mono)] font-medium uppercase';

/**
 * The banner above the navbar (see Layout). Until LETTER_BANNER_END it's the
 * director's-letter banner; after that it's the matching-gift banner, which
 * hides itself once that campaign ends.
 *
 * The site is built statically. The first render uses the build time, so
 * it matches the saved HTML; the browser then checks its own date, and
 * switches at the cutoff if the page is left open, so the change happens on
 * time without a rebuild.
 */
export default function SiteBanner() {
  const [showLetter, setShowLetter] = useState(() => letterBannerActive(BUILD_TIME));
  useEffect(() => {
    const active = letterBannerActive(new Date());
    setShowLetter(active);
    if (!active) return;
    const msLeft = parseLocalDate(LETTER_BANNER_END, true) - new Date() + 1;
    // setTimeout fires at once for delays over ~24.8 days, so skip those.
    if (msLeft > 2 ** 31 - 1) return;
    const timer = setTimeout(() => setShowLetter(false), msLeft);
    return () => clearTimeout(timer);
  }, []);
  return showLetter ? <LetterBanner /> : <MatchBanner />;
}

// Set in next.config.js, so the server and the browser see the same value.
const BUILD_TIME = new Date(Number(process.env.BUILD_TIME) || Date.now());

function letterBannerActive(now) {
  return now <= parseLocalDate(LETTER_BANNER_END, true);
}

/**
 * "An open letter from Michael Lissner" banner, following the free.law design
 * in the banner mockups. The whole banner links to the letter. It's left off
 * the letter's own page.
 */
export function LetterBanner() {
  const { asPath } = useRouter();
  if (asPath.split(/[?#]/)[0].replace(/\/?$/, '/') === LETTER_URL) return null;

  // Phone layout (from the 390px mockup) below 480px, where the button
  // overlaps the photo. From 480px the photo sits beside the text and the
  // button stacks under it. From lg it's the one-line desktop layout, a
  // little smaller until xl so it fits.
  return (
    <section aria-label="An open letter from Michael Lissner" className={campaignFontVariables}>
      <Link
        href={LETTER_URL}
        className="group relative block overflow-hidden bg-white lg:border-l-8 lg:border-[#663367] no-underline text-purple-900 hover:text-purple-900 focus-visible:outline-3 focus-visible:outline-[#B292B5] focus-visible:-outline-offset-4"
      >
        <span className="relative mx-auto flex min-h-[200px] max-w-[1432px] flex-col min-[480px]:min-h-[176px] lg:h-[100px] lg:min-h-0 lg:flex-row lg:items-center lg:gap-6 lg:pl-[192px] lg:pr-8 xl:pr-[49px]">
          <Image
            src={lissnerPhoto}
            alt=""
            sizes="(min-width: 1024px) 137px, (min-width: 480px) 180px, 195px"
            className="absolute left-[-35px] top-[6px] h-[195px] w-[195px] max-w-none min-[480px]:bottom-0 min-[480px]:left-[-12px] min-[480px]:top-auto min-[480px]:h-[180px] min-[480px]:w-[180px] lg:bottom-auto lg:left-[27px] lg:top-[3px] lg:h-[137px] lg:w-[137px]"
          />
          <span className="relative flex flex-col gap-2 pl-[107px] pr-4 pt-[30px] min-[480px]:pl-[176px] lg:min-w-0 lg:grow lg:gap-1 lg:p-0">
            <span className={`${MONO} text-[10px] tracking-[.12em] text-[#663367] sm:text-xs lg:text-sm xl:text-base xl:tracking-[.14em]`}>
              <span className="hidden xl:inline">Please read: </span>An open letter from Michael Lissner
            </span>
            <span className="font-display text-[26px] font-extrabold leading-none sm:text-[28px] lg:text-[27px] lg:leading-tight xl:text-[31px]">
              A Legal System That Works for <span className="text-[#663367]">Everyone</span>
            </span>
          </span>
          <span className="font-display relative mx-5 mb-5 mt-auto flex h-[46px] shrink-0 items-center justify-center rounded-lg bg-purple-900 text-[22px] font-semibold text-white group-hover:bg-purple-800 min-[480px]:mb-6 min-[480px]:ml-[176px] min-[480px]:mt-4 min-[480px]:w-[254px] lg:m-0 lg:inline-flex lg:w-[210px] lg:rounded-md lg:text-lg xl:w-[254px] xl:text-[19px]">
            Read the letter
          </span>
        </span>
      </Link>
    </section>
  );
}

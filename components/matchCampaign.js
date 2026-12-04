import { useEffect, useState } from 'react';
import { MATCH_CAMPAIGN, parseLocalDate } from './dialog';
import NeonFormEmbed from './neonFormEmbed';
import { PurpleButton } from './button';

// Shared pieces of the 2026 year-end matching-gift campaign.

// Neon's "share" script for the matching-gift form, and the hosted form itself.
export const MATCH_FORM_SCRIPT =
  'https://donate.free.law/forms/share/Rk9STS1FTUJFRFNIQVJJTkctQ09ERTcw';
export const MATCH_FORM_URL = 'https://donate.free.law/forms/2026-match';

/**
 * Whether the campaign has ended, in the visitor's local time.
 *
 * Always false while rendering the static page, so campaign content is in the
 * built HTML; it flips in the browser once the campaign is over, so the page
 * changes on Jan 1 even before the site is rebuilt.
 */
function useMatchCampaignOver() {
  const [over, setOver] = useState(false);
  useEffect(() => {
    setOver(new Date() > parseLocalDate(MATCH_CAMPAIGN.end, true));
  }, []);
  return over;
}

/** Shows its children only while the matching-gift campaign is running. */
export function DuringMatch({ children }) {
  return useMatchCampaignOver() ? null : <>{children}</>;
}

/** Shows its children only once the matching-gift campaign is over. */
export function AfterMatch({ children }) {
  return useMatchCampaignOver() ? <>{children}</> : null;
}

/**
 * A large "Donate Now" button that goes to the matching-gift form while the
 * campaign runs and to `afterHref` once it's over.
 */
export function MatchDonateButton({ afterHref, children = 'Donate Now' }) {
  const href = useMatchCampaignOver() ? afterHref : MATCH_FORM_URL;
  return (
    <p className="not-prose my-6">
      <a
        href={href}
        className="inline-block rounded-xl bg-[#42203f] px-8 py-4 font-display text-xl font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#2b1429] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
      >
        {children}
      </a>
    </p>
  );
}

/**
 * The embedded matching-gift form, with a link to the hosted form if the
 * embed doesn't load.
 */
export function MatchFormEmbed() {
  return (
    <div className="not-prose my-8">
      <NeonFormEmbed
        src={MATCH_FORM_SCRIPT}
        fallback={
          <div className="flex justify-center">
            <PurpleButton href={MATCH_FORM_URL} size="lg">
              Donate Now
            </PurpleButton>
          </div>
        }
      />
    </div>
  );
}

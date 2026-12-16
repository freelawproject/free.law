import { useEffect, useState } from 'react';
import { MATCH_CAMPAIGN, parseLocalDate } from './dialog';

/**
 * Shows its children during the 2026 year-end matching-gift campaign and
 * `after` (nothing by default) once it's over. For campaign-only content in
 * a page, e.g.:
 *
 *   <DuringMatchCampaign>Every gift is matched through December 31.</DuringMatchCampaign>
 *
 * Like the site-wide banner, the campaign content is part of the static page
 * and is swapped out in the browser after MATCH_CAMPAIGN.end, so it goes away
 * on Jan 1 even before the site is rebuilt.
 *
 * `browserOnly` leaves the children out of the static page and adds them once
 * the date has been checked. Use it around embeds that load a script (like
 * NeonFormEmbed), so the script isn't loaded at all after the campaign.
 */
export default function DuringMatchCampaign({ children, after = null, browserOnly = false }) {
  // null until the date has been checked in the browser
  const [campaignOver, setCampaignOver] = useState(null);
  useEffect(() => {
    setCampaignOver(new Date() > parseLocalDate(MATCH_CAMPAIGN.end, true));
  }, []);
  if (campaignOver) return after;
  if (browserOnly && campaignOver === null) return null;
  return children;
}

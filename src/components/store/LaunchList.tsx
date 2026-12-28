import { siteConfig, PRIMARY_CTA } from '@/config/site';
import { storeClientConfig } from '@/lib/commerce';
import { LeadForm } from '@/components/kit/LeadForm';

/**
 * The default promises a message, nothing more. The earlier one gave the list
 * priority, which the business had not promised (Sampéa's claim check
 * rejected it, issue 123). The owner's own line comes from the site spec (launchNote).
 */
export const LAUNCH_NOTE =
  'Not on sale yet. Leave your name and email and we will write to you when it opens.';

/**
 * Shown instead of a price and a buy button while the store cannot take a
 * payment. Names and emails land in the owner's Tyashin Leads inbox, tagged
 * as launch-list sign-ups.
 */
export function LaunchList({ context }: { context?: string }) {
  const { origin, apiKey } = storeClientConfig();
  // One action, one name: the button says what the header button says, when
  // the header button is this site's launch list (a pre-launch build).
  const label =
    siteConfig.commerce?.prelaunch && PRIMARY_CTA?.href === '/shop' ? PRIMARY_CTA.label : undefined;
  return (
    <div className="grid gap-4">
      <p className="lead">{siteConfig.commerce?.launchNote || LAUNCH_NOTE}</p>
      <LeadForm
        apiUrl={origin}
        apiKey={apiKey}
        variant="launch-list"
        context={context}
        submitLabel={label}
      />
    </div>
  );
}

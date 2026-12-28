import { siteConfig } from '@/config/site';
import { LeadForm } from '@/components/kit/LeadForm';
import { storeClientConfig } from '@/lib/commerce';
import { cn } from '@/lib/utils';
import s from './AccessForm.module.css';

export interface AccessFormProps {
  /** What the person is asking about, kept with their name: a scent's name. */
  context?: string;
  /** `inline`: fields and button on one line from 768px, where there is room. */
  layout?: 'inline' | 'stacked';
  /** `message` is the Contact page's form, with a box to write in. */
  kind?: 'access' | 'message';
  className?: string;
}

/**
 * "Request access". The kit's form does the work (Leads inbox, spam checks);
 * this only dresses it. It takes the colours of the ground it stands on. The
 * page must be `force-dynamic`: the form's key exists only at runtime.
 */
export function AccessForm({
  context,
  layout = 'inline',
  kind = 'access',
  className,
}: AccessFormProps) {
  const { origin, apiKey } = storeClientConfig();
  const { email } = siteConfig.contact;
  return (
    <div className={cn(s.form, layout === 'inline' && s.inline, className)}>
      <LeadForm
        apiUrl={origin}
        apiKey={apiKey}
        variant={kind === 'access' ? 'launch-list' : 'enquiry'}
        submitLabel="Request access"
        context={context}
        fallback={email ? `Please write to ${email} instead.` : undefined}
      />
    </div>
  );
}

import { Application } from '@/app/(homepage)/templates';
import ContactForm from '../contact/form';
import { contactConfig } from '../contact/config.server';

export const dynamic = 'force-dynamic';

export default function Page() {
  const { siteKey, ready } = contactConfig();
  return (
    <Application creator>
      <ContactForm siteKey={siteKey} ready={ready} kind="creator" />
    </Application>
  );
}

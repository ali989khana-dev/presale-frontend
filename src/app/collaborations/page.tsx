import { Application } from '@/app/(homepage)/templates';
import { projects } from '../applications/projects';
import ContactForm from '../contact/form';
import { contactConfig } from '../contact/config.server';

export const dynamic = 'force-dynamic';

export default async function Page({
  searchParams
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const { project } = await searchParams;
  const subject = projects.find(p => p.slug === project)?.title;
  const { siteKey, ready } = contactConfig();
  return (
    <Application>
      <div id="proposal" className="scroll-mt-24">
        <ContactForm
          project={subject}
          siteKey={siteKey}
          ready={ready}
          kind="collaborations"
        />
      </div>
    </Application>
  );
}

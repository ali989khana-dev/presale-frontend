import { stories } from '@/components/hero-stories';
import { notFound } from 'next/navigation';
import { Header, Footer } from '../../(homepage)/homepage';
import { Flow } from '../../(homepage)/guides';
import { projects } from '../projects';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

// Use the credited documentary photographs already used in the incident gallery.
const photos: Record<string, number> = {
  tokens: 10,
  news: 13,
  identity: 7,
  wallets: 5,
  'ai-agents': 2,
  loyalty: 3,
  'machine-payments': 19,
  'social-networks': 15,
  defi: 38
};
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await project(props);
  return { title: item.title + ' | Metanews', description: item.lead };
}
export default async function Page(props: Props) {
  const item = await project(props);
  const photo = stories.find(story => story.id === photos[item.slug]);
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <main className="mn font-spaceGrotesk">
      <Header />
      <section className="mn-project">
        <a href="/applications" className="text-sky-300">
          ← <span>All applications</span>
        </a>
        <div className="mn-grid items-center mt-8">
          <div>
            <b className="uppercase text-xs tracking-widest">Project concept</b>
            <h1 className="mt-3">{item.title}</h1>
            <p>{item.lead}</p>
            <a
              className="mn-action mt-6"
              href={`/collaborations?project=${item.slug}#proposal`}
            >
              {item.cta}
              <ArrowUpRight size={18} />
            </a>
          </div>
          <figure>
            <img
              src={photo?.image ?? item.image}
              alt=""
              className="w-full aspect-video object-cover rounded-3xl"
            />
            {photo && (
              <figcaption className="mt-2 text-xs text-slate-400 text-right">
                <a
                  href={photo.credit}
                  target="_blank"
                  rel="noopener noreferrer"
                  translate="no"
                >
                  {photo.author} ↗
                </a>
              </figcaption>
            )}
          </figure>
        </div>
        <div className="mt-14">
          <h2>How it could work</h2>
          <p className="max-w-3xl">{item.example}</p>
          <Flow items={item.steps} />
        </div>
        <div className="mn-grid">
          <article className="mn-box p-6">
            <b className="text-xs uppercase tracking-widest">
              Real-world reference
            </b>
            <h3>{item.reference}</h3>
            <p>{item.context}</p>
            <a
              className="inline-flex gap-2 mt-5 text-sky-300"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>See how it works</span>
              <ArrowUpRight size={18} />
            </a>
          </article>
          <article className="mn-box p-6">
            <ShieldCheck className="text-teal-300" />
            <h3>Post-quantum design</h3>
            <p>{item.trust}</p>
            <a className="inline-block mt-5 text-sky-300" href="/post-quantum">
              What is post-quantum?
            </a>
          </article>
        </div>
        <div className="flex flex-wrap justify-between gap-5 mt-10 items-center">
          <a className="mn-secondary" href="/applications">
            All applications
          </a>
          <a className="text-right" href={`/applications/${next.slug}`}>
            <small className="block text-slate-300">Next application</small>
            <b>{next.title}</b> →
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}

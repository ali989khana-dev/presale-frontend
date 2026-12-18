import Image from 'next/image';
import { Footer } from '@/app/(homepage)/homepage';

export default function ComingSoon() {
  return (
    <main className="mn font-spaceGrotesk pt-20">
      <section className="flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center text-center">
        <Image
          src="/images/home/brand.png"
          alt="Metanews"
          width={112}
          height={112}
          priority
          className="mb-8 rounded-full shadow-[0_0_60px_#207bff45]"
        />
        <h1>
          Coming <b>soon</b>
        </h1>
        <div className="max-w-xl">
          <p>
            This feature isn’t available yet. Explore how Metanews plans to move
            from its current Layer 2 network to a post-quantum Layer 1.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="mn-action" href="/roadmap">
            View roadmap
          </a>
          <a className="mn-secondary" href="/">
            Back to home
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}

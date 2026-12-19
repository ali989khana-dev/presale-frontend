'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  X
} from 'lucide-react';
import { stories } from './hero-stories';
import styles from './incidents.module.css';

const rows = [0, 1, 2, 3].map(row => stories.filter((_, i) => i % 4 === row));
const sizes = ['h-[94%]', 'h-[72%]', 'h-[86%]', 'h-[78%]'];
const accent = {
  Opportunity: '#54e5ad',
  'Quantum Readiness': '#74c4ff',
  'Digital Security': '#ff8687',
  Ecosystem: '#c3a4ff'
};
const sections = [
  ['event', 'What happened', '#ffffff'],
  ['gap', 'Where the gap is', accent['Digital Security']],
  ['ai', 'How AI could help', accent['Quantum Readiness']],
  ['pq', 'Where post-quantum security fits', accent.Ecosystem],
  ['idea', 'What we could build together on MetaNews', accent.Opportunity]
] as const;

type Story = (typeof stories)[number];

function IncidentImage({ story }: { story: Story }) {
  return (
    <img
      src={story.image}
      alt={story.name}
      width={640}
      height={400}
      className={styles.photo}
      style={{ objectPosition: `50% ${story.position}%` }}
    />
  );
}

function Preview({
  story,
  row,
  onOpen
}: {
  story: Story;
  row: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={styles.preview}
      data-side={row < 2 ? 'bottom' : 'top'}
      style={{ borderColor: accent[story.topic] }}
      onClick={onOpen}
    >
      <div className={styles.visual}>
        <IncidentImage story={story} />
        <span>{story.name}</span>
      </div>
      <div className={styles.copy}>
        <span style={{ color: accent[story.topic] }}>
          {story.date} · {story.topic}
        </span>
        <strong>{story.title}</strong>
        <p>{story.summary}</p>
        <b>
          View story <ArrowUpRight size={15} />
        </b>
      </div>
    </button>
  );
}

function showStory(panel: HTMLDialogElement | null) {
  if (!panel) return;
  panel.show();
  panel.scrollTop = 0;
  panel.scrollIntoView({ block: 'nearest' });
}

export default function InfiniteScroll({
  dialogRef
}: {
  dialogRef?: React.RefObject<HTMLDialogElement | null>;
}) {
  const heading = useId();
  const [index, setIndex] = useState(0);
  const localDialog = useRef<HTMLDialogElement>(null);
  const dialog = dialogRef ?? localDialog;
  const story = stories[index];
  const [preview, setPreview] = useState<Story | null>(null);
  useEffect(() => {
    const panel = dialog.current;
    function dismiss(e: PointerEvent) {
      if (panel?.open && e.target instanceof Node && !panel.contains(e.target))
        panel.close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setPreview(null);
        panel?.close();
      }
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [dialog]);
  function openStory(item: Story) {
    setPreview(null);
    setIndex(stories.indexOf(item));
    showStory(dialog.current);
  }
  function move(delta: number) {
    setIndex(i => (i + delta + stories.length) % stories.length);
  }
  useEffect(() => {
    dialog.current?.scrollTo(0, 0);
  }, [index]);

  return (
    <>
      <div
        className={styles.wall}
        onPointerLeave={() => setPreview(null)}
        onPointerDown={e => {
          if (e.pointerType === 'touch') setPreview(null);
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-start overflow-hidden bg-gradient-to-r from-[#060B1D] to-[#151D37]"
        >
          {rows.map((items, row) => (
            <div
              key={row}
              className={`hero-track flex h-1/4 shrink-0 animate-scroll items-center ${
                row % 2 ? 'reverse' : ''
              }`}
            >
              {Array.from({ length: 4 }, (_, repeat) =>
                items.map((item, i) => (
                  <button
                    type="button"
                    key={`${repeat}-${item.id}`}
                    style={
                      {
                        '--story-color': accent[item.topic]
                      } as React.CSSProperties
                    }
                    tabIndex={-1}
                    onClick={() => openStory(item)}
                    onPointerLeave={e => {
                      if (
                        !(
                          e.relatedTarget instanceof Element &&
                          e.relatedTarget.closest('.' + styles.preview)
                        )
                      )
                        setPreview(null);
                    }}
                    onPointerEnter={e => {
                      if (
                        !dialog.current?.open &&
                        e.pointerType === 'mouse' &&
                        window.matchMedia('(min-width: 761px)').matches
                      )
                        setPreview(item);
                    }}
                    className={`hero-tile relative mx-2 aspect-[3/2] shrink-0 overflow-hidden rounded-2xl ${styles.tile} ${
                      sizes[(i + row + (repeat % 2)) % 4]
                    } ${row % 2 ? 'opacity-90 hover:opacity-100' : ''}`}
                  >
                    <IncidentImage story={item} />
                    <span className={styles.label}>
                      <strong>{item.name}</strong>
                      <span>{item.title}</span>
                    </span>
                  </button>
                ))
              )}
            </div>
          ))}
        </div>
        {preview && (
          <Preview
            key={preview.id}
            onOpen={() => openStory(preview)}
            story={preview}
            row={stories.indexOf(preview) % 4}
          />
        )}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setPreview(null)}
        aria-labelledby={heading}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
        style={{ '--story-color': accent[story.topic] } as React.CSSProperties}
        className={styles.panel}
      >
        <article>
          <div className="sticky top-0 z-10 h-0">
            <button
              type="button"
              aria-label="Close story"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-3 rounded-full bg-black/75 p-2 hover:bg-black"
            >
              <X size={20} />
            </button>
          </div>
          <div className="aspect-[2/1]">
            <IncidentImage story={story} />
          </div>
          <div className="p-6" aria-live="polite">
            <p
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: accent[story.topic] }}
            >
              {story.topic} · {story.date}
            </p>
            <h2 id={heading} className="mt-2 text-2xl leading-tight font-bold">
              {story.name} — {story.title}
            </h2>
            <dl className="my-5 space-y-4">
              {sections.map(([key, label, color]) => (
                <div key={key}>
                  <dt className="font-semibold" style={{ color }}>
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-300">
                    {story[key]}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber-300 hover:underline"
            >
              {story.source === 'www.sec.gov'
                ? 'Find filing on EDGAR'
                : 'Read source · ' + story.source}
              <ArrowUpRight size={16} />
            </a>
            <div className="mt-5 text-xs leading-relaxed text-slate-400">
              {story.caption}
              {story.credit && (
                <>
                  {' '}
                  ·{' '}
                  <a
                    className="underline"
                    href={story.credit}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {story.author}
                  </a>
                  {story.licenseUrl && (
                    <>
                      {' '}
                      ·{' '}
                      <a
                        className="underline"
                        href={story.licenseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        License
                      </a>
                    </>
                  )}{' '}
                  · Cropped to fit.
                </>
              )}
            </div>
          </div>
          <footer className="sticky bottom-0 bg-[#0a1228] flex items-center justify-between border-t border-white/10 px-5 py-3">
            <button
              type="button"
              aria-label="Previous story"
              className="rounded-full bg-white/10 p-2 hover:bg-white/20"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <span className="text-sm tabular-nums">
              {index + 1} / {stories.length}
            </span>
            <button
              type="button"
              aria-label="Next story"
              className="rounded-full bg-white/10 p-2 hover:bg-white/20"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </footer>
        </article>
      </dialog>
    </>
  );
}

export function ExploreStories({
  dialogRef
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
}) {
  return (
    <button
      type="button"
      onClick={() => showStory(dialogRef.current)}
      className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/20 bg-[#08112c]/95 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:border-amber-300"
    >
      <Layers size={16} className="text-amber-300" />
      Explore stories
    </button>
  );
}

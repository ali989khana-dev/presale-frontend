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
const accent = [
  'text-amber-300',
  'text-rose-300',
  'text-sky-300',
  'text-teal-300'
];

type Story = (typeof stories)[number];

function IncidentImage({ story }: { story: Story }) {
  return (
    <img
      src={story.image}
      alt={story.name}
      width={640}
      height={400}
      className={
        story.image.endsWith('.png') && !story.image.includes('marriott')
          ? styles.logo
          : styles.photo
      }
    />
  );
}

function Preview({ story, row }: { story: Story; row: number }) {
  return (
    <a
      className={styles.preview}
      data-side={row < 2 ? 'bottom' : 'top'}
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={styles.visual}>
        <IncidentImage story={story} />
        <span>{story.name}</span>
      </div>
      <div className={styles.copy}>
        <span>
          {story.date} · {story.topic}
        </span>
        <strong>{story.title}</strong>
        <p>{story.summary}</p>
        <b>
          Read source <ArrowUpRight size={15} />
        </b>
      </div>
    </a>
  );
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
    if (!preview) return;
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') setPreview(null);
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [preview]);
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
              {Array.from({ length: 8 }, (_, repeat) =>
                items.map((item, i) => (
                  <a
                    key={repeat + item.id}
                    href={item.url}
                    tabIndex={-1}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerEnter={e => {
                      if (
                        e.pointerType === 'mouse' &&
                        window.matchMedia('(min-width: 761px)').matches
                      )
                        setPreview(item);
                    }}
                    className={`hero-tile relative mx-2 aspect-[3/2] shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10 hover:ring-amber-300/80 ${
                      sizes[(i + row + (repeat % 4)) % 4]
                    } ${row % 2 ? 'opacity-90 hover:opacity-100' : ''}`}
                  >
                    <IncidentImage story={item} />
                    <span className={styles.label}>
                      <strong>{item.name}</strong>
                      <span>{item.label}</span>
                    </span>
                  </a>
                ))
              )}
            </div>
          ))}
        </div>
        {preview && (
          <Preview
            key={preview.id}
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
        onClick={e => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,440px)] overflow-y-auto rounded-3xl border border-white/15 bg-[#0a1228] text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <article>
          <div className="relative">
            <div className="aspect-[3/2]">
              <IncidentImage story={story} />
            </div>
            <button
              type="button"
              aria-label="Close story"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-3 rounded-full bg-black/75 p-2 hover:bg-black"
            >
              <X size={20} />
            </button>
          </div>
          <div className="p-6" aria-live="polite">
            <p
              className={`text-xs font-bold uppercase tracking-wider ${
                accent[index % 4]
              }`}
            >
              {story.topic} · {story.date}
            </p>
            <h2 id={heading} className="mt-2 text-2xl leading-tight font-bold">
              {story.name} — {story.title}
            </h2>
            <p className="my-4 text-base leading-relaxed text-slate-300">
              {story.summary}
            </p>
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber-300 hover:underline"
            >
              Source · {story.source}
              <ArrowUpRight size={16} />
            </a>
            <div className="mt-5 text-xs leading-relaxed text-slate-400">
              {story.caption}{' '}
              <a
                className="underline"
                href={story.credit}
                target="_blank"
                rel="noopener noreferrer"
              >
                {story.author}
              </a>{' '}
              ·{' '}
              {story.licenseUrl ? (
                <a
                  className="underline"
                  href={story.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {story.license}
                </a>
              ) : (
                story.license
              )}{' '}
              · Image may be cropped to fit.
            </div>
          </div>
          <footer className="flex items-center justify-between border-t border-white/10 px-5 py-3">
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
      onClick={() => dialogRef.current?.showModal()}
      className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/20 bg-[#08112c]/95 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:border-amber-300"
    >
      <Layers size={16} className="text-amber-300" />
      Explore stories
    </button>
  );
}

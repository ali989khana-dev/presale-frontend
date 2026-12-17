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

const rows = [0, 1, 2, 3].map(row => stories.slice(row * 4, row * 4 + 4));
const sizes = ['h-[94%]', 'h-[72%]', 'h-[86%]', 'h-[78%]'];
const accent = [
  'text-amber-300',
  'text-rose-300',
  'text-sky-300',
  'text-teal-300'
];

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
  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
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
            {/* Repeat identical halves for the 50% scroll loop. */}
            {Array.from({ length: 8 }, (_, repeat) =>
              items.map(({ id, name, date, title }, i) => (
                <button
                  key={repeat + id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => open(row * 4 + i)}
                  className={`hero-tile group relative mx-2 aspect-[3/2] shrink-0 cursor-pointer overflow-hidden rounded-2xl ring-1 ring-white/10 hover:ring-amber-300/70 hover:shadow-2xl ${
                    sizes[(i + row + (repeat % 4)) % 4]
                  } ${row % 2 ? 'opacity-60 hover:opacity-100' : ''}`}
                >
                  <img
                    src={`/images/hero-companies/${id}.webp`}
                    alt={name}
                    width={768}
                    height={512}
                    className="size-full object-cover"
                  />
                  <span className="absolute inset-0 flex flex-col justify-end gap-1 bg-gradient-to-t from-[#04091b] via-[#04091b]/85 to-transparent p-3 text-left text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <span className={`text-xs font-semibold ${accent[row]}`}>
                      {name} · {date}
                    </span>
                    <strong className="text-sm leading-tight">{title}</strong>
                    <span className="flex items-center gap-1 text-xs">
                      Read story <ArrowUpRight size={14} />
                    </span>
                  </span>
                </button>
              ))
            )}
          </div>
        ))}
      </div>
      <dialog
        ref={dialog}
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
            <img
              src={`/images/hero-companies/${story.id}.webp`}
              alt=""
              className="aspect-[3/2] w-full object-cover"
            />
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
                accent[Math.floor(index / 4)]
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

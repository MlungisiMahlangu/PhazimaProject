"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  getProjectsByCategory,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectGallery() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [index, setIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const filtered = useMemo(() => getProjectsByCategory(category), [category]);
  const active = index === null ? null : filtered[index];
  const previous = index === null ? null : filtered[(index - 1 + filtered.length) % filtered.length];
  const next = index === null ? null : filtered[(index + 1) % filtered.length];

  const move = (direction: 1 | -1) => {
    setIndex((current) => {
      if (current === null) return current;
      return (current + direction + filtered.length) % filtered.length;
    });
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {projectCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              setIndex(null);
            }}
            className={cn(
              "min-h-10 rounded-full border px-4 text-[0.78rem] font-semibold transition-colors",
              category === item
                ? "border-ink-950 bg-ink-950 text-white"
                : "border-mist-300 bg-white text-ink-600 hover:border-ink-500 hover:text-ink-900",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-ink-500" aria-live="polite">
        {filtered.length} photographs
      </p>

      <div className="mt-6 columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {filtered.map((project, projectIndex) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setIndex(projectIndex)}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl bg-mist-100 text-left md:mb-4"
            aria-label={`Open photograph: ${project.caption}`}
          >
            <Image
              quality={90}
              src={project.image.src}
              alt={project.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 48vw"
              placeholder="blur"
              blurDataURL={project.image.blurDataURL}
              className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-ink-950/5 to-transparent opacity-100 md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100" />
            <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-3 opacity-100 md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100">
              <span className="text-[0.58rem] font-semibold tracking-[0.14em] text-safety-300 uppercase">
                {project.category}
              </span>
              <span className="text-[0.72rem] leading-snug font-medium text-white">
                {project.caption}
              </span>
            </span>
          </button>
        ))}
      </div>

      <Dialog.Root open={index !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-ink-950/95 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-0 z-[90] flex flex-col outline-none"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                move(1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                move(-1);
              }
            }}
            onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const end = event.changedTouches[0]?.clientX ?? touchStart;
              if (Math.abs(end - touchStart) > 55) move(end < touchStart ? 1 : -1);
              setTouchStart(null);
            }}
          >
            <Dialog.Title className="sr-only">Project photograph</Dialog.Title>
            <Dialog.Description className="sr-only">
              {active?.caption ?? "Project photograph"}
            </Dialog.Description>

            {previous && previous.id !== active?.id ? (
              <link rel="preload" as="image" href={previous.image.src} />
            ) : null}
            {next && next.id !== active?.id ? (
              <link rel="preload" as="image" href={next.image.src} />
            ) : null}

            <div className="flex items-center justify-between px-4 py-4 text-white sm:px-6">
              <span className="text-xs font-semibold tracking-[0.16em] text-white/50">
                {index !== null ? `${index + 1} / ${filtered.length}` : ""}
              </span>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
                  aria-label="Close gallery"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </Dialog.Close>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16">
              <button
                type="button"
                onClick={() => move(-1)}
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink-950/60 text-white transition-colors hover:bg-white/10 sm:left-5"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>

              {active ? (
                <Image
                  quality={90}
                  src={active.image.src}
                  alt={active.alt}
                  width={active.image.width}
                  height={active.image.height}
                  sizes="92vw"
                  placeholder="blur"
                  blurDataURL={active.image.blurDataURL}
                  className="max-h-[74svh] w-auto max-w-full rounded-lg object-contain"
                />
              ) : null}

              <button
                type="button"
                onClick={() => move(1)}
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink-950/60 text-white transition-colors hover:bg-white/10 sm:right-5"
                aria-label="Next photograph"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="px-4 pt-3 pb-6 text-center sm:px-6">
              <p className="text-[0.6rem] font-semibold tracking-[0.16em] text-safety-300 uppercase">
                {active?.category}
              </p>
              <p className="mt-1 text-sm text-white/80">{active?.caption}</p>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

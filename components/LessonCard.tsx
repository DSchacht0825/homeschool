"use client";

import { useState } from "react";
import type { LessonEntry } from "@/lib/types";

const CATEGORY_COLORS: Record<LessonEntry["category"], string> = {
  "practical-life": "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  unschooling: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
  "arts-enrichment": "bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-200",
  "core-academics": "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200",
};

const GRADE_LABELS: Record<LessonEntry["gradeBand"], string> = {
  "1st": "1st Grade",
  "3rd": "3rd Grade",
  both: "Both Kids",
};

export default function LessonCard({ lesson }: { lesson: LessonEntry }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md transition-shadow">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-4 flex flex-col gap-2 cursor-pointer"
        aria-expanded={open}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[lesson.category]}`}
          >
            {lesson.subject}
          </span>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {GRADE_LABELS[lesson.gradeBand]}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 ml-auto">
            {lesson.duration}
          </span>
        </div>
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {lesson.title}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {lesson.description}
        </p>
      </button>

      {open && (
        <div className="px-4 pb-4 flex flex-col gap-3 border-t border-black/5 dark:border-white/5 pt-3">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-1">
              Materials
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {lesson.materials.map((m) => (
                <li
                  key={m}
                  className="text-xs bg-zinc-50 dark:bg-zinc-800 border border-black/5 dark:border-white/10 rounded px-2 py-1 text-zinc-700 dark:text-zinc-300"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-1">
              Steps
            </h4>
            <ol className="list-decimal list-inside text-sm text-zinc-700 dark:text-zinc-300 flex flex-col gap-1">
              {lesson.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-1">
              Why it matters
            </h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 italic">
              {lesson.principle}
            </p>
          </div>

          {(lesson.adaptUp || lesson.adaptDown) && (
            <div className="flex flex-col gap-1">
              {lesson.adaptUp && (
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="font-semibold">To extend: </span>
                  {lesson.adaptUp}
                </p>
              )}
              {lesson.adaptDown && (
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="font-semibold">To simplify: </span>
                  {lesson.adaptDown}
                </p>
              )}
            </div>
          )}

          {lesson.resources && lesson.resources.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-1">
                Resources
              </h4>
              <ul className="flex flex-col gap-1">
                {lesson.resources.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-sm text-sky-700 dark:text-sky-400 hover:underline underline-offset-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M4 2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7.414A2 2 0 0 0 13.414 6L10 2.586A2 2 0 0 0 8.586 2H4Zm5 1.5L13.5 8H9.5a.5.5 0 0 1-.5-.5V3.5Z" />
                      </svg>
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {lesson.tags.map((t) => (
              <span
                key={t}
                className="text-[11px] text-zinc-500 dark:text-zinc-500 bg-transparent"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import type { Category, GradeBand, LessonEntry } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/types";
import LessonCard from "./LessonCard";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];
const GRADE_BANDS: { value: GradeBand | "all"; label: string }[] = [
  { value: "all", label: "All Grades" },
  { value: "1st", label: "1st Grade" },
  { value: "3rd", label: "3rd Grade" },
  { value: "both", label: "Both Kids" },
];

export default function CurriculumBrowser({
  lessons,
}: {
  lessons: LessonEntry[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [gradeBand, setGradeBand] = useState<GradeBand | "all">("all");
  const [subject, setSubject] = useState<string | "all">("all");

  const fuse = useMemo(
    () =>
      new Fuse(lessons, {
        keys: [
          { name: "title", weight: 2 },
          { name: "description", weight: 1 },
          { name: "tags", weight: 1.5 },
          { name: "subject", weight: 1 },
          { name: "principle", weight: 0.5 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [lessons]
  );

  const subjects = useMemo(() => {
    const set = new Set<string>();
    for (const l of lessons) {
      if (category === "all" || l.category === category) set.add(l.subject);
    }
    return Array.from(set).sort();
  }, [lessons, category]);

  const filtered = useMemo(() => {
    let results = query.trim() ? fuse.search(query.trim()).map((r) => r.item) : lessons;

    if (category !== "all") {
      results = results.filter((l) => l.category === category);
    }
    if (subject !== "all") {
      results = results.filter((l) => l.subject === subject);
    }
    if (gradeBand !== "all") {
      results = results.filter(
        (l) => l.gradeBand === gradeBand || l.gradeBand === "both"
      );
    }
    return results;
  }, [query, category, subject, gradeBand, fuse, lessons]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lessons, e.g. &quot;pouring&quot;, &quot;fractions&quot;, &quot;nature journal&quot;..."
          className="w-full rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-zinc-900 px-4 py-3 text-base text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <div className="flex flex-wrap gap-2">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as Category | "all");
              setSubject("all");
            }}
            className="rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-800 dark:text-zinc-200"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-800 dark:text-zinc-200"
          >
            <option value="all">All Subjects</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={gradeBand}
            onChange={(e) => setGradeBand(e.target.value as GradeBand | "all")}
            className="rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-800 dark:text-zinc-200"
          >
            {GRADE_BANDS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>

          {(query || category !== "all" || subject !== "all" || gradeBand !== "all") && (
            <button
              onClick={() => {
                setQuery("");
                setCategory("all");
                setSubject("all");
                setGradeBand("all");
              }}
              className="text-sm text-zinc-500 dark:text-zinc-400 underline underline-offset-2 px-2 py-2"
            >
              Clear filters
            </button>
          )}
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {filtered.length} lesson{filtered.length === 1 ? "" : "s"} found
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="text-zinc-500 dark:text-zinc-400 text-sm py-12 text-center">
          No lessons match. Try a broader search or clear filters.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      )}
    </div>
  );
}

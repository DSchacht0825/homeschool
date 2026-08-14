import type { LessonEntry } from "./types";
import practicalLife from "@/data/practical-life.json";
import unschooling from "@/data/unschooling.json";
import artsEnrichment from "@/data/arts-enrichment.json";
import coreAcademics from "@/data/core-academics.json";

export function getAllLessons(): LessonEntry[] {
  return [
    ...(practicalLife as LessonEntry[]),
    ...(unschooling as LessonEntry[]),
    ...(artsEnrichment as LessonEntry[]),
    ...(coreAcademics as LessonEntry[]),
  ];
}

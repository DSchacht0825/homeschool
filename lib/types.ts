export type Category =
  | "practical-life"
  | "unschooling"
  | "arts-enrichment"
  | "core-academics";

export type GradeBand = "1st" | "3rd" | "both";

export interface LessonEntry {
  id: string;
  title: string;
  category: Category;
  subject: string;
  gradeBand: GradeBand;
  duration: string;
  materials: string[];
  description: string;
  steps: string[];
  principle: string;
  adaptUp?: string;
  adaptDown?: string;
  tags: string[];
  resources?: { label: string; url: string }[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
  "practical-life": "Practical Life & Montessori",
  unschooling: "Unschooling & Interest-Led",
  "arts-enrichment": "Arts & Enrichment",
  "core-academics": "Core Academics",
};

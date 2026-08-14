import { getAllLessons } from "@/lib/data";
import CurriculumBrowser from "@/components/CurriculumBrowser";

export default function Home() {
  const lessons = getAllLessons();

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col gap-8">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            Our Homeschool Curriculum
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Montessori and unschooling-inspired lesson ideas for 1st and 3rd
            grade, searchable by subject and activity type.
          </p>
        </header>

        <CurriculumBrowser lessons={lessons} />
      </main>
    </div>
  );
}

import { ComponentShowcase } from "@/components/ComponentShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
            Intelligent Form Filler
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">
            Component Showcase
          </h1>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-300">
            Preview the base UI, chat, and form widgets with sample data and
            states before wiring them into flows.
          </p>
        </header>
        <ComponentShowcase />
      </div>
    </main>
  );
}

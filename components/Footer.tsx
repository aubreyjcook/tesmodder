import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-8 py-6 text-sm text-zinc-500 sm:flex-row">
        <p>© {year} tesmodder</p>
        <p>Not affiliated with Bethesda, Microsoft, or Playground Games.</p>
      </div>
    </footer>
  );
}

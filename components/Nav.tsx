import Link from "next/link";

const links = [
  { href: "/mods", label: "Mods" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between px-8 py-4"
      >
        <Link href="/" className="text-lg font-bold tracking-tight">
          tesmodder
        </Link>
        <ul className="flex items-center gap-6 text-sm text-zinc-500">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
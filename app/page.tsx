export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold tracking-tight">tesmodder</h1>
      <p className="text-lg text-zinc-500">
        Mods, guides, and content for The Elder Scrolls, Fallout, Fable, and
        similar games.
      </p>
      <section className="flex flex-col items-center gap-4 sm:flex-row">
      <h2 className="text-2xl font-bold tracking-tight">Socials</h2>
      <p className="text-lg text-zinc-500">
        YouTube:{" "}
        <a
          href="https://www.youtube.com/@tesmodder"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          @tesmodder
        </a>
        Twitch:{" "}
        <a
          href="https://www.twitch.tv/tesmodder"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          @tesmodder
        </a>
      </p>
      </section>
    </main>
  );
}
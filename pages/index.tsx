import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

import { games } from "@/data/games";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Gamer Zone | Game Selector Dashboard</title>
        <meta
          name="description"
          content="Pick a game and play instantly. Tap any card to launch the single-file HTML game in the Gamer Zone player."
        />
      </Head>
      <div
        className={`${geistSans.className} ${geistMono.className} min-h-screen bg-slate-950 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.12),_rgba(148,163,184,0)_60%)] text-white`}
      >
        <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 py-12 sm:px-10 md:px-12 lg:px-16">
          <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.5em] text-sky-300">
                Gamer Zone
              </span>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Your family-friendly arcade, all in one tap
              </h1>
              <p className="text-base text-zinc-200 sm:text-lg">
                Browse the games you&apos;ve vibe coded together, pick a card,
                and launch instantly. Everything is tuned for iPad, so taps,
                tilts, and split-screen play feel amazing.
              </p>
            </div>
            <div className="flex items-center gap-3 self-start md:self-center">
              <div className="rounded-3xl border border-white/10 bg-white/10 px-4 py-3 text-sm leading-tight text-zinc-200">
                <p className="text-xs uppercase tracking-wide text-sky-300">
                  Next up
                </p>
                <p className="font-medium text-white">Add your newest game</p>
                <p className="text-xs text-zinc-300">
                  Drop the HTML file into <code>/public/games</code>
                </p>
              </div>
            </div>
          </header>

          <section className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {games.map((game) => (
              <Link
                key={game.slug}
                href={`/games/${game.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_20px_45px_-20px_rgba(15,76,129,0.55)] backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={game.screenshot}
                    alt={`Screenshot of ${game.title}`}
                    fill
                    sizes="(min-width: 1280px) 320px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={game.slug === "space-dash"}
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${game.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-90`}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 px-6 pb-7 pt-6">
                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span>{game.genre}</span>
                    <span>{game.playTime}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-white">
                      {game.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                      {game.description}
                    </p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-sky-300">
                    Play now
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3.5 10a.75.75 0 0 1 .75-.75h9.69l-2.72-2.72a.75.75 0 1 1 1.06-1.06l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 1 1-1.06-1.06l2.72-2.72H4.25A.75.75 0 0 1 3.5 10Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </section>
        </main>
      </div>
    </>
  );
}

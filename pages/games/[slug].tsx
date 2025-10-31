import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import type { GameMeta } from "@/data/games";
import { games, getGameBySlug } from "@/data/games";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type GamePageProps = {
  game: GameMeta;
};

export default function GamePlayer({ game }: GamePageProps) {
  return (
    <>
      <Head>
        <title>{`${game.title} | Gamer Zone`}</title>
        <meta name="description" content={game.description} />
      </Head>
      <div
        className={`${geistSans.className} ${geistMono.className} min-h-screen bg-slate-950 text-white`}
      >
        <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-10 sm:px-10 md:px-12 lg:px-16">
          <nav className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-sky-200 transition-colors duration-200 hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M16.5 10a.75.75 0 0 1-.75.75H6.06l2.72 2.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 1.06L6.06 9.25h9.69a.75.75 0 0 1 .75.75Z"
                  clipRule="evenodd"
                />
              </svg>
              Back to games
            </Link>
            <p className="hidden text-xs uppercase tracking-[0.4em] text-sky-300 sm:block">
              Gamer Zone
            </p>
          </nav>

          <header className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.35em] text-sky-300">
              {game.genre}
            </span>
            <h1 className="text-4xl font-semibold sm:text-5xl">
              {game.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              {game.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-sky-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <section className="flex flex-1 flex-col gap-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_25px_60px_-30px_rgba(37,99,235,0.6)]">
              <iframe
                title={game.title}
                src={game.htmlPath}
                className="h-[75vh] min-h-[420px] w-full"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-200 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-sky-300">
                  Tip
                </p>
                <p className="font-medium text-white">
                  Rotate your iPad to landscape for a bigger play window.
                </p>
              </div>
              <p>
                Replace <code>{game.htmlPath}</code> with your own HTML game file
                to go live instantly.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: games.map((game) => ({ params: { slug: game.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<GamePageProps> = async ({
  params,
}) => {
  const slug = params?.slug;

  if (typeof slug !== "string") {
    return { notFound: true };
  }

  const game = getGameBySlug(slug);

  if (!game) {
    return { notFound: true };
  }

  return {
    props: {
      game,
    },
  };
};

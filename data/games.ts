export type GameMeta = {
  slug: string;
  title: string;
  description: string;
  genre: string;
  playTime: string;
  tags: string[];
  screenshot: string;
  htmlPath: string;
  accent: string;
};

export const games: GameMeta[] = [
  {
    slug: "space-dash",
    title: "Space Dash",
    description:
      "Zip through hyperspace, dodge wandering comets, and gather stardust before the clock runs out.",
    genre: "Arcade",
    playTime: "3-5 min",
    tags: ["Quick Play", "1 Player", "Tilt Friendly"],
    screenshot: "/games/space-dash-thumb.svg",
    htmlPath: "/games/space-dash.html",
    accent: "from-indigo-500/40 via-purple-500/30 to-blue-500/20",
  },
  {
    slug: "pixel-painter",
    title: "Pixel Painter",
    description:
      "Pick a color palette, tap the canvas, and watch your pixel art bloom one square at a time.",
    genre: "Creative",
    playTime: "Open-ended",
    tags: ["Relaxed", "Stylus Ready", "Save & Share"],
    screenshot: "/games/pixel-painter-thumb.svg",
    htmlPath: "/games/pixel-painter.html",
    accent: "from-amber-400/40 via-pink-400/30 to-rose-400/20",
  },
  {
    slug: "jungle-runner",
    title: "Jungle Runner",
    description:
      "Leap across ancient ruins, slide under vines, and race the rainforest rhythm to the finish.",
    genre: "Runner",
    playTime: "5-7 min",
    tags: ["High Score", "2 Player Relay", "Rhythm Boost"],
    screenshot: "/games/jungle-runner-thumb.svg",
    htmlPath: "/games/jungle-runner.html",
    accent: "from-emerald-500/40 via-lime-500/30 to-teal-400/20",
  },
  {
    slug: "mega-tac-four",
    title: "Mega Tac Four",
    description:
      "Classic Tic-Tac-Toe supersized: line up four in a row on an 8×8 board before your opponent locks the grid.",
    genre: "Strategy",
    playTime: "5-10 min",
    tags: ["2 Player", "Head-to-Head", "Logic"],
    screenshot: "/games/mega-tac-four-thumb.svg",
    htmlPath: "/games/mega-tac-four.html",
    accent: "from-cyan-500/40 via-blue-500/30 to-slate-500/20",
  },
];

export const getGameBySlug = (slug: string) =>
  games.find((game) => game.slug === slug);

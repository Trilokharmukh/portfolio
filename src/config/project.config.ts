import memoryGame from "../../public/images/memory-game.png";

import pokemonExplorer from "../../public/images/pokemon-explorer.png";
import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    title: "Memory Game",
    description:
      "A card matching game built with vanilla JavaScript. Flip pairs of cards and remember their positions to clear the board.",
    image: memoryGame,
    tags: ["Vanilla JavaScript", "CSS", "HTML"],
    github: "https://github.com/Trilokharmukh/memory-game",
    live: "https://memory-game-mauve-psi.vercel.app/",
  },
  {
    title: "Pokémon Explorer",
    description:
      "A Pokémon browser built with the Next.js App Router, combining server rendering and static generation for fast navigation.",
    image: pokemonExplorer,
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/Trilokharmukh/pokemon-explorer",
    live: "https://pokemon-explorer-ochre.vercel.app/",
  },
];

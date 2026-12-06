"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

export type MediaCategory = "Game" | "Movie" | "TV Show";
export type MediaStatus = "Completed" | "Played" | "Playing" | "Watching" | "On Deck";

export interface ShelfEntry {
  id: string;
  title: string;
  year: string;
  category: MediaCategory;
  status: MediaStatus;
  genre: string;
  platform: string;
  poster: string;
  note: string;
}

const INITIAL_VISIBLE = 6;

const ENTRIES: ShelfEntry[] = [
  // Games
  {
    id: "god-of-war-2018",
    title: "God of War",
    year: "2018",
    category: "Game",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "PC",
    poster: "/images/games/god-of-war-2018.jpg",
    note: "Unforgettable father-son story, weighty Leviathan Axe combat, and that single-take camera.",
  },
  {
    id: "detroit-become-human",
    title: "Detroit: Become Human",
    year: "2018",
    category: "Game",
    status: "Completed",
    genre: "Interactive Drama",
    platform: "PC",
    poster: "/images/games/detroit-become-human.jpg",
    note: "Branching narrative done right — every tiny decision actually felt like it carried weight.",
  },
  {
    id: "the-last-of-us-part-1",
    title: "The Last of Us Part I",
    year: "2023",
    category: "Game",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "PC",
    poster: "/images/games/the-last-of-us-part-1.jpg",
    note: "Raw, grounded storytelling and tension that sticks with you long after the credits roll.",
  },
  {
    id: "spider-man-remastered",
    title: "Marvel's Spider-Man Remastered",
    year: "2022",
    category: "Game",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "PC",
    poster: "/images/games/spider-man-remastered.jpg",
    note: "Swinging through New York never gets old, and the story hits harder than expected.",
  },
  {
    id: "spider-man-miles-morales",
    title: "Marvel's Spider-Man: Miles Morales",
    year: "2022",
    category: "Game",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "PC",
    poster: "/images/games/spider-man-miles-morales.jpg",
    note: "Tighter, punchier follow-up with winter NYC vibes and awesome Venom-power combat.",
  },
  {
    id: "spider-man-2",
    title: "Marvel's Spider-Man 2",
    year: "2025",
    category: "Game",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "PC",
    poster: "/images/games/spider-man-2.jpg",
    note: "Faster web-wings traversal, two playable Spideys, and an intense symbiote arc.",
  },
  {
    id: "ghost-of-tsushima",
    title: "Ghost of Tsushima",
    year: "2024",
    category: "Game",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "PC",
    poster: "/images/games/ghost-of-tsushima.jpg",
    note: "Every frame looks like a painting, paired with razor-sharp samurai swordplay.",
  },
  {
    id: "gta-5",
    title: "Grand Theft Auto V",
    year: "2015",
    category: "Game",
    status: "Completed",
    genre: "Open-World Action",
    platform: "PC",
    poster: "/images/games/gta-5.jpg",
    note: "Classic chaotic sandbox — heists, Los Santos, and three-protagonist mayhem.",
  },
  {
    id: "007-first-light",
    title: "007 First Light",
    year: "2026",
    category: "Game",
    status: "Completed",
    genre: "Espionage Action",
    platform: "PC",
    poster: "/images/games/007-first-light.jpg",
    note: "IO Interactive's origin story for a young James Bond — stealth, gadgets, and spycraft.",
  },
  {
    id: "valorant",
    title: "Valorant",
    year: "2020",
    category: "Game",
    status: "Playing",
    genre: "Tactical FPS",
    platform: "PC",
    poster: "/images/games/valorant.jpg",
    note: "Sharp aim, agent utility combos, and late-night ranked clutches with friends.",
  },
  {
    id: "resident-evil-7",
    title: "Resident Evil 7: Biohazard",
    year: "2017",
    category: "Game",
    status: "Played",
    genre: "Survival Horror",
    platform: "PC",
    poster: "/images/games/resident-evil-7.jpg",
    note: "First-person horror inside the Baker house — genuinely tense from the first hallway.",
  },
  {
    id: "life-is-strange",
    title: "Life is Strange",
    year: "2015",
    category: "Game",
    status: "Played",
    genre: "Episodic Adventure",
    platform: "PC",
    poster: "/images/games/life-is-strange.jpg",
    note: "Time-rewind mechanics, indie soundtrack, and an atmospheric Arcadia Bay mystery.",
  },

  // Movies
  {
    id: "lotr-trilogy",
    title: "The Lord of the Rings Trilogy",
    year: "2001–2003",
    category: "Movie",
    status: "Completed",
    genre: "Epic Fantasy",
    platform: "3 Films",
    poster: "/images/movies/lotr-1.jpg",
    note: "Timeless world-building from the Shire to Mount Doom — peak epic cinema.",
  },
  {
    id: "john-wick-series",
    title: "John Wick (Chapters 1–4)",
    year: "2014–2023",
    category: "Movie",
    status: "Completed",
    genre: "Action Thriller",
    platform: "4 Films",
    poster: "/images/movies/john-wick-1.jpg",
    note: "Tight underworld lore and gun-fu choreography that reinvented modern action.",
  },
  {
    id: "harry-potter-series",
    title: "Harry Potter Series",
    year: "2001–2011",
    category: "Movie",
    status: "Completed",
    genre: "Fantasy Adventure",
    platform: "8 Films",
    poster: "/images/movies/hp-1.jpg",
    note: "Pure nostalgia from Hogwarts Express to the Battle of Hogwarts.",
  },
  {
    id: "avengers-series",
    title: "The Avengers Series",
    year: "2012–2019",
    category: "Movie",
    status: "Completed",
    genre: "Superhero Ensemble",
    platform: "4 Films",
    poster: "/images/movies/avengers.jpg",
    note: "From the Battle of New York to Infinity War and Endgame — unbeatable theatrical payoffs.",
  },
  {
    id: "iron-man-trilogy",
    title: "Iron Man Trilogy",
    year: "2008–2013",
    category: "Movie",
    status: "Completed",
    genre: "Superhero Sci-Fi",
    platform: "3 Films",
    poster: "/images/movies/iron-man-1.jpg",
    note: "The arc that kicked off the MCU — unbeatable tinkerer-in-a-cave energy.",
  },
  {
    id: "captain-america-trilogy",
    title: "Captain America Trilogy",
    year: "2011–2016",
    category: "Movie",
    status: "Completed",
    genre: "Spy & Superhero Action",
    platform: "3 Films",
    poster: "/images/movies/cap-2.jpg",
    note: "From The First Avenger to The Winter Soldier's peak political-thriller pacing.",
  },
  {
    id: "shang-chi",
    title: "Shang-Chi and the Legend of the Ten Rings",
    year: "2021",
    category: "Movie",
    status: "Completed",
    genre: "Superhero Action",
    platform: "Movie",
    poster: "/images/movies/shang-chi.jpg",
    note: "Incredible martial arts choreography — especially the bus fight and scaffolding.",
  },
  {
    id: "free-guy",
    title: "Free Guy",
    year: "2021",
    category: "Movie",
    status: "Completed",
    genre: "Sci-Fi Comedy",
    platform: "Movie",
    poster: "/images/movies/free-guy.jpg",
    note: "Fun, upbeat NPC-becomes-self-aware ride with great video game easter eggs.",
  },

  // TV Shows
  {
    id: "stranger-things",
    title: "Stranger Things",
    year: "2016",
    category: "TV Show",
    status: "Completed",
    genre: "Sci-Fi Horror",
    platform: "Netflix",
    poster: "/images/shows/stranger-things.jpg",
    note: "80s synth nostalgia, Upside Down tension, and an ensemble cast you root for.",
  },
  {
    id: "loki",
    title: "Loki",
    year: "2021",
    category: "TV Show",
    status: "Completed",
    genre: "Sci-Fi Superhero",
    platform: "Disney+",
    poster: "/images/shows/loki.jpg",
    note: "TVA aesthetics, Mobius & Loki's dynamic, and one of the best finales in the MCU.",
  },
  {
    id: "hawkeye",
    title: "Hawkeye",
    year: "2021",
    category: "TV Show",
    status: "Completed",
    genre: "Action-Adventure",
    platform: "Disney+",
    poster: "/images/shows/hawkeye.jpg",
    note: "Cozy Christmas-in-NYC vibe with Clint and Kate Bishop's banter.",
  },
  {
    id: "bridgerton",
    title: "Bridgerton",
    year: "2020",
    category: "TV Show",
    status: "Completed",
    genre: "Period Drama",
    platform: "Netflix",
    poster: "/images/shows/bridgerton.jpg",
    note: "Lavish Regency drama, orchestral pop covers, and sharp wit.",
  },
  {
    id: "business-proposal",
    title: "Business Proposal",
    year: "2022",
    category: "TV Show",
    status: "Completed",
    genre: "Romantic Comedy",
    platform: "Netflix",
    poster: "/images/shows/business-proposal.jpg",
    note: "Fast-paced, hilarious rom-com comfort watch with zero dragged-out filler.",
  },
  {
    id: "twinkling-watermelon",
    title: "Twinkling Watermelon",
    year: "2023",
    category: "TV Show",
    status: "Completed",
    genre: "Fantasy Youth Drama",
    platform: "K-Drama",
    poster: "/images/shows/twinkling-watermelon.jpg",
    note: "Heartwarming time-slip story, band music, and genuinely emotional family moments.",
  },
];

const CATEGORY_TABS: Array<{ label: string; value: "All" | MediaCategory }> = [
  { label: "All", value: "All" },
  { label: "Games", value: "Game" },
  { label: "Movies", value: "Movie" },
  { label: "TV Shows", value: "TV Show" },
];

export default function GameShelf({ hideTitle = false }: { hideTitle?: boolean }) {
  const [category, setCategory] = useState<"All" | MediaCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<ShelfEntry | null>(null);

  const filteredEntries = useMemo(() => {
    if (category !== "All") {
      return ENTRIES.filter((item) => item.category === category);
    }

    // Mix 2 Games + 2 Movies + 2 TV Shows at the top of "All"
    const games = ENTRIES.filter((item) => item.category === "Game");
    const movies = ENTRIES.filter((item) => item.category === "Movie");
    const shows = ENTRIES.filter((item) => item.category === "TV Show");

    const topMix = [
      ...games.slice(0, 2),
      ...movies.slice(0, 2),
      ...shows.slice(0, 2),
    ];
    const topIds = new Set(topMix.map((item) => item.id));
    const rest = ENTRIES.filter((item) => !topIds.has(item.id));
    return [...topMix, ...rest];
  }, [category]);

  const hasMore = filteredEntries.length > INITIAL_VISIBLE;
  const visibleEntries = showAll
    ? filteredEntries
    : filteredEntries.slice(0, INITIAL_VISIBLE);

  const handleCategoryChange = (next: "All" | MediaCategory) => {
    setCategory(next);
    setShowAll(false);
  };

  useEffect(() => {
    if (!selected) {
      document.body.classList.remove("game-modal-open");
      return;
    }
    document.body.classList.add("game-modal-open");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("game-modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <div className="about-section game-shelf-section">
      <div className="game-shelf-header">
        <div>
          {!hideTitle && <h3 className="game-shelf-title">While Touching Grass</h3>}
          <p className="game-shelf-subtitle">
            In the meantime — games, movies, and shows outside the terminal. Click any poster for my quick take.
          </p>
        </div>

        <div className="game-shelf-filters" role="tablist" aria-label="Filter media by category">
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab.value === "All"
                ? ENTRIES.length
                : ENTRIES.filter((item) => item.category === tab.value).length;
            const active = category === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                className={`game-filter-btn${active ? " is-active" : ""}`}
                onClick={() => handleCategoryChange(tab.value)}
              >
                {tab.label} <span className="game-filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="game-shelf-empty">
          No <strong>{category}s</strong> added yet — coming soon.
        </div>
      ) : (
        <>
          <div className="game-poster-grid">
            {visibleEntries.map((item) => (
              <button
                key={item.id}
                type="button"
                className="game-poster-card"
                onClick={() => setSelected(item)}
                aria-label={`View details for ${item.title} (${item.year})`}
              >
                <div className="game-poster-media">
                  <img
                    src={item.poster}
                    alt={`${item.title} poster`}
                    className="game-poster-img"
                    loading="lazy"
                  />
                  <span
                    className={`game-status-badge status-${item.status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {item.status}
                  </span>
                  <div className="game-poster-hover-overlay">
                    <span>Quick take →</span>
                  </div>
                </div>

                <div className="game-poster-meta">
                  <div className="game-poster-name">{item.title}</div>
                  <div className="game-poster-sub">
                    <span>{item.category}</span>
                    <span>•</span>
                    <span>{item.year}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {hasMore && (
            <div className="game-shelf-toggle-wrap">
              <button
                type="button"
                className="game-shelf-toggle-btn"
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll
                  ? "Show top 6"
                  : `View full catalog (${filteredEntries.length})`}
              </button>
            </div>
          )}
        </>
      )}

      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="game-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-modal-title"
            onClick={() => setSelected(null)}
          >
            <div
              className="game-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="game-modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close details"
              >
                ✕
              </button>

              <div className="game-modal-layout">
                <div className="game-modal-poster-wrap">
                  <img
                    src={selected.poster}
                    alt={`${selected.title} poster`}
                    className="game-modal-poster"
                  />
                </div>

                <div className="game-modal-body">
                  <div className="game-modal-badges">
                    <span
                      className={`game-status-badge inline status-${selected.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {selected.status}
                    </span>
                    <span className="game-meta-pill">{selected.category}</span>
                    <span className="game-meta-pill">{selected.platform}</span>
                    <span className="game-meta-pill">{selected.year}</span>
                  </div>

                  <h4 id="game-modal-title" className="game-modal-title">
                    {selected.title}
                  </h4>
                  <p className="game-modal-genre">{selected.genre}</p>

                  <div className="game-modal-note-box">
                    <span className="game-modal-note-label">My take</span>
                    <p className="game-modal-note">{selected.note}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

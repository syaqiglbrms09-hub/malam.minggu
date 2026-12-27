import { useEffect, useRef, useState } from "react";
import FirstTopupCard from "../components/common/FirstTopupCard";
import { gamesList } from "../data/games";

const popularOrder = ["Mobile Legends", "Free Fire", "PUBG Mobile"];

const categories = [
  "Semua",
  "Specialist MLBB",
  "Specialist FF",
  "Specialist PUBG",
  "Specialist Valorant",
  "Specialist Genshin",
  "Specialist HOK",
  "Specialist Roblox",
];

const categoryMap = {
  Semua: "",
  "Specialist MLBB": "Mobile Legends",
  "Specialist FF": "Free Fire",
  "Specialist PUBG": "PUBG Mobile",
  "Specialist Valorant": "Valorant",
  "Specialist Genshin": "Genshin Impact",
  "Specialist HOK": "Honor of Kings",
  "Specialist Roblox": "Roblox",
};

const banners = [
  { id: 1, title: "AREA IKLAN 1" },
  { id: 2, title: "AREA IKLAN 2" },
  { id: 3, title: "AREA IKLAN 3" },
];

function BannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  useEffect(() => {
    if (isPaused || banners.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (Math.abs(difference) > 50) {
      difference > 0 ? nextSlide() : prevSlide();
    }
  };

  return (
    <section className="pt-6 sm:pt-8">
      <div
        className="relative mx-auto w-full max-w-[1400px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative aspect-[2.1/1] w-full overflow-hidden rounded-2xl border border-[#26364f] bg-[#111c30] shadow-xl sm:aspect-[2.5/1] sm:rounded-3xl">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 flex items-center justify-center bg-[#111c30] transition-all duration-700 ease-in-out ${
                index === activeIndex
                  ? "translate-x-0 opacity-100"
                  : index < activeIndex
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
              }`}
            >
              <div className="flex h-full w-full items-center justify-center bg-[#111c30]">
                <span className="text-sm font-bold tracking-widest text-slate-600 sm:text-xl">
                  {banner.title}
                </span>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Banner sebelumnya"
            className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#111c30]/80 text-white shadow-lg transition hover:bg-sky-500 sm:left-5 sm:h-12 sm:w-12"
          >
            <span className="text-2xl">‹</span>
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Banner berikutnya"
            className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#111c30]/80 text-white shadow-lg transition hover:bg-sky-500 sm:right-5 sm:h-12 sm:w-12"
          >
            <span className="text-2xl">›</span>
          </button>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-5">
            {banners.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                aria-label={`Pilih banner ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-sky-400"
                    : "w-2 bg-white/40 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PopularCard({ game, openGame }) {
  return (
    <button
      onClick={() => openGame(game.name)}
      className="group mx-auto w-full max-w-[350px] overflow-hidden rounded-2xl bg-[#111c30] text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-[100px] w-full overflow-hidden bg-[#18243a]">
        <img
          src={game.img}
          alt={game.name}
          className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>

      <div className="relative flex min-h-[60px] items-center bg-[#147de0] px-4 py-3 transition-colors duration-300 group-hover:bg-[#2196f3]">
        <h3 className="truncate text-[15px] font-bold text-white sm:text-[17px]">
          {game.name}
        </h3>

        <span className="ml-auto shrink-0 text-sm font-bold text-white/70 transition-transform group-hover:translate-x-1">
          {game.players}
        </span>
      </div>
    </button>
  );
}


function GameCard({ game, openGame }) {
  return (
    <button
      onClick={() => openGame(game.name)}
      className="group relative w-[190px] overflow-hidden rounded-2xl bg-[#111c30] border border-transparent text-left shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:border-sky-400/60"
    >
      <div className="relative aspect-[2.5/4] w-full overflow-hidden bg-[#18243a]">
        {/* GAME IMAGE */}
        <img
          src={game.img}
          alt={game.name}
          className="h-full w-full object-cover transition-transform duration-500"
        />

        {/* DARK GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* GAME INFORMATION */}
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="truncate text-[14px] font-extrabold text-white sm:text-[16px]">
            {game.name}
          </h3>

          <p className="mt-1 truncate text-[11px] font-medium text-slate-300 sm:text-[12px]">
            {game.pub}
          </p>
        </div>
      </div>
    </button>
  );
}


export default function DashboardPage({
  search,
  setSearch,
  openGame,
  firstDiamond,
  firstPass,
  addedId,
  addToCart,
}) {
  const filteredGames = gamesList.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())
  );

  const popularGames = popularOrder
    .map((name) => gamesList.find((game) => game.name === name))
    .filter(Boolean);

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <BannerCarousel />

      <section className="mx-auto mt-10 w-full max-w-[1100px] px-4 sm:mt-14 sm:px-0">
        <div className="mb-5 text-center sm:text-left">
          <h2 className="text-[20px] font-extrabold sm:text-[25px]">
            🔥 Populer Sekarang!
          </h2>

          <p className="text-[13px] text-slate-400 sm:text-[14px]">
            Berikut adalah beberapa game yang paling populer saat ini.
          </p>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {popularGames.map((game) => (
            <PopularCard
              key={game.name}
              game={game}
              openGame={openGame}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-6 w-full max-w-[1100px] px-5 sm:mt-8 sm:px-0">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="mt-0.5 flex flex-wrap gap-2">
            {categories.map((category) => {
              const target = categoryMap[category];
              const isActive = search === target;

              return (
                <button
                  key={category}
                  onClick={() => setSearch(target)}
                  className={`rounded-full border px-3.5 py-2 text-[12px] font-bold transition active:scale-95 ${
                    isActive
                      ? "border-sky-400 bg-[#111c30] text-white"
                      : "border-[#26364f] bg-[#111c30] text-slate-300 hover:border-sky-400/60 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-3 lg:gap-y-6">
          {filteredGames.map((game) => (
            <GameCard
              key={game.name}
              game={game}
              openGame={openGame}
            />
          ))}
        </div>

        {filteredGames.length === 0 && (
          <p className="rounded-xl border border-[#26364f] bg-[#111c30] p-6 text-center text-sm text-slate-400">
            Game tidak ditemukan. Coba kata lain.
          </p>
        )}
      </section>

      <section className="mt-12 sm:mt-16">
        <h2 className="text-[20px] font-extrabold sm:text-[25px]">
          First Top Up — Diamond / UC / VP
        </h2>

        <p className="mt-1 text-[12px] text-slate-400">
          Penawaran khusus untuk pembelian pertama.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {firstDiamond.slice(0, 8).map((product) => (
            <FirstTopupCard
              key={product.id}
              product={product}
              addedId={addedId}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <section className="mt-12 sm:mt-16">
        <h2 className="text-[20px] font-extrabold sm:text-[25px]">
          First Top Up — Pass & Membership
        </h2>

        <p className="mt-1 text-[12px] text-slate-400">
          WDP, Starlight, Booyah Pass, Welkin, dan lainnya.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {firstPass.slice(0, 8).map((product) => (
            <FirstTopupCard
              key={product.id}
              product={product}
              addedId={addedId}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

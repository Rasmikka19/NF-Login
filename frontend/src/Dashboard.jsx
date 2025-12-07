import { useState } from "react";

function Dashboard() {

  // MOCK MOVIE DATA 
  const movies = [
    {
      id: 1,
      title: "Stranger Things",
      genre: "Thriller",
      image: "/posters/stranger.jpg",
      progress: 70
    },
    {
      id: 2,
      title: "The Witcher",
      genre: "Action",
      image: "/posters/witcher.jpg",
      progress: 20
    },
    {
      id: 3,
      title: "Money Heist",
      genre: "Action",
      image: "/posters/money.jpg",
      progress: 40
    },
    {
      id: 4,
      title: "Wednesday",
      genre: "Mystery",
      image: "/posters/wednesday.jpg",
      progress: 85
    }
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white">

      {/* HEADER */}
      <div className="flex items-center justify-between px-8">
        <img src="/netflix-logo.png" alt="Netflix" className="w-24" />
        <span className="text-gray-300">Welcome back 👋</span>
      </div>

      {/* HERO SECTION */}
      <div
        className="h-[60vh] bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(to top, #141414, rgba(20,20,20,0.3)), url('/posters/hero.jpg')"
        }}
      >
        <div className="px-8 pb-16 max-w-xl">
          <h1 className="text-4xl font-bold mb-4">
            Stranger Things
          </h1>

          <div className="text-sm text-gray-300 mb-2">
            ⭐ 8.7 • 2024 • Thriller
          </div>

          <p className="text-gray-300 text-sm mb-6">
            A group of kids uncover supernatural mysteries in their town.
          </p>

          <div className="flex gap-4">
            <button className="bg-gray-500 bg-opacity-40 text-white px-6 py-2 rounded font-semibold">
              ▶ Play
            </button>

            <button className="bg-gray-500 bg-opacity-40 px-6 py-2 rounded">
              + My List
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-8 -mt-10 space-y-10">

        {/* CONTINUE WATCHING */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Continue Watching</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-2 gap-6 overflow-x-auto">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="min-w-[180px] hover:scale-105 transition"
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="rounded-md"
                />

                {/* PROGRESS BAR */}
                <div className="h-1 bg-gray-700 mt-1">
                  <div
                    className="h-full bg-red-600"
                    style={{ width: `${movie.progress}%` }}
                  ></div>
                </div>

                <p className="mt-2 text-sm">{movie.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RECOMMENDED */}
        <section>
          <h2 className="text-xl font-semibold mb-4">
            Recommended for You
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-2 gap-6 overflow-x-auto">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="min-w-[180px] relative group cursor-pointer"
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="rounded-md"
                />

                {/* HOVER INFO */}
                <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-4">
                  <p className="text-sm font-semibold">{movie.title}</p>
                  <p className="text-xs text-gray-300">{movie.genre}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRENDING */}
        <section>
          <h2 className="text-xl font-semibold mb-4">
            Trending Now 🔥
          </h2> 

          <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-2 gap-6 overflow-x-auto pb-10">
            {movies.map((movie) => (
              <div key={movie.id} className="min-w-[180px]">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="rounded-md hover:scale-105 transition"
                />
              </div>
            ))}
          </div>
        </section>

      </div>
      {/* footer*/}
      <div className="lg:py-16 bg-[#161616] text-[#BABABA] lg:text-md">
        <footer className="relative z-20 w-full text-sm px-10 md:px-10">
          <p className="mb-4 lg:text-lg">Questions? Call 000-800-919-1694 (Toll-Free)</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 mb-4">
            <a className="underline cursor-pointer">FAQ</a>
            <a className="underline cursor-pointer">Help Centre</a>
            <a className="underline cursor-pointer">Terms of Use</a>
            <a className="underline cursor-pointer">Privacy</a>
            <a className="underline cursor-pointer">Cookie Preferences</a>
            <a className="underline cursor-pointer">Corporate Information</a>
          </div>

          <div className="inline-block relative mb-10 mt-4">
            <select className="appearance-none bg-black text-white border border-gray-500 px-10 py-2 rounded text-sm cursor-pointer">
              <option value="english">English</option>
              <option value="tamil">தமிழ்</option>
              <option value="hindi">हिन्दी</option>
            </select>

            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M10.77 5.33 10.5 6 9.34 8.94l-.57 1.44L7.33 14h1.78l.73-1.97h3.58l.74 1.97H16l-3.43-8.67zm-.15 4.6-.24.63h2.51l-1.26-3.35zm-1.1-5.09.1-.19h-3.2V2h-1.5v2.65H.55V6h3.77A11 11 0 0 1 0 10.43c.33.28.81.8 1.05 1.16 1.5-.91 2.85-2.36 3.88-4.02v5.1h1.49V7.52q.6.95 1.33 1.8l.57-1.43a12 12 0 0 1-1.34-1.9h2.09z"
                clipRule="evenodd"
              ></path>
            </svg>

            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white text-sm">
              ▼
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Dashboard;

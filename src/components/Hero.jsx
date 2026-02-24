export default function Hero() {
  return (
    <section className="relative min-h-[35vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-black text-white pt-[4rem] md:pt-20">

      {/* Floating Glow Effects */}
      <div className="absolute w-60 sm:w-80 md:w-96 h-60 sm:h-80 md:h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse top-10 -left-20"></div>
      <div className="absolute w-60 sm:w-80 md:w-96 h-60 sm:h-80 md:h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse bottom-10 -right-20"></div>

      {/* React Logos Background (Hidden on very small screens) */}
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
        alt="react background"
        className="hidden sm:block absolute w-40 sm:w-60 md:w-72 opacity-10 animate-spin-slow top-10 left-10"
      />

      <img
        src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
        alt="react background"
        className="hidden sm:block absolute w-52 sm:w-72 md:w-96 opacity-10 animate-spin-slow bottom-10 right-10"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6">

        {/* Name */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.6)]">
          Ajay Nikam
        </h1>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-2xl text-gray-400">
          React JS Developer | 2+ Years Experience
        </p>

        {/* Description */}
        <p className="mt-4 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-gray-500 leading-relaxed">
          Building scalable, high-performance web applications using React, 
          Next.js, Node.js & Tailwind CSS.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <a
            href="#projects"
            className="px-6 sm:px-8 py-3 bg-cyan-500 hover:bg-cyan-400 transition rounded-full font-semibold shadow-lg shadow-cyan-500/40 text-sm sm:text-base"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 sm:px-8 py-3 border border-purple-500 hover:bg-purple-500/20 transition rounded-full font-semibold text-sm sm:text-base"
          >
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
}
export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 relative py-16 sm:py-20 md:py-28 bg-gradient-to-b from-black via-gray-950 to-black text-white overflow-hidden"
    >
      {/* Background Glow Effects */}
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-cyan-400 uppercase tracking-widest text-xs sm:text-sm mb-4">
            About Me
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Crafting Scalable <br />
            <span className="text-cyan-400">
              Frontend Experiences
            </span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
            I am a React JS Developer with 2+ years of professional experience
            building scalable, high-performance and responsive web applications.
            I specialize in clean architecture, reusable component design,
            state management and seamless REST API integrations.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          {/* Experience */}
          <div className="group bg-white/5 backdrop-blur-lg border border-white/10 p-5 sm:p-6 rounded-2xl hover:border-cyan-400 transition duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
            <h3 className="text-lg sm:text-xl font-semibold text-cyan-400">
              React JS Developer
            </h3>
            <p className="text-gray-400 mt-1 text-sm">
              2024 – Present
            </p>
            <p className="text-gray-500 mt-2 text-sm">
              Microdynamic Software Pvt. Ltd., Pune
            </p>
          </div>

          {/* BE */}
          <div className="group bg-white/5 backdrop-blur-lg border border-white/10 p-5 sm:p-6 rounded-2xl hover:border-purple-400 transition duration-300 hover:shadow-lg hover:shadow-purple-500/10">
            <h3 className="text-lg sm:text-xl font-semibold text-purple-400">
              BE Computer Engineering
            </h3>
            <p className="text-gray-400 mt-1 text-sm">
              Completed – 2024
            </p>
          </div>

          {/* Diploma */}
          <div className="group bg-white/5 backdrop-blur-lg border border-white/10 p-5 sm:p-6 rounded-2xl hover:border-cyan-400 transition duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
            <h3 className="text-lg sm:text-xl font-semibold text-cyan-400">
              Diploma in Computer Engineering
            </h3>
            <p className="text-gray-400 mt-1 text-sm">
              Completed – 2020
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
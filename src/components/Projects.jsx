export default function Projects() {
  const projects = [
    {
  title: "Ranneeti – Election Management Software",
  desc: "A comprehensive election campaign management system with dashboards, analytics, voter data tracking and reporting tools.",
  tech: [
    "React.js",
    "Redux Toolkit",
    "Context API",
    "JavaScript (ES6+)",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Axios",
    "Tailwind CSS",
    "Responsive UI",
    "Git"
  ],
  link: "https://rannitiapp.com/",
  accent: "cyan",
},

{
  title: "Big Bucket – E-Commerce Platform",
  desc: "A scalable e-commerce web application featuring product listings, cart management, admin dashboard and REST API integration.",
  tech: [
    "React.js",
    "Redux",
    "JavaScript (ES6+)",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Stripe Payment Integration",
    "Material UI",
    "Bootstrap",
    "Axios"
  ],
  link: "https://bigbucket.in/",
  accent: "purple",
},

{
  title: "Grampanchayat – Government Application",
  desc: "Administrative management system for handling government forms, draft saving, reporting and structured workflows.",
  tech: [
    "React.js",
    "Context API",
    "JavaScript (ES6+)",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Tailwind CSS",
  
    "Git"
  ],
  link: "https://grampanchyat.microdynamicsoftware.uk/",
  accent: "cyan",
},
  ];

  return (
  <section
    id="projects"
    className="scroll-mt-24 py-16 sm:py-20 md:py-28 bg-black text-white"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6">

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cyan-400 mb-12 sm:mb-16 md:mb-20">
        Selected Projects
      </h2>

      <div className="space-y-8 sm:space-y-10 md:space-y-12">

        {projects.map((project, index) => (
          <div
            key={index}
            className="relative p-5 sm:p-6 md:p-8 lg:p-10 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md hover:border-cyan-400/60 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/10 group"
          >
            {/* Accent Line */}
            <div
              className={`absolute left-0 top-0 h-full w-[3px] ${
                project.accent === "cyan"
                  ? "bg-cyan-400"
                  : "bg-purple-500"
              } rounded-l-2xl`}
            />

            {/* Title */}
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 group-hover:text-cyan-400 transition">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-400 mb-6 leading-relaxed">
              {project.desc}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-[11px] sm:text-xs md:text-sm border border-white/20 rounded-full text-gray-300 hover:border-cyan-400 transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Button */}
            <div className="flex">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center px-6 py-2 rounded-full bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
              >
                View Project →
              </a>
            </div>

          </div>
        ))}

      </div>
    </div>
  </section>
);
}
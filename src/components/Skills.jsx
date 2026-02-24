import {
  FaReact,
  FaNodeJs,
  FaGitAlt
} from "react-icons/fa";

import {
  SiJavascript,
  SiRedux,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs
} from "react-icons/si";

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 relative py-16 sm:py-20 md:py-28 bg-gradient-to-b from-black via-gray-950 to-black text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-400 mb-12 sm:mb-16">
          My Tech Stack
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-8 md:gap-10">

          {[
            { icon: <FaReact />, name: "React.js" },
            { icon: <SiNextdotjs />, name: "Next.js" },
            { icon: <SiJavascript />, name: "JavaScript" },
            { icon: <SiRedux />, name: "Redux" },
            { icon: <FaNodeJs />, name: "Node.js" },
            { icon: <SiMongodb />, name: "MongoDB" },
            { icon: <SiTailwindcss />, name: "Tailwind CSS" },
            { icon: <FaGitAlt />, name: "Git" },
          ].map((skill, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl text-cyan-400 mb-3 sm:mb-4 flex justify-center group-hover:scale-110 transition">
                {skill.icon}
              </div>

              <p className="text-gray-300 text-sm sm:text-base font-medium">
                {skill.name}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
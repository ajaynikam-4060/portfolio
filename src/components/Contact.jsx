import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section
  id="contact"
  className="scroll-mt-24 py-16 sm:py-20 md:py-28 bg-gradient-to-b from-black via-gray-950 to-black text-white"
>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-400 mb-6">
          Let’s Connect
        </h2>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto leading-relaxed">
          I'm currently open to React JS opportunities and exciting frontend projects.
          Let’s build something impactful together.
        </p>

        {/* Contact Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 mb-12 sm:mb-16">

  {/* Email Card */}
  <a
    href="mailto:ajaynikam204060@gmail.com"
    className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover:border-cyan-400 transition duration-300 hover:shadow-lg hover:shadow-cyan-500/10 block text-center"
  >
    <FaEnvelope className="text-cyan-400 text-2xl sm:text-3xl mb-4 mx-auto" />
    <p className="text-gray-300 text-sm">Email</p>
    <p className="text-white font-semibold mt-2 text-sm sm:text-base break-all">
      ajaynikam204060@gmail.com
    </p>
  </a>

  {/* Phone Card */}
  <a
    href="tel:+917709204060"
    className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl hover:border-cyan-400 transition duration-300 hover:shadow-lg hover:shadow-cyan-500/10 block text-center"
  >
    <FaPhoneAlt className="text-cyan-400 text-2xl sm:text-3xl mb-4 mx-auto" />
    <p className="text-gray-300 text-sm">Phone</p>
    <p className="text-white font-semibold mt-2 text-sm sm:text-base">
      +91 7709204060
    </p>
  </a>

</div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 sm:gap-10 mb-12 sm:mb-16 text-xl sm:text-2xl">
          <a
            href="https://www.linkedin.com/in/ajay-nikam-600538246"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/ajaynikam-4060"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300"
          >
            <FaGithub />
          </a>
        </div>

        {/* CTA Button */}
        <a
          href="mailto:ajaynikam204060@gmail.com"
          className="inline-block px-6 sm:px-8 py-3 bg-cyan-500 text-black font-semibold rounded-full hover:bg-cyan-400 transition duration-300 text-sm sm:text-base"
        >
          Send Me a Message
        </a>

      </div>
    </section>
  );
}
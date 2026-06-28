import { motion } from "framer-motion";
import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";

import resume from "../assets/Swarali_Varghade_Resume.pdf";
import profile from "../assets/profile.jpeg";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-7xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12"
      >

        {/* Left Content */}
        <div className="text-center md:text-left max-w-2xl">

          <h1 className="text-5xl md:text-7xl font-bold">
            Swarali Varghade
          </h1>

          <h2 className="text-xl md:text-2xl mt-5 text-cyan-400">
            Java Developer • Web Developer
          </h2>

          <p className="mt-6 text-slate-300 leading-8 text-lg">
            Passionate about designing and developing scalable web applications,
            solving real-world challenges through technology, and
            continuously enhancing my skills to build innovative,
            efficient, and user-centric digital solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">

            <a
              href={resume}
              download="Swarali_Varghade_Resume.pdf"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg transition"
            >
              <FaDownload />
              Download CV
            </a>

            <a
              href="#contact"
              className="border border-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-500 hover:text-white transition"
            >
              Contact Me
            </a>

          </div>

          <div className="flex gap-6 mt-8 justify-center md:justify-start">

            <a
              href="https://github.com/SwaraliVarghade"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 hover:scale-125 transition-all duration-300"
            >
              <FaGithub size={32} />
            </a>

            <a
              href="https://www.linkedin.com/in/swarali-varghade/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 hover:scale-125 transition-all duration-300"
            >
              <FaLinkedin size={32} />
            </a>

          </div>

        </div>

        {/* Right Photo */}
        <div className="relative">

          <div className="absolute inset-0 bg-cyan-500 rounded-full blur-3xl opacity-30"></div>

          <img
            src={profile}
            alt="Swarali Varghade"
            className="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
          />

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;
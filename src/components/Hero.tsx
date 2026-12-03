
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Download } from "lucide-react";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const imageAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: -40 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.8 },
      };

  const contentAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 40 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.8, delay: 0.2 },
      };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black text-white px-5 py-24 sm:py-28"
    >
      {/* Background Decorative Effects */}
      <div
        className="absolute top-20 left-10 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="absolute bottom-10 right-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 max-w-6xl w-full">

        {/* Profile Image */}
        <motion.div
          {...imageAnimation}
          className="shrink-0"
        >
          <div className="relative p-1 rounded-3xl bg-gradient-to-br from-purple-500 via-blue-500 to-purple-700 shadow-2xl shadow-purple-500/20">
            <img
              src="/Profile.png"
              alt="Chintha Bhavitha - Full Stack Developer"
              fetchPriority="high"
              className="w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-[20px] object-cover object-[center_25%]"
            />
          </div>
        </motion.div>

        {/* Information Section */}
        <motion.div
          {...contentAnimation}
          className="flex flex-col items-center md:items-start text-center md:text-left max-w-2xl"
        >
          {/* Intro Label */}
          <p className="text-purple-400 font-semibold tracking-widest uppercase text-sm sm:text-base mb-3">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Chintha{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Bhavitha
            </span>
          </h1>

          {/* Professional Headline */}
          <h2 className="mt-4 text-lg sm:text-xl md:text-2xl font-medium text-gray-200">
            Full Stack Developer
          </h2>

          {/* Skills */}
          <p className="mt-3 text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
            Java | React.js | JavaScript | SQL
          </p>

          {/* Short Introduction */}
          <p className="mt-5 max-w-xl text-sm sm:text-base text-gray-300 leading-7">
            Final-year Computer Science and Engineering student passionate
            about building practical web applications, exploring backend
            development and solving real-world problems through technology.
          </p>

          {/* Resume Button */}
          <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="https://drive.google.com/file/d/1dHEWSv60bSm9s2OBIOBRmLPe0fA_-Khe/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40 hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <Download size={18} />
              View Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-8">
            <a
              href="https://github.com/Bhavitha2402"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
              className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-full"
            >
              <FaGithub size={30} />
            </a>

            <a
              href="https://www.linkedin.com/in/chinthabhavitha24/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
              className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-full"
            >
              <FaLinkedin size={30} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

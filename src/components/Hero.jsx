import { portfolio } from "../data/portfolio";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-violet-400 mb-2">Hello, I'm</p>

          <h1 className="text-5xl md:text-7xl font-black">
            Francis
          </h1>

          <h2 className="text-2xl text-gray-300 mt-4">
            {portfolio.role}
          </h2>

          <p className="mt-6 text-gray-400">{portfolio.about}</p>

          <div className="flex gap-4 mt-8">
            <a
              href="#projects"
              className="bg-violet-600 px-6 py-3 rounded-lg"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-white/20 px-6 py-3 rounded-lg"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="flex justify-center"
        >
          <img
            src="/profile.png"
            alt="Profile"
            className="w-80 rounded-full border-4 border-violet-500"
          />
        </motion.div>
      </div>
    </section>
  );
}
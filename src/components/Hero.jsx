import { motion } from "framer-motion";

/**
 * Tech icons positioned to visually form
 * an "M" shape (brand-aligned with Maango)
 */
const techIcons = [
  // Left vertical
  { name: "HTML", x: 20, y: 20, color: "text-orange-500" },
  { name: "CSS", x: 20, y: 80, color: "text-blue-500" },
  { name: "JavaScript", x: 20, y: 140, color: "text-yellow-400" },
  { name: "Bootstrap", x: 20, y: 200, color: "text-purple-500" },

  // Left diagonal
  { name: "React", x: 120, y: 90, color: "text-sky-400" },
  { name: "Redux", x: 170, y: 160, color: "text-violet-400" },

  // Center
  { name: "Context", x: 220, y: 230, color: "text-green-400" },

  // Right diagonal
  { name: "Vite", x: 270, y: 160, color: "text-fuchsia-400" },
  { name: "Tailwind", x: 320, y: 90, color: "text-cyan-400" },

  // Right vertical
  { name: "Git", x: 420, y: 20, color: "text-orange-400" },
  { name: "GitHub", x: 420, y: 80, color: "text-gray-300" },
  { name: "Python", x: 420, y: 140, color: "text-blue-400" },
  { name: "Java", x: 420, y: 200, color: "text-red-400" },

  // Base accents (fixed & centered)
  { name: "Django", x: 20, y: 260, color: "text-emerald-400" },
  { name: "Flask", x: 420, y: 260, color: "text-gray-200" }
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[70vh] md:min-h-[80vh] flex items-center overflow-hidden pt-16"
    >
      {/* Background dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* ================= TEXT CONTENT ================= */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Building{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Digital Experiences
            </span>
            <br />
            That Power Business Growth
          </h1>

          <p className="mt-6 max-w-xl text-gray-400">
            Maango Tech Labs designs and develops scalable web, mobile,
            and software solutions using modern, proven technologies.
          </p>

          {/* Hero Buttons */}
          <div className="mt-8 flex gap-4 flex-col sm:flex-row">
            <a
              href="#services"
              className="px-6 py-3 text-center rounded-full
                         bg-gradient-to-r from-blue-500 to-green-400
                         text-black font-semibold"
            >
              Our Services
            </a>

            <a
              href="#contact"
              className="px-6 py-3 text-center rounded-full
                         border border-white/20
                         text-white hover:border-white/40 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* ================= M-SHAPED TECH ICONS ================= */}
        <div className="relative hidden md:block h-[340px]">
          {techIcons.map((icon, index) => (
            <motion.span
              key={icon.name}
              className={`absolute px-4 py-2 text-sm font-semibold rounded-xl
                         bg-white/5 border border-white/10 backdrop-blur
                         ${icon.color}`}
              style={{
                left: `${icon.x}px`,
                top: `${icon.y}px`,
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3.8 + index * 0.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {icon.name}
            </motion.span>
          ))}
        </div>

      </div>
    </section>
  );
}

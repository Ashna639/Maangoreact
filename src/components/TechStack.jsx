const techStack = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Vite",
    "Bootstrap",
  ],
  backend: [
    "Node.js",
    "Python",
    "Django",
    "Flask",
  ],
  tools: [
    "Git",
    "GitHub",
    "REST APIs",
    "Docker",
    "Cloud Platforms",
  ],
};

export default function TechStack() {
  return (
    <section id="tech" className="relative py-24 bg-[#0b0f14]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Technology Stack
            </span>
          </h2>
          <p className="mt-4 text-gray-400">
            We use modern, reliable, and scalable technologies to build
            high-quality software solutions.
          </p>
        </div>

        {/* Tech Categories */}
        <div className="grid gap-10 md:grid-cols-3">

          {/* Frontend */}
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Frontend
            </h3>
            <ul className="space-y-3 text-center">
              {techStack.frontend.map((tech) => (
                <li
                  key={tech}
                  className="text-sm text-gray-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Backend */}
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Backend
            </h3>
            <ul className="space-y-3 text-center">
              {techStack.backend.map((tech) => (
                <li
                  key={tech}
                  className="text-sm text-gray-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Tools & Platforms
            </h3>
            <ul className="space-y-3 text-center">
              {techStack.tools.map((tech) => (
                <li
                  key={tech}
                  className="text-sm text-gray-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

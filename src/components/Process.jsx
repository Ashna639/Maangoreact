const steps = [
  {
    step: "01",
    title: "Discovery & Planning",
    desc: "We understand your business goals, requirements, and challenges to define a clear project roadmap.",
  },
  {
    step: "02",
    title: "UI / UX Design",
    desc: "We design intuitive, user-focused interfaces that align with your brand and enhance user experience.",
  },
  {
    step: "03",
    title: "Development",
    desc: "Our engineers build scalable, secure, and high-performance solutions using modern technologies.",
  },
  {
    step: "04",
    title: "Testing & Quality Assurance",
    desc: "We rigorously test functionality, performance, and security to ensure a reliable product.",
  },
  {
    step: "05",
    title: "Deployment & Support",
    desc: "We deploy the solution and provide ongoing support, maintenance, and future enhancements.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 bg-[#0b0f14]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            How We{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Work
            </span>
          </h2>
          <p className="mt-4 text-gray-400">
            Our proven development process ensures clarity, quality,
            and successful project delivery.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((item, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl
                         bg-white/5 border border-white/10 backdrop-blur
                         text-center
                         hover:border-blue-500/40
                         transition duration-300"
            >
              {/* Step Number */}
              <div className="text-4xl font-bold text-blue-500/30 mb-4">
                {item.step}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

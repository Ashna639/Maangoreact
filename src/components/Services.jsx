const services = [
  {
    title: "Web Development",
    desc: "High-performance, scalable websites and web applications using modern technologies.",
    icon: "🌐",
  },
  {
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps built for speed, usability, and growth.",
    icon: "📱",
  },
  {
    title: "Software Solutions",
    desc: "Custom software tailored to business workflows and enterprise requirements.",
    icon: "⚙️",
  },
  {
    title: "UI / UX Design",
    desc: "Clean, intuitive interfaces designed to improve user engagement and conversions.",
    icon: "🎨",
  },
  {
    title: "E-commerce Development",
    desc: "Secure, scalable online stores with seamless user experiences and payment flows.",
    icon: "🛒",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#0b0f14]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="mt-4 text-gray-400">
            We provide end-to-end digital solutions designed to help
            businesses scale with confidence.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:border-green-400/40 transition duration-300 text-center flex flex-col items-center"

            >
              {/* Icon */}
              <div className="text-4xl mb-6">{service.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 text-white">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                {service.desc}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl
                              opacity-0 group-hover:opacity-100
                              transition pointer-events-none
                              bg-gradient-to-br from-blue-500/10 to-green-400/10" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

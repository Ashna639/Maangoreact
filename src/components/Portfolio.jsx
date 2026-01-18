const customSolutions = [
  {
    title: "Custom Business Management Systems",
    desc: "Tailored software solutions designed to automate business processes, improve efficiency, and centralize operations.",
    tech: ["Web Technologies", "APIs", "Custom Dashboards"],
  },
  {
    title: "Admin Panels & Internal Tools",
    desc: "Secure and scalable admin panels for managing data, users, reports, and internal workflows.",
    tech: ["Frontend Frameworks", "Backend APIs"],
  },
  {
    title: "Web & Application Solutions",
    desc: "Responsive web applications and software solutions built to meet specific business requirements.",
    tech: ["HTML", "CSS", "JavaScript", "Backend Frameworks"],
  },
];

const products = [
  {
    title: "Poultry Farm Management Software",
    desc: "An in-house farming software product developed for poultry farms to manage daily operations, manage records, and improve farm productivity.",
    tech: ["HTML", "CSS", "Flask"],
    status: "In Development",
    type: "In-house Product",
  },
  {
    title: "SuperFans",
    desc: "An ongoing software product designed for streamers and content creators to connect with their subscribers through fan interactions, support features, and superchat-like engagement.",
    tech: ["Web Technologies", "Backend APIs"],
    status: "Ongoing Development",
    type: "In-house Product",
  },
];


export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 bg-[#0b0f14]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              Work & Products
            </span>
          </h2>
          <p className="mt-4 text-gray-400">
            We deliver custom software solutions for businesses and develop
            our own software products tailored to real-world needs.
          </p>
        </div>

        {/* ================= CUSTOM SOFTWARE SOLUTIONS ================= */}
        <div className="mb-24">
          <h3 className="text-2xl font-semibold text-white mb-10 text-center">
            Custom Software Solutions
          </h3>

          <div className="grid gap-8 md:grid-cols-3">
            {customSolutions.map((item, index) => (
              <div
                key={index}
                className="relative p-8 rounded-2xl
                           bg-white/5 border border-white/10 backdrop-blur
                           hover:border-blue-500/40
                           transition duration-300 text-center"
              >
                <h4 className="text-xl font-semibold text-white mb-4">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>

                <div className="flex flex-wrap justify-center gap-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full
                                 bg-white/10 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="absolute inset-0 rounded-2xl
                                opacity-0 hover:opacity-100
                                transition pointer-events-none
                                bg-gradient-to-br from-blue-500/10 to-green-400/10" />
              </div>
            ))}
          </div>
        </div>

        {/* ================= OUR SOFTWARE PRODUCTS ================= */}
        <div>
          <h3 className="text-2xl font-semibold text-white mb-10 text-center">
            Our Software Products
          </h3>

          <div className="grid gap-8 md:grid-cols-2">
            {products.map((product, index) => (
              <div
                key={index}
                className="relative p-8 rounded-2xl
                           bg-white/5 border border-white/10 backdrop-blur
                           hover:border-green-400/40
                           transition duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-semibold text-white">
                    {product.title}
                  </h4>
                  <span className="text-xs px-3 py-1 rounded-full
                                   bg-green-500/10 text-green-400">
                    {product.type}
                  </span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {product.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {product.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full
                                 bg-white/10 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-gray-500">
                  Status: <span className="text-gray-300">{product.status}</span>
                </p>

                <div className="absolute inset-0 rounded-2xl
                                opacity-0 hover:opacity-100
                                transition pointer-events-none
                                bg-gradient-to-br from-green-400/10 to-blue-500/10" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

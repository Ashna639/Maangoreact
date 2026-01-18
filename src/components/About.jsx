export default function About() {
  return (
    <section id="about" className="relative py-24 bg-[#0b0f14]">
      <div className="max-w-7xl mx-auto px-6 grid gap-16 md:grid-cols-2 items-center">

        {/* Left Content */}
        {/* <div className="text-center md:text-left"> */}
        <div className="text-center md:text-left max-w-xl mx-auto md:mx-0">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                About{" "}
                <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
                MaAngo Tech Labs
                </span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
                MaAngo Tech Labs is a software development company focused on building
                scalable, secure, and high-performance digital solutions. We partner
                with businesses to design, develop, and deliver technology that
                drives real results.
            </p>

            <p className="text-gray-400 leading-relaxed">
                Our team combines strong engineering practices with modern
                technologies to create products that are reliable, maintainable,
                and future-ready.
            </p>
        </div>


        {/* Right Content */}
        <div className="space-y-10 ">

          {/* Mission */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-2">
              Our Mission
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              To help businesses grow by delivering high-quality software
              solutions that are efficient, scalable, and aligned with their
              goals.
            </p>
          </div>

          {/* Vision */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-2">
              Our Vision
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              To become a trusted technology partner for organizations by
              consistently delivering innovative and reliable digital products.
            </p>
          </div>

        </div>
      </div>

      {/* Values */}
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <h3 className="text-2xl font-semibold text-center mb-12">
          Our Core{" "}
          <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
            Values
          </span>
        </h3>

        <div className="grid gap-8 md:grid-cols-4 text-center">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="font-semibold text-white mb-2">Quality</h4>
            <p className="text-sm text-gray-400">
              We maintain high standards in every line of code and every
              solution we deliver.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="font-semibold text-white mb-2">Transparency</h4>
            <p className="text-sm text-gray-400">
              We believe in open communication and honest collaboration.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="font-semibold text-white mb-2">Innovation</h4>
            <p className="text-sm text-gray-400">
              We continuously adapt and use modern technologies to stay ahead.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="font-semibold text-white mb-2">Reliability</h4>
            <p className="text-sm text-gray-400">
              We build solutions that businesses can depend on.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

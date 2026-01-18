export default function CTA() {
  return (
    <section id="contact" className="relative py-24 bg-[#0b0f14]">
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="relative overflow-hidden rounded-3xl
                     bg-gradient-to-r from-blue-500/10 to-green-400/10
                     border border-white/10 p-12 md:p-16 text-center"
        >
          {/* Glow background */}
          <div
            className="absolute inset-0 bg-gradient-to-br
                       from-blue-500/20 to-green-400/20
                       opacity-30 pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            {/* CTA Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Let’s Build the Right Software for Your Business
            </h2>

            <p className="mt-6 text-gray-300 leading-relaxed">
              Whether you need a custom software solution or want to use one of
              our products, Maango Tech Labs is ready to collaborate and deliver
              scalable, reliable software.
            </p>

            {/* Contact Actions */}
            <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center">

              {/* Call */}
              <a
                href="tel:+918089957114"
                className="px-8 py-4 rounded-full
                           bg-white/5 border border-white/10
                           hover:border-blue-500/40
                           transition text-white font-semibold"
              >
                📞 Call Us
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918089957114"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full
                           bg-green-500/20 border border-green-500/30
                           hover:bg-green-500/30
                           transition text-green-400 font-semibold"
              >
                💬 WhatsApp
              </a>

              {/* Email */}
              <a
                href="maangotechlabs@gmail.com"
                className="px-8 py-4 rounded-full
                           bg-blue-500/20 border border-blue-500/30
                           hover:bg-blue-500/30
                           transition text-blue-400 font-semibold"
              >
                ✉️ Email Us
              </a>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

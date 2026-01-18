import logo from "../assets/icons/MaAngoLogo.jpg"

export default function Footer() {
  return (
    <footer className="bg-[#0b0f14] border-t border-white/10 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-4 text-center md:text-left">

        {/* Brand */}
        <div>
          <a href="#home" className="inline-block">
            <img
              src={logo}
              alt="Maango Tech Labs Logo"
              className="h-12 w-auto mx-auto md:mx-0"
            />
          </a>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            We build scalable, modern web and software solutions
            that help businesses grow with confidence.
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-4">
            Company
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#process" className="hover:text-white">Process</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Services</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="#services" className="hover:text-white">Custom Software</a></li>
            <li><a href="#tech" className="hover:text-white">Technology Stack</a></li>
            <li><a href="#portfolio" className="hover:text-white">Portfolio</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Email: MaAngotechlabs@gmail.com</li>
            <li>Phone: +91 80899 57114</li>
            <li className="flex gap-4 justify-center md:justify-start pt-2">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MaAngo Tech Labs. All rights reserved.
      </div>
    </footer>
  );
}

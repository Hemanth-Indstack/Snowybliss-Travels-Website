export default function Footer() {
  return (
    <footer
      id="contact"   // ✅ REQUIRED FOR NAVBAR + CTA
      className="relative text-gray-200"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Snow-dark overlay */}
      <div className="absolute inset-0 bg-slate-900/80" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* Brand */}
        <div>
          <h3 className="text-white text-2xl font-semibold mb-4">
            Snow Resort
          </h3>
          <p className="text-sm leading-relaxed text-gray-300 max-w-sm">
            Escape to breathtaking snowy mountains, premium ski
            adventures, and cozy winter luxury designed for unforgettable
            experiences.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-medium mb-5">
            Explore
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#about" className="hover:text-white transition">
                About Resort
              </a>
            </li>
            <li>
              <a href="#events" className="hover:text-white transition">
                Winter Events
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white transition">
                Pricing
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-medium mb-5">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>📍 Alpine Snow Mountains</li>
            <li>📞 +1 234 567 890</li>
            <li>✉️ info@snowresort.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Snow Resort. All rights reserved.
      </div>
    </footer>
  );
}

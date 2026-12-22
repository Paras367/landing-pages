export default function Footer() {
  return (
    <footer className="bg-[#2C1A12] text-[#FBF6EE] pt-16 pb-8 border-t border-[#D4A853]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FBF6EE]/15">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#FBF6EE] text-[#2C1A12] flex items-center justify-center">
                <i className="fa-solid fa-mug-hot text-sm text-[#B85335]" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl tracking-[0.14em]">
                CHAIWALA
              </span>
            </div>
            <p className="font-editorial text-lg text-[#FBF6EE]/80 max-w-sm">
              Rooted in Indian tea-house heritage. Brewing honest, whole-spice
              chai from dawn till late evening.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4A853] font-semibold">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-[#FBF6EE]/80">
              <li>
                <a href="#home" className="hover:text-[#D4A853] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#our-chai" className="hover:text-[#D4A853] transition-colors">
                  Our Chai
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#D4A853] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#visit-us" className="hover:text-[#D4A853] transition-colors">
                  Locations &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D4A853] font-semibold">
              Tea House
            </p>
            <p className="text-sm text-[#FBF6EE]/80">
              14, Heritage Courtyard Lane, Kala Ghoda, Mumbai 400001
            </p>
            <p className="text-sm text-[#FBF6EE]/80">
              Daily: 6:30 AM &ndash; 11:00 PM
            </p>
            <p className="text-sm text-[#FBF6EE]/80">
              +91 98000 00000 &bull; hello@chaiwala-teahouse.example
            </p>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBF6EE]/60">
          <p>&copy; 2026 CHAIWALA Tea House. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#visit-us" className="hover:text-[#FBF6EE] transition-colors">
              Privacy Policy
            </a>
            <a href="#visit-us" className="hover:text-[#FBF6EE] transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

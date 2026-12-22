"use client";

import { MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="visit-us" className="py-20 sm:py-28 bg-[#FBF6EE] border-t border-[#2C1A12]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-semibold mb-3">
                Visit Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1A12] leading-tight">
                Pull Up A Chair.{" "}
                <span className="italic font-normal text-[#1F3A2C]">
                  The Kettle&rsquo;s On.
                </span>
              </h2>
              <p className="font-editorial text-xl text-[#4A3022] mt-4">
                Drop by our flagship tea house for a steaming kulhad, or reach
                out for private events and chai catering.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#2C1A12]/15 pt-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold">
                    Flagship Tea House (Placeholder)
                  </p>
                  <p className="text-sm text-[#2C1A12] mt-1">
                    14, Heritage Courtyard Lane, Kala Ghoda, Mumbai 400001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold">
                    Opening Hours
                  </p>
                  <p className="text-sm text-[#2C1A12] mt-1">
                    Monday &ndash; Sunday: 6:30 AM &ndash; 11:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold">
                    Phone (Placeholder)
                  </p>
                  <p className="text-sm text-[#2C1A12] mt-1">
                    +91 98000 00000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold">
                    Email
                  </p>
                  <p className="text-sm text-[#2C1A12] mt-1">
                    hello@chaiwala-teahouse.example
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="mailto:hello@chaiwala-teahouse.example"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] transition-colors"
              >
                <span>Get In Touch</span>
              </a>
              <div className="flex items-center gap-3">
                <a
                  href="#visit-us"
                  aria-label="Instagram"
                  className="w-10 h-10 border border-[#2C1A12]/20 flex items-center justify-center text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] transition-colors"
                >
                  <i className="fa-brands fa-instagram" aria-hidden="true" />
                </a>
                <a
                  href="#visit-us"
                  aria-label="Facebook"
                  className="w-10 h-10 border border-[#2C1A12]/20 flex items-center justify-center text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] transition-colors"
                >
                  <i className="fa-brands fa-facebook-f" aria-hidden="true" />
                </a>
                <a
                  href="#visit-us"
                  aria-label="X / Twitter"
                  className="w-10 h-10 border border-[#2C1A12]/20 flex items-center justify-center text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] transition-colors"
                >
                  <i className="fa-brands fa-x-twitter" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Map Integration Placeholder */}
          <div className="lg:col-span-7 min-h-[360px] bg-[#F2E8D8] border border-[#2C1A12]/15 relative overflow-hidden flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#2C1A12] text-[#D4A853] flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#2C1A12]">
              Interactive Map Integration
            </h3>
            <p className="text-sm text-[#4A3022] max-w-md mt-2">
              Google Maps embed placeholder for CHAIWALA Flagship Tea House,
              Kala Ghoda, Mumbai.
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#B85335] hover:text-[#2C1A12] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

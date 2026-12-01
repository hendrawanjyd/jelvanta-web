import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#FAF8F3] text-[#0B2528] border-t border-[#0B2528]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-block">
              <span className="font-logo text-2xl md:text-[26px] tracking-[0.26em] uppercase text-[#0B2528]">
                JELVANTA
              </span>
            </Link>

            <p className="font-jakarta text-sm text-[#2B2B28]/70 max-w-sm leading-relaxed">
              Kurator perjalanan dan ekspedisi wisata mewah Nusantara. Kami menghadirkan pengalaman eksklusif menuju keindahan alam dan budaya terbaik di Indonesia.
            </p>

            <div className="flex items-center gap-4 pt-1 text-[#2B2B28]/50">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Jelvanta"
                className="hover:text-[#0B2528] transition-colors duration-300"
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X Jelvanta"
                className="hover:text-[#0B2528] transition-colors duration-300"
              >
                <svg
                  className="w-[16px] h-[16px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
            <div className="space-y-4">
              <h4 className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#537C78]">
                Eksplorasi
              </h4>
              <ul className="space-y-3 font-jakarta text-sm text-[#2B2B28]/80">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#0B2528] transition-colors"
                  >
                    Beranda Utama
                  </Link>
                </li>
                <li>
                  <Link
                    href="/destinations"
                    className="hover:text-[#0B2528] transition-colors"
                  >
                    Koleksi Destinasi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/booking"
                    className="hover:text-[#0B2528] transition-colors"
                  >
                    Cek Status Tiket
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#537C78]">
                Perusahaan
              </h4>
              <ul className="space-y-3 font-jakarta text-sm text-[#2B2B28]/80">
                <li>
                  <Link
                    href="/tentang"
                    className="hover:text-[#0B2528] transition-colors"
                  >
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link
                    href="/kontak"
                    className="hover:text-[#0B2528] transition-colors"
                  >
                    Hubungi Concierge
                  </Link>
                </li>
                <li>
                  <Link
                    href="/akun"
                    className="hover:text-[#0B2528] transition-colors"
                  >
                    Akun Pelanggan
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#537C78]">
                Layanan
              </h4>
              <ul className="space-y-3 font-jakarta text-sm text-[#2B2B28]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#537C78] shrink-0 mt-0.5" />
                  <span>Bekasi & Jakarta, Indonesia</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#537C78] shrink-0" />
                  <span>+62 812 9000 8899</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#537C78] shrink-0" />
                  <span>concierge@jelvanta.id</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-2 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 font-jakarta text-xs text-[#2B2B28]/55">
        <p>© 2026 Jelvanta Indonesia. Seluruh hak dilindungi.</p>
        <p>Keindahan Nusantara dalam Kemewahan Perjalanan.</p>
      </div>

      <div
        aria-hidden="true"
        className="relative w-full h-56 sm:h-64 md:h-72 -mt-2 select-none pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full block"
        >
          <defs>
            <linearGradient id="lautTipis" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9DBDB8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#537C78" stopOpacity="0.38" />
            </linearGradient>
            <linearGradient id="lautKabut" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6D9793" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3B6B6A" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="lautTengah" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2F6063" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#163F44" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="lautDalam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#14393E" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#091E21" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="lautDasar" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0B2326" stopOpacity="1" />
              <stop offset="100%" stopColor="#051315" stopOpacity="1" />
            </linearGradient>
          </defs>

          <path
            d="M0,54 C210,8 460,104 750,36 C1030,-20 1245,84 1440,28 L1440,320 L0,320 Z"
            fill="url(#lautTipis)"
          />

          <path
            d="M0,104 C250,154 490,46 800,98 C1085,146 1265,54 1440,86 L1440,320 L0,320 Z"
            fill="url(#lautKabut)"
          />
          <path
            d="M0,104 C250,154 490,46 800,98 C1085,146 1265,54 1440,86"
            fill="none"
            stroke="#FAF8F3"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M0,158 C240,104 510,206 810,142 C1075,86 1270,182 1440,136 L1440,320 L0,320 Z"
            fill="url(#lautTengah)"
          />
          <path
            d="M0,158 C240,104 510,206 810,142 C1075,86 1270,182 1440,136"
            fill="none"
            stroke="#FAF8F3"
            strokeOpacity="0.38"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M0,214 C285,258 570,152 900,204 C1145,242 1315,172 1440,192 L1440,320 L0,320 Z"
            fill="url(#lautDalam)"
          />
          <path
            d="M0,214 C285,258 570,152 900,204 C1145,242 1315,172 1440,192"
            fill="none"
            stroke="#FAF8F3"
            strokeOpacity="0.24"
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M0,264 C270,228 560,294 880,252 C1135,218 1310,276 1440,248 L1440,320 L0,320 Z"
            fill="url(#lautDasar)"
          />
          <path
            d="M0,264 C270,228 560,294 880,252 C1135,218 1310,276 1440,248"
            fill="none"
            stroke="#C6A878"
            strokeOpacity="0.3"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M150,162 Q245,148 340,162"
            fill="none"
            stroke="#FAF8F3"
            strokeOpacity="0.24"
            strokeWidth="1.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M620,198 Q730,184 840,196"
            fill="none"
            stroke="#FAF8F3"
            strokeOpacity="0.2"
            strokeWidth="1.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M1070,178 Q1170,164 1270,178"
            fill="none"
            stroke="#FAF8F3"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M390,248 Q490,236 590,248"
            fill="none"
            stroke="#C6A878"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M940,262 Q1040,250 1140,262"
            fill="none"
            stroke="#C6A878"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </footer>
  );
}
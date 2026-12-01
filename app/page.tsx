"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Shield,
  Calendar,
  Mail,
  Ticket,
} from "lucide-react";

const SOROTAN_DESTINASI = [
  {
    id: "sorotan-1",
    url: "https://plus.unsplash.com/premium_photo-1723921232154-574f9172f3f4?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    judulBaris1: "Warisan Budaya",
    judulBaris2: "Pulau Bali",
    lokasi: "Pulau Dewata, Bali",
    deskripsi:
      "Abadikan setiap momen di tengah kekayaan tradisi, perayaan penuh warna, dan pesona budaya lokal dalam perjalanan privat yang dirancang khusus di Bali.",
    tautanLabel: "Jelajahi Pengalaman Budaya Bali",
    tautanHref: "/destinations",
  },
  {
    id: "sorotan-2",
    url: "https://cdn.phototourl.com/anon/2026-12-01-e140394e-6703-4508-b61e-d184be07f988.jpg",
    judulBaris1: "Pesona Klasik",
    judulBaris2: "Kota Yogyakarta",
    lokasi: "Malioboro, Yogyakarta",
    deskripsi:
      "Susuri sudut kota bersejarah dengan andong tradisional, rasakan kehangatan budaya Jawa, dan nikmati ketenangan perjalanan privat di jantung Yogyakarta.",
    tautanLabel: "Jelajahi Wisata Budaya Yogyakarta",
    tautanHref: "/destinations",
  },
  {
    id: "sorotan-3",
    url: "https://plus.unsplash.com/premium_photo-1683910767532-3a25b821f7ae?q=80&w=808&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    judulBaris1: "Surga Bawah Laut",
    judulBaris2: "Raja Ampat",
    lokasi: "Kepulauan Raja Ampat",
    deskripsi:
      "Menyelam di perairan sebening kristal dan jelajahi terumbu karang terkaya di dunia dengan pengalaman bahari privat yang tak terlupakan di Raja Ampat.",
    tautanLabel: "Jelajahi Wisata Bahari Raja Ampat",
    tautanHref: "/destinations",
  },
];

const DESTINASI_POPULER = [
  {
    id: "populer-1",
    nama: "Labuan Bajo",
    gambar:
      "https://images.unsplash.com/photo-1657788405193-c2039edaad6b?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "populer-2",
    nama: "Raja Ampat",
    gambar:
      "https://images.unsplash.com/photo-1650509570418-5a9ca4aa01a3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "populer-3",
    nama: "Bali",
    gambar:
      "https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "populer-4",
    nama: "Yogyakarta",
    gambar:
      "https://plus.unsplash.com/premium_photo-1700954878958-30363bc9ec5c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: "populer-5",
    nama: "Bromo",
    gambar:
      "https://images.unsplash.com/photo-1602154663343-89fe0bf541ab?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

export default function HomePage() {
  const heroBoxRef = useRef<HTMLDivElement>(null);
  const [indexSorotan, setIndexSorotan] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroBoxRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  const pindahSorotan = (targetIndex: number) => {
    if (
      targetIndex === indexSorotan ||
      targetIndex < 0 ||
      targetIndex >= SOROTAN_DESTINASI.length
    ) {
      return;
    }
    setIndexSorotan(targetIndex);
  };

  const bisaMundur = indexSorotan > 0;
  const bisaMaju = indexSorotan < SOROTAN_DESTINASI.length - 1;

  return (
    <div className="min-h-screen bg-[#0B2528] text-[#F5F3ED]">
      <Navbar />

      <section className="sticky top-0 h-screen w-full overflow-hidden flex items-end z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/jelvantahero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2528]/70 via-[#0B2528]/10 to-[#0B2528]/30" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-20">
          <div ref={heroBoxRef} className="max-w-md">
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-[52px] font-normal leading-[1.12] tracking-tight text-[#F5F3ED] mb-4">
              Seni Menjelajahi <br />
              <span className="italic font-normal">Nusantara</span>
            </h1>
            <p className="font-jakarta text-xs sm:text-sm text-[#F5F3ED]/85 leading-relaxed max-w-xs font-light tracking-wide">
              Pengalaman berlibur yang dirancang secara personal untuk setiap langkah perjalanan Anda.
            </p>
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-[#EFECE4] shadow-[0_-25px_60px_rgba(11,37,40,0.35)]">
        <section
          id="destinasi"
          className="relative bg-[#EFECE4] text-[#2B2B28] pt-14 pb-12 md:pt-20 md:pb-16 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="relative">
              <div className="hidden lg:block absolute inset-y-0 left-0 w-[60%] bg-[#F8F6F1]" />

              <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-8 py-6 lg:py-14 lg:pl-12">
                <div className="w-full lg:w-[39%] shrink-0 bg-[#F8F6F1] lg:bg-transparent p-7 sm:p-9 lg:p-0 lg:pr-6">
                  <div className="grid">
                    {SOROTAN_DESTINASI.map((item, idx) => {
                      const aktif = idx === indexSorotan;
                      return (
                        <div
                          key={item.id}
                          aria-hidden={!aktif}
                          className={`col-start-1 row-start-1 self-start transition-opacity ease-in-out ${
                            aktif
                              ? "opacity-100 duration-500 delay-200 z-10"
                              : "opacity-0 duration-200 delay-0 z-0 pointer-events-none"
                          }`}
                        >
                          <h2 className="font-jakarta text-[28px] sm:text-[32px] md:text-[34px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B2528]">
                            {item.judulBaris1}
                            <br />
                            {item.judulBaris2}
                          </h2>

                          <div className="w-10 h-[2.5px] bg-[#C6A878] mt-5 mb-6" />

                          <p className="font-jakarta text-sm sm:text-[15px] text-[#2B2B28]/80 leading-[1.7] max-w-[380px]">
                            {item.deskripsi}
                          </p>

                          <div className="pt-8">
                            <Link
                              href={item.tautanHref}
                              tabIndex={aktif ? 0 : -1}
                              className="group inline-flex items-center gap-2.5 font-jakarta text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#0B2528] hover:text-[#537C78] transition-colors"
                            >
                              <span>{item.tautanLabel}</span>
                              <ArrowRight className="w-4 h-4 text-[#C6A878] transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="w-full lg:w-[61%] relative [--active-w:84vw] [--inactive-w:84vw] [--gap:14px] [--active-h:320px] [--inactive-h:320px] sm:[--active-w:400px] sm:[--inactive-w:180px] sm:[--gap:18px] sm:[--active-h:430px] sm:[--inactive-h:345px] lg:[--active-w:380px] lg:[--inactive-w:165px] lg:[--gap:18px] lg:[--active-h:430px] lg:[--inactive-h:345px] xl:[--active-w:460px] xl:[--inactive-w:195px] xl:[--gap:20px] xl:[--active-h:455px] xl:[--inactive-h:365px]"
                  style={{ "--active-idx": indexSorotan } as CSSProperties}
                >
                  <div className="overflow-hidden w-full h-[var(--active-h)]">
                    <div
                      className="flex items-start transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                      style={{
                        gap: "var(--gap)",
                        transform:
                          "translateX(calc(var(--active-idx) * -1 * (var(--inactive-w) + var(--gap))))",
                      }}
                    >
                      {SOROTAN_DESTINASI.map((item, idx) => {
                        const aktif = idx === indexSorotan;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => pindahSorotan(idx)}
                            aria-label={`Tampilkan ${item.lokasi}`}
                            style={{
                              width: aktif
                                ? "var(--active-w)"
                                : "var(--inactive-w)",
                              height: aktif
                                ? "var(--active-h)"
                                : "var(--inactive-h)",
                            }}
                            className={`relative shrink-0 overflow-hidden bg-[#0B2528]/10 text-left transition-[width,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              aktif
                                ? "shadow-md cursor-default"
                                : "shadow-xs cursor-pointer group"
                            }`}
                          >
                            <img
                              src={item.url}
                              alt={item.lokasi}
                              className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                                aktif ? "scale-100" : "group-hover:scale-105"
                              }`}
                            />
                            <div
                              className={`absolute inset-0 transition-opacity duration-500 ${
                                aktif
                                  ? "bg-[#0B2528]/0 opacity-0"
                                  : "bg-[#0B2528]/15 opacity-100 group-hover:opacity-0"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-0 sm:absolute sm:bottom-1 sm:left-[calc(var(--active-w)+var(--gap))] flex items-center gap-3 z-20">
                    <button
                      type="button"
                      onClick={() => pindahSorotan(indexSorotan - 1)}
                      disabled={!bisaMundur}
                      aria-label="Sorotan sebelumnya"
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                        bisaMundur
                          ? "bg-[#0B2528] text-[#F5F3ED] hover:bg-[#537C78] active:scale-95 cursor-pointer"
                          : "bg-[#DFDCD3] text-[#2B2B28]/35 cursor-not-allowed"
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => pindahSorotan(indexSorotan + 1)}
                      disabled={!bisaMaju}
                      aria-label="Sorotan selanjutnya"
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                        bisaMaju
                          ? "bg-[#0B2528] text-[#F5F3ED] hover:bg-[#537C78] active:scale-95 cursor-pointer"
                          : "bg-[#DFDCD3] text-[#2B2B28]/35 cursor-not-allowed"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="paket"
          className="bg-[#F5F3ED] text-[#1E2623] py-14 md:py-16 border-t border-[#0B2528]/8"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-script text-4xl sm:text-[44px] font-normal leading-tight text-[#0B2528]">
                  Destinasi Populer Nusantara
                </h2>
                <p className="font-jakarta text-sm text-[#2B2B28]/65">
                  Pilihan terpopuler untuk perjalanan privat bersama Jelvanta
                </p>
              </div>

              <Link
                href="/destinations"
                className="group inline-flex items-center gap-2 font-jakarta text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#0B2528] hover:text-[#537C78] transition-colors"
              >
                <span>Lihat Semua Destinasi</span>
                <ArrowRight className="w-4 h-4 text-[#C6A878] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {DESTINASI_POPULER.map((item, index) => {
                const kartuAtas = index < 2;
                return (
                  <Link
                    key={item.id}
                    href="/destinations"
                    className={`group relative overflow-hidden rounded-lg bg-[#0B2528] ${
                      kartuAtas
                        ? "md:col-span-3 h-[250px] sm:h-[300px]"
                        : "md:col-span-2 h-[220px] sm:h-[245px]"
                    }`}
                  >
                    <img
                      src={item.gambar}
                      alt={item.nama}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2528]/80 via-[#0B2528]/15 to-transparent transition-opacity duration-500 group-hover:from-[#0B2528]/88" />

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-10">
                      <div className="space-y-2">
                        <div className="w-6 h-[1.5px] bg-[#C6A878] transition-all duration-500 group-hover:w-10" />
                        <h3
                          className={`font-editorial font-normal text-[#F5F3ED] leading-snug tracking-tight ${
                            kartuAtas
                              ? "text-2xl sm:text-[26px]"
                              : "text-xl sm:text-[22px]"
                          }`}
                        >
                          {item.nama}
                        </h3>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="tentang"
          className="bg-[#0B2528] text-[#F5F3ED] py-24 md:py-32"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="font-script text-2xl text-[#C6A878] mb-2">
                Standar layanan kami
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal">
                Dedikasi Terhadap Kesempurnaan Perjalanan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-[#0F3135] border border-[#537C78]/30 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#C6A878]/15 border border-[#C6A878]/40 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-[#C6A878]" />
                </div>
                <h3 className="font-editorial text-2xl font-normal">
                  Rute Ekspedisi Terkurasi
                </h3>
                <p className="text-sm text-[#F5F3ED]/75 leading-relaxed">
                  Setiap jadwal perjalanan disusun secara cermat untuk menghadirkan pengalaman autentik di setiap sudut Nusantara.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#0F3135] border border-[#537C78]/30 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#C6A878]/15 border border-[#C6A878]/40 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#C6A878]" />
                </div>
                <h3 className="font-editorial text-2xl font-normal">
                  Akomodasi & Armada Privat
                </h3>
                <p className="text-sm text-[#F5F3ED]/75 leading-relaxed">
                  Seluruh paket sudah mencakup penginapan resor pilihan, kapal Phinisi atau kendaraan privat, serta perlindungan perjalanan penuh.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#0F3135] border border-[#537C78]/30 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#C6A878]/15 border border-[#C6A878]/40 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#C6A878]" />
                </div>
                <h3 className="font-editorial text-2xl font-normal">
                  Reservasi Mudah & Transparan
                </h3>
                <p className="text-sm text-[#F5F3ED]/75 leading-relaxed">
                  Pesan jadwal keberangkatan langsung melalui website dan pantau status tiket elektronik Anda kapan saja.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/tentang"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C6A878] hover:text-[#F5F3ED] transition-colors"
              >
                <span>Kenali Kisah & Filosofi Kami</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="kontak"
          className="bg-[#0B2528] max-w-7xl mx-auto px-6 md:px-16 pb-24"
        >
          <div className="rounded-3xl bg-[#0F3135] border border-[#C6A878]/40 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A878]">
                Konsultasi Perjalanan
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-normal text-[#F5F3ED]">
                Rencanakan Liburan Impian Anda Bersama Tim Kami
              </h2>
              <p className="text-sm text-[#F5F3ED]/75">
                Tim perancang perjalanan Jelvanta siap membantu menyusun jadwal keberangkatan privat maupun grup sesuai kebutuhan Anda.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Link
                href="/kontak"
                className="px-6 py-3.5 rounded-full bg-[#C6A878] text-[#0B2528] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#F5F3ED] transition-all"
              >
                <Mail className="w-4 h-4" />
                Kirim Pesan Konsultasi
              </Link>
              <Link
                href="/booking"
                className="px-6 py-3.5 rounded-full border border-[#C6A878] text-[#F5F3ED] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#C6A878] hover:text-[#0B2528] transition-all"
              >
                <Ticket className="w-4 h-4" />
                Cek Status Pesanan
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
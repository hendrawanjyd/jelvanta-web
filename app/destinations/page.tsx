"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Destination, formatRupiah, getDestinations } from "@/lib/api";
import {
  Search,
  MapPin,
  Clock,
  Users,
  ArrowRight,
  AlertCircle,
  X,
} from "lucide-react";

const DAFTAR_WILAYAH = [
  "Semua",
  "Labuan Bajo",
  "Raja Ampat",
  "Bali",
  "Yogyakarta",
  "Bromo",
];

function cocokWilayah(item: Destination, wilayah: string): boolean {
  if (wilayah === "Semua") return true;
  const target = wilayah.toLowerCase();
  return (
    item.lokasi.toLowerCase().includes(target) ||
    item.nama.toLowerCase().includes(target)
  );
}

function KontenKatalogDestinasi() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const wilayahDariUrl = searchParams.get("destinasi") || "Semua";

  const [daftarPaket, setDaftarPaket] = useState<Destination[]>([]);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [pesanError, setPesanError] = useState<string | null>(null);
  const [wilayahAktif, setWilayahAktif] = useState<string>(wilayahDariUrl);
  const [kategoriAktif, setKategoriAktif] = useState<string>("Semua");
  const [kataCari, setKataCari] = useState<string>("");

  useEffect(() => {
    window.scrollTo(0, 0);
    const frame = requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    setWilayahAktif(wilayahDariUrl);
    setKategoriAktif("Semua");
  }, [wilayahDariUrl]);

  useEffect(() => {
    let aktif = true;

    async function muatData() {
      try {
        setSedangMemuat(true);
        setPesanError(null);
        const data = await getDestinations();
        if (aktif) {
          setDaftarPaket(data);
        }
      } catch (err) {
        if (aktif) {
          setPesanError(
            err instanceof Error
              ? err.message
              : "Gagal memuat daftar paket wisata dari server"
          );
        }
      } finally {
        if (aktif) {
          setSedangMemuat(false);
        }
      }
    }

    muatData();

    return () => {
      aktif = false;
    };
  }, []);

  const pilihWilayah = (wilayah: string) => {
    setWilayahAktif(wilayah);
    setKategoriAktif("Semua");
    if (wilayah === "Semua") {
      router.replace("/destinations", { scroll: false });
    } else {
      router.replace(
        `/destinations?destinasi=${encodeURIComponent(wilayah)}`,
        { scroll: false }
      );
    }
  };

  const paketPerWilayah = useMemo(() => {
    return daftarPaket.filter((item) => cocokWilayah(item, wilayahAktif));
  }, [daftarPaket, wilayahAktif]);

  const daftarKategori = useMemo(() => {
    const unik = Array.from(
      new Set(paketPerWilayah.map((item) => item.kategori))
    );
    return ["Semua", ...unik];
  }, [paketPerWilayah]);

  const paketTersaring = useMemo(() => {
    return paketPerWilayah.filter((item) => {
      const cocokKategori =
        kategoriAktif === "Semua" || item.kategori === kategoriAktif;
      const kata = kataCari.trim().toLowerCase();
      const cocokSpot =
        item.itinerary?.some(
          (spot) =>
            spot.judul.toLowerCase().includes(kata) ||
            spot.kegiatan.toLowerCase().includes(kata)
        ) || false;
      const cocokCari =
        !kata ||
        item.nama.toLowerCase().includes(kata) ||
        item.lokasi.toLowerCase().includes(kata) ||
        item.kategori.toLowerCase().includes(kata) ||
        cocokSpot;
      return cocokKategori && cocokCari;
    });
  }, [paketPerWilayah, kategoriAktif, kataCari]);

  const hitungPaketWilayah = (wilayah: string) => {
    return daftarPaket.filter((item) => cocokWilayah(item, wilayah)).length;
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E2623]">
      <Navbar />

      <section className="bg-[#EFECE4] border-b border-[#0B2528]/10 pt-32 pb-12 md:pt-36 md:pb-14">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex items-center gap-2 font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#537C78]">
                <Link href="/" className="hover:text-[#0B2528] transition-colors">
                  Beranda
                </Link>
                <span>/</span>
                <span>Destinasi</span>
                {wilayahAktif !== "Semua" && (
                  <>
                    <span>/</span>
                    <span className="text-[#0B2528]">{wilayahAktif}</span>
                  </>
                )}
              </div>

              <h1 className="font-script text-4xl sm:text-5xl font-normal leading-tight text-[#0B2528]">
                {wilayahAktif === "Semua"
                  ? "Koleksi Paket Wisata Nusantara"
                  : `Paket Wisata ${wilayahAktif}`}
              </h1>

              <p className="font-jakarta text-sm sm:text-[15px] text-[#2B2B28]/70 leading-relaxed">
                {wilayahAktif === "Semua"
                  ? "Pilih destinasi tujuan di bawah untuk melihat paket perjalanan, rangkaian spot wisata, serta jadwal keberangkatan yang tersedia."
                  : `Menampilkan pilihan paket perjalanan terkurasi untuk destinasi ${wilayahAktif}. Klik salah satu paket untuk melihat detail spot wisata dan pemesanan.`}
              </p>
            </div>

            <div className="w-full lg:w-80 flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 focus-within:border-[#0B2528]">
              <Search className="w-4 h-4 text-[#537C78] shrink-0" />
              <input
                type="text"
                placeholder="Cari paket atau spot wisata..."
                value={kataCari}
                onChange={(e) => setKataCari(e.target.value)}
                className="bg-transparent w-full font-jakarta text-sm text-[#0B2528] placeholder:text-[#2B2B28]/45 focus:outline-none"
              />
              {kataCari && (
                <button
                  type="button"
                  onClick={() => setKataCari("")}
                  aria-label="Hapus pencarian"
                  className="text-[#2B2B28]/50 hover:text-[#0B2528]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#0B2528]/10 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {DAFTAR_WILAYAH.map((wilayah) => {
                const aktif =
                  wilayahAktif.toLowerCase() === wilayah.toLowerCase();
                const jumlah = hitungPaketWilayah(wilayah);
                return (
                  <button
                    key={wilayah}
                    type="button"
                    onClick={() => pilihWilayah(wilayah)}
                    className={`px-4 py-2 rounded-lg font-jakarta text-xs font-semibold transition-all cursor-pointer ${
                      aktif
                        ? "bg-[#0B2528] text-[#F5F3ED]"
                        : "bg-[#FAF8F3] text-[#0B2528]/80 border border-[#0B2528]/15 hover:border-[#0B2528]"
                    }`}
                  >
                    <span>{wilayah}</span>
                    {!sedangMemuat && (
                      <span
                        className={`ml-1.5 text-[11px] ${
                          aktif ? "text-[#C6A878]" : "text-[#537C78]"
                        }`}
                      >
                        ({jumlah})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {daftarKategori.length > 2 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-jakarta text-[11px] uppercase tracking-[0.14em] text-[#2B2B28]/55 mr-1">
                  Kategori:
                </span>
                {daftarKategori.map((kat) => {
                  const aktif = kategoriAktif === kat;
                  return (
                    <button
                      key={kat}
                      type="button"
                      onClick={() => setKategoriAktif(kat)}
                      className={`px-3 py-1 rounded-md font-jakarta text-[11px] font-medium transition-all cursor-pointer ${
                        aktif
                          ? "bg-[#C6A878]/25 text-[#0B2528] border border-[#C6A878]"
                          : "text-[#2B2B28]/65 hover:text-[#0B2528]"
                      }`}
                    >
                      {kat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {sedangMemuat ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className="rounded-xl bg-[#EFECE4] h-[440px] animate-pulse"
                />
              ))}
            </div>
          ) : pesanError ? (
            <div className="p-8 rounded-xl bg-[#EFECE4] border border-red-300 text-center space-y-2 max-w-xl mx-auto">
              <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
              <p className="font-jakarta text-sm font-semibold text-red-700">
                Tidak dapat memuat data paket wisata
              </p>
              <p className="font-jakarta text-xs text-[#2B2B28]/70">
                {pesanError}
              </p>
            </div>
          ) : paketTersaring.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-[#EFECE4]/60 rounded-xl border border-[#0B2528]/10 px-6">
              <p className="font-editorial text-2xl text-[#0B2528]">
                Belum Ada Paket yang Cocok
              </p>
              <p className="font-jakarta text-sm text-[#2B2B28]/65 max-w-md mx-auto">
                Tidak ditemukan paket wisata untuk filter yang dipilih. Coba lihat seluruh destinasi atau ubah kata kunci pencarian.
              </p>
              <button
                type="button"
                onClick={() => {
                  setKataCari("");
                  setKategoriAktif("Semua");
                  pilihWilayah("Semua");
                }}
                className="mt-2 px-5 py-2.5 rounded-lg bg-[#0B2528] text-[#F5F3ED] font-jakarta text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#537C78] transition-colors cursor-pointer"
              >
                Tampilkan Semua Destinasi
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {paketTersaring.map((item) => {
                const daftarSpot = item.itinerary?.slice(0, 3) || [];
                return (
                  <article
                    key={item.id}
                    className="group rounded-xl overflow-hidden bg-white border border-[#0B2528]/10 shadow-[0_6px_24px_rgba(11,37,40,0.04)] hover:shadow-[0_14px_36px_rgba(11,37,40,0.09)] transition-all duration-500 flex flex-col"
                  >
                    <Link
                      href={`/destinations/${item.slug}`}
                      className="relative h-56 w-full overflow-hidden block bg-[#0B2528]"
                    >
                      <img
                        src={item.gambar}
                        alt={item.nama}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2528]/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#F5F3ED]">
                        <span className="inline-flex items-center gap-1.5 font-jakarta font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#C6A878] shrink-0" />
                          <span className="truncate">{item.lokasi}</span>
                        </span>
                      </div>
                    </Link>

                    <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                      <div className="space-y-3">
                        <p className="font-jakarta text-[10px] font-semibold uppercase tracking-[0.16em] text-[#537C78]">
                          {item.kategori}
                        </p>

                        <Link href={`/destinations/${item.slug}`}>
                          <h2 className="font-editorial text-2xl font-normal text-[#0B2528] leading-snug group-hover:text-[#537C78] transition-colors">
                            {item.nama}
                          </h2>
                        </Link>

                        <p className="font-jakarta text-xs sm:text-[13px] text-[#2B2B28]/70 leading-relaxed line-clamp-2">
                          {item.deskripsi}
                        </p>

                        {daftarSpot.length > 0 && (
                          <div className="pt-2 space-y-1.5">
                            <p className="font-jakarta text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2B2B28]/50">
                              Spot & Rute Utama
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {daftarSpot.map((spot, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-md bg-[#F5F3ED] border border-[#0B2528]/10 font-jakarta text-[11px] text-[#0B2528]/80"
                                >
                                  {spot.judul}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-4 font-jakarta text-xs text-[#2B2B28]/70">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#537C78]" />
                            {item.durasi}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[#537C78]" />
                            {item.kuota > 0
                              ? `Sisa ${item.kuota} Kursi`
                              : "Kuota Penuh"}
                          </span>
                        </div>

                        <div className="pt-4 border-t border-[#0B2528]/10 flex items-end justify-between gap-3">
                          <div>
                            <span className="block font-jakarta text-[10px] uppercase tracking-[0.14em] text-[#2B2B28]/50">
                              Mulai Dari
                            </span>
                            <span className="font-jakarta text-base font-bold text-[#0B2528]">
                              {formatRupiah(item.harga)}
                            </span>
                            <span className="font-jakarta text-[11px] text-[#2B2B28]/50">
                              {" "}
                              / orang
                            </span>
                          </div>

                          <Link
                            href={`/destinations/${item.slug}`}
                            className="inline-flex items-center gap-1.5 font-jakarta text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B2528] hover:text-[#537C78] transition-colors"
                          >
                            <span>Detail & Spot</span>
                            <ArrowRight className="w-4 h-4 text-[#C6A878] transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function DestinationsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F3] text-[#0B2528] flex items-center justify-center">
          <p className="font-jakarta text-xs uppercase tracking-[0.18em] text-[#537C78]">
            Memuat Koleksi Destinasi...
          </p>
        </div>
      }
    >
      <KontenKatalogDestinasi />
    </Suspense>
  );
}
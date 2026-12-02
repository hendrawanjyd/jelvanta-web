"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Destination,
  createBooking,
  formatRupiah,
  getDestinationBySlug,
  getStoredUser,
} from "@/lib/api";
import {
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

function KontenDetailDestinasi() {
  const params = useParams();
  const router = useRouter();
  const slugDestinasi = params?.id as string;

  const [destinasi, setDestinasi] = useState<Destination | null>(null);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [errorMuat, setErrorMuat] = useState<string | null>(null);
  const [fotoAktif, setFotoAktif] = useState(0);

  const [namaPemesan, setNamaPemesan] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [tanggalBerangkat, setTanggalBerangkat] = useState("");
  const [jumlahPeserta, setJumlahPeserta] = useState(1);
  const [metodePembayaran, setMetodePembayaran] = useState(
    "Transfer Bank Virtual Account"
  );
  const [catatan, setCatatan] = useState("");
  const [sedangMemproses, setSedangMemproses] = useState(false);
  const [errorForm, setErrorForm] = useState<string | null>(null);

  const tanggalHariIni = new Date().toISOString().split("T")[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    const frame = requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => cancelAnimationFrame(frame);
  }, [slugDestinasi]);

  useEffect(() => {
    const userTersimpan = getStoredUser();
    if (userTersimpan) {
      setNamaPemesan(userTersimpan.name || "");
      setEmail(userTersimpan.email || "");
      setTelepon(userTersimpan.telepon || "");
    }
  }, []);

  useEffect(() => {
    let aktif = true;

    async function cariDestinasi() {
      if (!slugDestinasi) return;

      try {
        setSedangMemuat(true);
        setErrorMuat(null);
        setFotoAktif(0);
        const data = await getDestinationBySlug(slugDestinasi);
        if (aktif) {
          setDestinasi(data);
        }
      } catch (err) {
        if (aktif) {
          setErrorMuat(
            err instanceof Error
              ? err.message
              : "Paket wisata tidak ditemukan atau gagal dimuat"
          );
        }
      } finally {
        if (aktif) {
          setSedangMemuat(false);
        }
      }
    }

    cariDestinasi();

    return () => {
      aktif = false;
    };
  }, [slugDestinasi]);

  if (sedangMemuat) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] text-[#0B2528] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="font-jakarta text-xs tracking-[0.18em] uppercase text-[#537C78]">
            Memuat Detail Paket & Spot Wisata...
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  if (errorMuat || !destinasi) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] text-[#0B2528] flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-5 py-32">
          <AlertCircle className="w-10 h-10 text-[#C6A878]" />
          <div className="space-y-2 max-w-md">
            <h1 className="font-editorial text-3xl font-normal">
              Paket Wisata Tidak Tersedia
            </h1>
            <p className="font-jakarta text-sm text-[#2B2B28]/70">
              {errorMuat || "Paket perjalanan yang Anda cari tidak ditemukan."}
            </p>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B2528] text-[#F5F3ED] font-jakarta text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#537C78] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Destinasi
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const daftarFoto =
    destinasi.galeri && destinasi.galeri.length > 0
      ? destinasi.galeri
      : [destinasi.gambar];
  const fotoUtama = daftarFoto[fotoAktif] || destinasi.gambar;
  const kuotaHabis = destinasi.kuota <= 0;
  const totalHarga = destinasi.harga * jumlahPeserta;

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (kuotaHabis) return;

    setSedangMemproses(true);
    setErrorForm(null);

    try {
      const response = await createBooking({
        destinasi_id: destinasi.id,
        nama_pemesan: namaPemesan.trim(),
        email: email.trim(),
        telepon: telepon.trim(),
        tanggal_berangkat: tanggalBerangkat,
        jumlah_peserta: jumlahPeserta,
        metode_pembayaran: metodePembayaran,
        catatan: catatan.trim() || undefined,
      });

      const kodeBookingBaru = response.data.kode_booking;
      router.push(`/booking?kode=${encodeURIComponent(kodeBookingBaru)}`);
    } catch (err) {
      setErrorForm(
        err instanceof Error
          ? err.message
          : "Gagal memproses reservasi, silakan coba lagi"
      );
      setSedangMemproses(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E2623]">
      <Navbar />

      <section className="bg-[#EFECE4] border-b border-[#0B2528]/10 pt-28 pb-10 md:pt-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-5">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 font-jakarta text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B2528] hover:text-[#537C78] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C6A878]" />
            Kembali ke Daftar Paket Wisata
          </Link>

          <div className="space-y-2 max-w-3xl">
            <p className="font-jakarta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#537C78]">
              {destinasi.kategori} - {destinasi.lokasi}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-normal text-[#0B2528] leading-tight">
              {destinasi.nama}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
            <div className="lg:col-span-9 relative h-[300px] sm:h-[430px] rounded-xl overflow-hidden bg-[#0B2528]">
              <img
                src={fotoUtama}
                alt={destinasi.nama}
                className="w-full h-full object-cover"
              />
            </div>

            {daftarFoto.length > 1 && (
              <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3">
                {daftarFoto.slice(0, 3).map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFotoAktif(idx)}
                    className={`relative h-24 sm:h-28 lg:h-[135px] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      fotoAktif === idx
                        ? "border-[#0B2528]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={url}
                      alt={`${destinasi.nama} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-white border border-[#0B2528]/10">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#537C78] shrink-0" />
              <div>
                <p className="font-jakarta text-[10px] uppercase tracking-[0.14em] text-[#2B2B28]/50">
                  Destinasi
                </p>
                <p className="font-jakarta text-sm font-semibold text-[#0B2528]">
                  {destinasi.lokasi}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#537C78] shrink-0" />
              <div>
                <p className="font-jakarta text-[10px] uppercase tracking-[0.14em] text-[#2B2B28]/50">
                  Durasi Paket
                </p>
                <p className="font-jakarta text-sm font-semibold text-[#0B2528]">
                  {destinasi.durasi}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#537C78] shrink-0" />
              <div>
                <p className="font-jakarta text-[10px] uppercase tracking-[0.14em] text-[#2B2B28]/50">
                  Ketersediaan
                </p>
                <p className="font-jakarta text-sm font-semibold text-[#0B2528]">
                  {kuotaHabis ? "Kuota Penuh" : `Sisa ${destinasi.kuota} Kursi`}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#0B2528]">
              Gambaran Paket Perjalanan
            </h2>
            <p className="font-jakarta text-sm sm:text-[15px] text-[#2B2B28]/80 leading-relaxed">
              {destinasi.deskripsi}
            </p>
          </div>

          {destinasi.itinerary && destinasi.itinerary.length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#0B2528]">
                  Spot Wisata & Rute Perjalanan
                </h2>
                <p className="font-jakarta text-xs sm:text-sm text-[#2B2B28]/65">
                  Rangkaian lokasi dan kegiatan yang akan Anda kunjungi selama paket berlangsung.
                </p>
              </div>

              <div className="space-y-3">
                {destinasi.itinerary.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-xl bg-white border border-[#0B2528]/10 space-y-1.5"
                  >
                    <span className="font-jakarta text-[11px] font-bold uppercase tracking-[0.16em] text-[#537C78]">
                      {item.hari}
                    </span>
                    <h3 className="font-editorial text-xl font-normal text-[#0B2528]">
                      {item.judul}
                    </h3>
                    <p className="font-jakarta text-sm text-[#2B2B28]/75 leading-relaxed">
                      {item.kegiatan}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {destinasi.fasilitas && destinasi.fasilitas.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#0B2528]">
                Fasilitas Termasuk
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destinasi.fasilitas.map((fas, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#0B2528]/10 font-jakarta text-sm text-[#0B2528]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#537C78] shrink-0" />
                    <span>{fas}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-28 p-6 sm:p-7 rounded-2xl bg-white border border-[#0B2528]/15 shadow-[0_12px_34px_rgba(11,37,40,0.06)] space-y-6">
            <div className="pb-5 border-b border-[#0B2528]/10">
              <span className="font-jakarta text-[11px] uppercase tracking-[0.14em] text-[#2B2B28]/55">
                Harga Paket Mulai
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-jakarta text-2xl font-bold text-[#0B2528]">
                  {formatRupiah(destinasi.harga)}
                </span>
                <span className="font-jakarta text-xs text-[#2B2B28]/55">
                  / peserta
                </span>
              </div>
            </div>

            {errorForm && (
              <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 font-jakarta text-xs text-red-700 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorForm}</span>
              </div>
            )}

            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div>
                <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                  Nama Lengkap Pemesan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama sesuai identitas"
                  value={namaPemesan}
                  onChange={(e) => setNamaPemesan(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-sm text-[#0B2528] focus:outline-none focus:border-[#0B2528]"
                />
              </div>

              <div>
                <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                  Alamat Email Aktif
                </label>
                <input
                  type="email"
                  required
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-sm text-[#0B2528] focus:outline-none focus:border-[#0B2528]"
                />
              </div>

              <div>
                <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                  Nomor Telepon / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0812xxxxxxxx"
                  value={telepon}
                  onChange={(e) => setTelepon(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-sm text-[#0B2528] focus:outline-none focus:border-[#0B2528]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                    Tanggal Berangkat
                  </label>
                  <input
                    type="date"
                    required
                    min={tanggalHariIni}
                    value={tanggalBerangkat}
                    onChange={(e) => setTanggalBerangkat(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-xs text-[#0B2528] focus:outline-none focus:border-[#0B2528]"
                  />
                </div>

                <div>
                  <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                    Jumlah Peserta
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, destinasi.kuota)}
                    disabled={kuotaHabis}
                    required
                    value={jumlahPeserta}
                    onChange={(e) => {
                      const nilai = Number(e.target.value);
                      const batas = Math.max(1, destinasi.kuota);
                      setJumlahPeserta(Math.min(batas, Math.max(1, nilai)));
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-sm text-[#0B2528] focus:outline-none focus:border-[#0B2528] disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                  Metode Pembayaran
                </label>
                <select
                  value={metodePembayaran}
                  onChange={(e) => setMetodePembayaran(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-sm text-[#0B2528] focus:outline-none focus:border-[#0B2528]"
                >
                  <option value="Transfer Bank Virtual Account">
                    Transfer Bank Virtual Account
                  </option>
                  <option value="Kartu Kredit / Debit Visa Mastercard">
                    Kartu Kredit / Debit
                  </option>
                  <option value="QRIS Nusantara Prioritas">
                    QRIS Nusantara Prioritas
                  </option>
                </select>
              </div>

              <div>
                <label className="block font-jakarta text-xs font-medium text-[#0B2528] mb-1.5">
                  Catatan Khusus (Opsional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Permintaan makanan khusus atau penjemputan..."
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#FAF8F3] border border-[#0B2528]/15 font-jakarta text-sm text-[#0B2528] focus:outline-none focus:border-[#0B2528]"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#F5F3ED] border border-[#0B2528]/10 space-y-2">
                <div className="flex justify-between font-jakarta text-xs text-[#2B2B28]/70">
                  <span>
                    {formatRupiah(destinasi.harga)} x {jumlahPeserta} Peserta
                  </span>
                  <span>{formatRupiah(totalHarga)}</span>
                </div>
                <div className="flex justify-between font-jakarta text-xs text-[#2B2B28]/70">
                  <span>Pajak & Layanan Prioritas</span>
                  <span className="text-[#537C78] font-medium">Termasuk</span>
                </div>
                <div className="pt-2 border-t border-[#0B2528]/10 flex justify-between items-center font-jakarta font-bold text-[#0B2528]">
                  <span className="text-sm">Total Pembayaran</span>
                  <span className="text-lg">{formatRupiah(totalHarga)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={sedangMemproses || kuotaHabis}
                className="w-full py-3.5 rounded-lg bg-[#0B2528] text-[#F5F3ED] font-jakarta text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#537C78] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-[#C6A878]" />
                {kuotaHabis
                  ? "Kuota Penuh"
                  : sedangMemproses
                    ? "Memproses Reservasi..."
                    : "Konfirmasi Reservasi"}
              </button>

              <p className="font-jakarta text-[11px] text-center text-[#2B2B28]/55 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#537C78]" />
                Data pesanan dijamin aman dan terenkripsi
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function DetailDestinasiPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F3] text-[#0B2528] flex items-center justify-center">
          <p className="font-jakarta text-xs tracking-[0.18em] uppercase text-[#537C78]">
            Memuat Informasi Paket...
          </p>
        </div>
      }
    >
      <KontenDetailDestinasi />
    </Suspense>
  );
}
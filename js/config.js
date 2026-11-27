/**
 * ==========================================================================
 * KONFIGURASI UTAMA WEBSITE — BUMI TIRTA KONSTRUKSI
 * ==========================================================================
 * Ubah pengaturan di bawah ini untuk memperbarui nomor WhatsApp, nama brand,
 * pesan otomatis, serta detail kontak di seluruh halaman website secara terpusat.
 */

const SITE_CONFIG = {
  // Identitas Perusahaan
  companyName: "Bumi Tirta Konstruksi",
  companyTagline: "Arsitektur Hunian & Spesialis Kolam Renang",

  /**
   * Nomor WhatsApp Bisnis (Format Internasional tanpa tanda '+' atau spasi)
   * Contoh format: "6281234567890" (menggantikan format 628XXXXXXXXXX)
   */
  whatsappNumber: "6281234567890",

  // Pesan otomatis WhatsApp berdasarkan layanan yang dipilih pengunjung
  whatsappMessages: {
    general:
      "Halo Tim Fabulana, saya ingin berkonsultasi mengenai rencana proyek pembangunan rumah atau kolam renang.",
    perumahan:
      "Halo Tim Fabulana, saya tertarik menggunakan jasa konstruksi & pembangunan perumahan. Saya ingin berkonsultasi mengenai proyek rumah yang akan saya kerjakan.",
    "kolam-renang":
      "Halo Tim Fabulana, saya tertarik menggunakan jasa pembuatan & konstruksi kolam renang. Saya ingin berkonsultasi mengenai proyek kolam renang yang akan saya kerjakan.",
  },

  // Informasi Kontak & Media Sosial
  contact: {
    phoneDisplay: "+62 812-3456-7890",
    email: "konsultasi@fabulana.id",
    address: "Jl. Kemang Raya No. 48, Jakarta Selatan, DKI Jakarta 12730",
    serviceArea: "Jabodetabek, Bandung, Bali & Sekitarnya",
    operationalHours: "Senin – Sabtu, 08.00 – 17.00 WIB",
    instagramHandle: "@bumitirta.konstruksi",
    instagramUrl: "https://instagram.com/bumitirta.konstruksi",
  },
};

/**
 * Helper global untuk menyusun URL WhatsApp resmi (https://wa.me/...)
 * @param {string} serviceKey - 'general' | 'perumahan' | 'kolam-renang'
 * @param {string} [customMessage] - Pesan kustom (misalnya dari form konsultasi)
 * @returns {string} URL WhatsApp siap pakai
 */
function buildWhatsAppUrl(serviceKey = "general", customMessage = "") {
  const cleanNumber = String(SITE_CONFIG.whatsappNumber).replace(/[^0-9]/g, "");
  const message =
    customMessage && customMessage.trim().length > 0
      ? customMessage.trim()
      : SITE_CONFIG.whatsappMessages[serviceKey] ||
        SITE_CONFIG.whatsappMessages.general;

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

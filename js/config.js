/**
 * =============================================
 *   WEDDING INVITATION — CONFIGURATION FILE
 *   Edit this file to customize your invite!
 * =============================================
 */

const CONFIG = {

  // ----------------------------------------
  // NAMES (shown on seal, card, hero, footer)
  // ----------------------------------------
  sealName: "A & R",          // Short initials on wax seal (max 5 chars)
  groomFullName: "Ahmad bin Abdullah",
  brideFullName: "Rina binti Hassan",
  coupleName: "Ahmad & Rina",   // Used in hero & footer

  groomParents: "Hj. Abdullah & Hjh. Fatimah",
  brideParents: "En. Hassan & Pn. Salmah",

  // ----------------------------------------
  // DATE & TIME
  // ----------------------------------------
  weddingDate: "2026-02-14",    // YYYY-MM-DD format
  weddingDateDisplay: "14 February 2026",
  weddingDateBadge: "14 · 02 · 2026",
  dayOfWeek: "Saturday",

  // ----------------------------------------
  // EVENTS
  // ----------------------------------------
  events: {
    akad: {
      date: "Saturday, 14 February 2026",
      time: "9:00 AM",
      venue: "Masjid Al-Hasanah",
      address: "Jalan Masjid, Kuala Lumpur",
      mapUrl: "https://maps.google.com/?q=Masjid+Al+Hasanah+KL"
    },
    reception: {
      date: "Saturday, 14 February 2026",
      time: "11:00 AM — 3:00 PM",
      venue: "Dewan Besar Utama",
      address: "Jalan Bunga Raya, Kuala Lumpur",
      mapUrl: "https://maps.google.com/?q=Dewan+Besar+Utama+KL"
    }
  },

  // ----------------------------------------
  // BGM (Background Music)
  // Place your audio file in /audio/ folder
  // Supported: mp3, ogg, wav
  // ----------------------------------------
  bgmFile: "audio/bgm.mp3",
  bgmLabel: "Wedding Song",    // Label shown on music button

  // ----------------------------------------
  // DEFAULT LANGUAGE ("en" or "ms")
  // ----------------------------------------
  defaultLang: "en",

  // ----------------------------------------
  // RSVP — WhatsApp number to receive RSVPs
  // Format: country code + number (no + or spaces)
  // ----------------------------------------
  whatsappNumber: "601234567890",

  // ----------------------------------------
  // PHOTOS (optional — place in /images/ folder)
  // Set to "" to keep emoji placeholder
  // ----------------------------------------
  groomPhoto: "",   // e.g. "images/groom.jpg"
  bridePhoto: ""    // e.g. "images/bride.jpg"
};

/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 * "greeting"      → Opening greeting with recipient's name
 * "announcement"  → Birthday announcement text
 * "chatbox"       → Chat message with typing animation
 * "ideas"         → Sequential text reveals, one by one
 * "quote"         → Styled quote card with optional author
 * "countdown"     → Animated 3-2-1 countdown
 * "stars"         → Twinkling stars background
 * "fireworks"     → Colorful firework sparks burst
 * "balloons"      → Floating balloon animation
 * "profile"       → Profile photo with birthday wish
 * "confetti"      → Confetti burst animation
 * "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 * REMOVE a section  → Delete its object from the sections array
 * DUPLICATE          → Copy-paste any section object
 * REORDER            → Move the section object up/down in the array
 * EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "ONYII",
  photo: "./img/onyii.jpeg",       // Place your photo in the img/ folder
  music: "./music/nadin-hbd.mp3",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f86fb6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Haii!",
      subtitle: "Coba tebak hari ini hari apaa? CIEEE",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "13 JULY!! HAPPY BIRTHDAY!! 🎂✨",
    },
    {
      type: "chatbox",
      message:
        "CIEEE ADA YANG ULTAH NIHH, Selamat ulang tahun yaa! Sekarang beneran 15 nih yee, mampuss dahh makinn tuaa aja wkwkwk. Semoga semuaa yang kamuu semogakann cepet tercapai yaaa dan sesuai dengan apa yang kamuu inginnkan, sehat terus dijagaa kesehatannyaa pola makan nyaa juga tuhh diperbaiki, jangan sering sering marahh yaa masa cantik cantik hobinyaa marahh, dan tetep jadi temen terbaikku yaa! Jangan bosen-bosen dengerin ceritaa ku yaa😁",
      buttonText: "Kirim",
    },
    {
      type: "ideas",
      lines: [
        "Tadinya mau ngasih ucapann biasa aja..",
        "Tapi keknyaa kurang seruu aja gituu",
        "udahh sering gak sihh kalau cumaa chat biasa",
        "jadi kali ini agak beda, soalnyaa kann..",
        "You are so <strong>special</strong> to me <span>:)</span>",
      ],
      bigLetters: "YAPP",
    },
    {
      type: "quote",
      text: "Cielahh tambahh tua, Nikmatin masa muda kamu yaa, bikin banyak memori seruu masa masa SMA, kalo orang ngomong jelek tentang kamuu jangan dipeduliinn tetap jadi diri kamuu sendiri asal ituu positif. You're doing great! SEMANGATT TERUSS YAA CANTIKK",
      author: "Anak Smarid",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "HBD Sekali Lagi! ",
      wishText: "Wish you all the best pokoknya, jangann pernah lupain akuu yaa! 😉",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "Nah, sekarang buruan balik ke duniaa nyataa masa senyumm manis gituu gak dikasihh liat ke duniaa!",
      replayText: "Atau klik ini kalau mau liat animasinya lagi.",
    },
  ],
};
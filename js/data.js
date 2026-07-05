/**
 * All editable content lives here. Nothing in index.html needs to change
 * when you update announcements, medals, people, or gallery photos —
 * just edit the arrays below and refresh the page.
 *
 * DEMO / PLACEHOLDER data is marked clearly — replace with real content
 * whenever you have it.
 */

const SITE_DATA = {
  association: {
    name: "Wushu Association of Angul",
    shortName: "WAA",
    tagline: "Discipline. Strength. Honor.",
    founded: "2015", // DEMO — replace with real founding year
    affiliation: "Affiliated with the Wushu Association of Odisha & Wushu Association of India", // DEMO
  },

  about: {
    // DEMO copy — replace with the association's real story
    paragraphs: [
      "The Wushu Association of Angul was founded to nurture and promote the traditional Chinese martial art of Wushu among the youth of Angul district. What began as a small training group has grown into a recognized body producing state, national, and international-level athletes.",
      "Our mission is to build discipline, physical fitness, and competitive excellence through structured training, while preserving the rich heritage of Wushu as both a sport and an art form.",
      "We train athletes across age groups in Sanda (combat) and Taolu (forms), preparing them for district, state, national, and international championships under certified coaching staff.",
    ],
    stats: [
      { label: "Years Active", value: 10, suffix: "+" },
      { label: "Active Athletes", value: 80, suffix: "+" },
      { label: "Medals Won", value: 45, suffix: "+" },
      { label: "National Camps", value: 12, suffix: "+" },
    ],
  },

  // Gallery: drop real photos into assets/gallery/ and reference them here.
  // Leave entries as null/placeholder until photos are added — the grid
  // will render an "Add photo" placeholder tile automatically.
  gallery: [
    { src: null, alt: "Training session" },
    { src: null, alt: "State championship" },
    { src: null, alt: "National camp" },
    { src: null, alt: "Medal ceremony" },
    { src: null, alt: "Team practice" },
    { src: null, alt: "International delegation" },
    { src: null, alt: "Award function" },
    { src: null, alt: "Group photo" },
  ],

  announcements: {
    upcoming: [
      // DEMO — replace with real upcoming events
      {
        date: "2026-09-12",
        title: "State Wushu Championship 2026 — Selection Trials",
        description: "Selection trials for the Odisha State Wushu Championship will be held at the Angul District Sports Complex. All registered athletes must report by 8:00 AM.",
      },
      {
        date: "2026-08-01",
        title: "Monsoon Training Camp",
        description: "A two-week intensive training camp focused on Taolu forms and conditioning, open to all district-level athletes.",
      },
    ],
    past: [
      // DEMO — replace with real past tournaments participated
      {
        date: "2025-11-20",
        title: "National Wushu Championship, Bhopal",
        description: "Angul Association athletes represented Odisha at the National Wushu Championship, bringing home 2 gold and 3 bronze medals.",
      },
      {
        date: "2025-03-15",
        title: "Odisha State Wushu Championship",
        description: "Strong showing from Angul athletes across multiple weight categories and forms events.",
      },
      {
        date: "2024-12-05",
        title: "Sub-Junior National Wushu Championship",
        description: "Debut appearance for our sub-junior squad, gaining valuable competitive experience.",
      },
    ],
  },

  // Medals: fill in real results as they come in. Each entry needs
  // athlete, event, year, and medal ("gold" | "silver" | "bronze").
  medals: {
    state: [
      { athlete: "Athlete Name", event: "Taolu — Changquan", year: 2025, medal: "gold" },
      { athlete: "Athlete Name", event: "Sanda — 56kg", year: 2025, medal: "silver" },
      { athlete: "Athlete Name", event: "Taolu — Nanquan", year: 2024, medal: "bronze" },
    ],
    national: [
      { athlete: "Athlete Name", event: "Sanda — 60kg", year: 2025, medal: "gold" },
      { athlete: "Athlete Name", event: "Taolu — Daoshu", year: 2024, medal: "bronze" },
    ],
    international: [
      { athlete: "Athlete Name", event: "Asian Wushu Championship — Taolu", year: 2024, medal: "silver" },
    ],
  },

  people: {
    leadership: [
      // DEMO — replace names/photos
      { name: "President Name", role: "President", photo: null },
      { name: "Secretary Name", role: "Secretary", photo: null },
      { name: "Head Coach Name", role: "Head Coach", photo: null },
    ],
    athletes: [
      // DEMO — add/remove athletes as needed
      { name: "Athlete One", role: "Senior Athlete", photo: null },
      { name: "Athlete Two", role: "Senior Athlete", photo: null },
      { name: "Athlete Three", role: "Junior Athlete", photo: null },
      { name: "Athlete Four", role: "Junior Athlete", photo: null },
      { name: "Athlete Five", role: "Sub-Junior Athlete", photo: null },
      { name: "Athlete Six", role: "Sub-Junior Athlete", photo: null },
    ],
  },

  contact: {
    address: "Angul, Odisha, India", // placeholder — add full address later
    phone: "+91 00000 00000", // placeholder
    email: "info@wushuangul.org", // placeholder
    social: {
      facebook: "#",
      instagram: "#",
      youtube: "#",
    },
  },
};

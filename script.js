/* =========================================================
   EDIT YOUR CONTENT HERE — the whole site is built from this.
   Text fields that end in "html" (bio, note bodies) may contain HTML.
   ========================================================= */

const PROFILE = {
  name: "Ujjwal Singh",
  position: "Visual Designer",
  email: "singhujjwal110@gmail.com",
  phone: "+91 981134 6097",
  photo: "assets/profile.jpg",
  avatar: "assets/avatar.jpg",
  resume: "assets/resume.pdf",         // the PDF people download
  resumePreview: "assets/resume-preview.jpg",  // an image of the page, shown in the Resume window (works on every phone)
  bioHtml: [
    "I'm Ujjwal, a <b>visual designer</b> working as a <b>Graphic Designer at Snapdeal</b>, where I design festive sale campaigns and trend-led fashion category pages — from the Diwali Festival Sale to <b>Trendz</b>, which I led from research to live launch.",
    "I hold an <b>M.Des in Visual Communication</b> from Delhi Technological University and a <b>BFA in Applied Art</b> from College of Art, Delhi. I work across graphic design, branding, interaction design and visual storytelling, and my posters have won at <b>Typoday 2022</b> and the <b>D'source DIC-BHU SDGs</b> challenge.",
  ],
};

// Dock links (after the About / Notes icons). icon: github | linkedin | instagram | behance
const LINKS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ujjwalsingh0810/", icon: "linkedin" },
  { label: "Instagram", url: "https://www.instagram.com/credits1o1/", icon: "instagram" },
  { label: "Behance", url: "https://www.behance.net/ujjwalsingh08", icon: "behance" },
];

// Desktop items. x / y = position in % of the screen (desktop only — phones use a grid).
// name: short label under the desktop icon (the full title is shown inside the project window).
// type "project" (default) opens a project window; type "folder" opens a photo grid.
// thumb: image for the icon (if missing, a coloured tile with initials is shown using `color`).
// ratio: icon shape, e.g. "1/1", "4/3", "16/9", "3/4".
// seamless: true makes the project's images stack edge-to-edge with no gap.
// images can also include "youtube:VIDEO_ID|poster.jpg": a video card at that spot that opens the video on YouTube
// (poster is optional; YouTube's own thumbnail is used if it's left out).
// A list inside images, e.g. ["a.mp4", "b.mp4", "c.mp4"], puts those items side by side in one row (collage).
const PROJECTS = [
  {
    id: "snapdeal-sale-branding", name: "Sale Branding", title: "Snapdeal: Sale Branding", x: 24, y: 12,
    thumb: "assets/work/snapdeal/cover-thumb.jpg", ratio: "1381/1080",
    // Text from the Behance case study. A blank line (\n) starts a new paragraph.
    description:
      "A three-month design journey across three fashion-led sale campaigns for Snapdeal. Each sale had a different cultural moment, audience mindset and visual world, allowing me to explore how sale identities can feel distinctive while staying connected to fashion and the platform.\n" +
      "The case study covers the concept, visual direction, identity, key visuals and digital applications developed for each campaign—from initial exploration to final execution.\n" +
      "Three sales. Three fashion worlds. One evolving designer.",
    details: {
      "Client": "Snapdeal",
      "Project type": "Sale Branding, UI/UX, Web Design",
      "Software": "Photoshop, Illustrator, InDesign, Figma",
    },
    link: "https://www.behance.net/gallery/256288459/Snapdeal-Sale-Branding",
    images: Array.from({ length: 23 }, (_, i) => `assets/work/snapdeal/${String(i + 1).padStart(2, "0")}.${i + 1 === 21 ? "mp4" : "jpg"}`),
  },
  // ---- TODO: replace these placeholders with your real projects ----
  {
    id: "evolve-ather", name: "EVOLVE", title: "EVOLVE — Ather Community Branding", x: 27, y: 50,
    thumb: "assets/work/evolve/cover-thumb.jpg", ratio: "808/632",
    description:
      "The challenge set by Ather for Kyoorius Young Blood 2025 was to design a youth-led rider collective that transforms its users into a connected tribe. We asked ourselves how to make electric mobility not just smart, but socially exciting and culturally relevant for Gen Z. EVOLVE is our answer — a youth-driven electric community that blends bold design with real-world experiences. It’s not just about scooters; it’s about a lifestyle that celebrates progress, connection, and shared energy. Through dynamic branding and activation campaigns that live both outdoors and digitally, EVOLVE turns everyday rides into expressions of identity, belonging, and change — making sustainability feel cool, collective, and full of motion.",
    details: {
      "Brief": "Ather × Kyoorius Young Blood 2025",
      "Project type": "Advertising, Branding, Graphic Design",
      "Software": "Illustrator, Photoshop, After Effects, Figma",
    },
    link: "https://www.behance.net/gallery/237287685/EVOLVE-Ather-Community-Branding",
    images: [
      "assets/work/evolve/01.mp4",
      "assets/work/evolve/02.png",
      "assets/work/evolve/03.png",
      "assets/work/evolve/04.png",
      "assets/work/evolve/05.png",
      "assets/work/evolve/06.mp4",
      "assets/work/evolve/07.png",
      "assets/work/evolve/08.png",
      "assets/work/evolve/09.mp4",
      "assets/work/evolve/10.png",
      "assets/work/evolve/11.png",
      "assets/work/evolve/12.png",
      "assets/work/evolve/13.png",
      "assets/work/evolve/14.png",
      "assets/work/evolve/15.png",
      "assets/work/evolve/16.mp4",
      "assets/work/evolve/17.png",
      "assets/work/evolve/18.png",
      "assets/work/evolve/19.png",
      "assets/work/evolve/20.png",
      "assets/work/evolve/21.png",
      "assets/work/evolve/22.png",
      "assets/work/evolve/23.mp4",
      "assets/work/evolve/24.png",
      "assets/work/evolve/25.png",
      "assets/work/evolve/26.png",
      "assets/work/evolve/27.png",
      "assets/work/evolve/28.mp4",
    ],
  },
  {
    id: "snapdeal-growing-collection", name: "The Growing Collection", title: "Snapdeal: The Growing Collection", x: 15, y: 68,
    thumb: "assets/work/snapdeal-growing/cover-thumb.jpg", ratio: "808/632",
    description:
      "This project brings together my best work at Snapdeal, showing what I contributed, how I think as a designer, and how each task helped me grow. It reflects my journey creating visuals for the app, website, and campaigns — and it will keep expanding as I continue learning and adding new work.",
    details: {
      "Client": "Snapdeal",
      "Project type": "Advertising, Graphic Design, Web Design",
      "Software": "Photoshop, Adobe XD, Illustrator",
    },
    link: "https://www.behance.net/gallery/239112777/Snapdeal-The-Growing-Collection",
    images: [
      "assets/work/snapdeal-growing/01.jpg",
      "assets/work/snapdeal-growing/02.jpg",
      "assets/work/snapdeal-growing/03.gif",
      "assets/work/snapdeal-growing/04.jpg",
      "assets/work/snapdeal-growing/05.jpg",
      "assets/work/snapdeal-growing/06.jpg",
      "assets/work/snapdeal-growing/07.jpg",
      "assets/work/snapdeal-growing/08.jpg",
      "assets/work/snapdeal-growing/09.gif",
      "assets/work/snapdeal-growing/10.jpg",
      "assets/work/snapdeal-growing/11.jpg",
      "assets/work/snapdeal-growing/12.jpg",
      "assets/work/snapdeal-growing/13.gif",
      "assets/work/snapdeal-growing/14.jpg",
      "assets/work/snapdeal-growing/15.jpg",
      "assets/work/snapdeal-growing/16.jpg",
      "assets/work/snapdeal-growing/17.gif",
      "assets/work/snapdeal-growing/18.mp4",
      "assets/work/snapdeal-growing/19.jpg",
      "assets/work/snapdeal-growing/20.jpg",
      "assets/work/snapdeal-growing/21.mp4",
      "assets/work/snapdeal-growing/22.mp4",
      "assets/work/snapdeal-growing/23.jpg",
      "assets/work/snapdeal-growing/24.jpg",
      "assets/work/snapdeal-growing/25.mp4",
      "assets/work/snapdeal-growing/26.jpg",
    ],
  },
  {
    id: "jim-beam-vibe", name: "Jim Beam Vibe", title: "Jim Beam Vibe — Non Alcoholic Drink", x: 65, y: 8,
    thumb: "assets/work/jim-beam-vibe/thumb-smoked-vanilla.jpg", ratio: "16/9",
    description:
      "The challenge set by Jim Beam was to reimagine the brand as a credible non-alcoholic offering for the new generation embracing a sober-curious lifestyle. We asked ourselves how to create a product that speaks to their values of authenticity, creativity, and social connection. For us, it was not just about removing alcohol but about offering a product that enhances social experiences and allows people to live with confidence and playfulness. Jim Beam Vibe offers bold, flavorful mocktails that stay true to Jim Beam’s craftsmanship, designed for Gen Z, who value mindful living and want to enjoy social moments without alcohol. It’s a celebration of confidence, creativity, and living in the moment, crafted to connect with those who want to enjoy life’s moments without compromise.",
    details: {
      "Brief": "Suntory Global Spirits × D&AD New Blood Awards 2025",
      "Project type": "Branding, Graphic Design, Packaging",
      "Software": "Photoshop, Illustrator",
    },
    link: "https://www.behance.net/gallery/225072411/Jim-Beam-Vibe-Non-Alcoholic-Drink",
    seamless: true,                             // images stack with no gap between them
    images: [
      "assets/work/jim-beam-vibe/01.jpg",
      "assets/work/jim-beam-vibe/02.jpg",
      "assets/work/jim-beam-vibe/03.jpg",
      "assets/work/jim-beam-vibe/04.jpg",
      "assets/work/jim-beam-vibe/05.jpg",
      "assets/work/jim-beam-vibe/06.jpg",
      "assets/work/jim-beam-vibe/07.jpg",
      "assets/work/jim-beam-vibe/08.jpg",
      "assets/work/jim-beam-vibe/09.jpg",
      "assets/work/jim-beam-vibe/10.jpg",
      "assets/work/jim-beam-vibe/11.jpg",
      "assets/work/jim-beam-vibe/12.jpg",
      "assets/work/jim-beam-vibe/13.jpg",
      "assets/work/jim-beam-vibe/14.jpg",
      "assets/work/jim-beam-vibe/15.jpg",
      "assets/work/jim-beam-vibe/16.jpg",
      "assets/work/jim-beam-vibe/17.jpg",
      "assets/work/jim-beam-vibe/18.jpg",
      "assets/work/jim-beam-vibe/19.jpg",
      "assets/work/jim-beam-vibe/20.jpg",
      "assets/work/jim-beam-vibe/21.jpg",
      "assets/work/jim-beam-vibe/22.jpg",
      "assets/work/jim-beam-vibe/23.jpg",
      "assets/work/jim-beam-vibe/24.jpg",
    ],
  },
  {
    id: "moxies-angle", name: "Moxie's Angle", title: "Moxie's Angle — Sampler Packaging", x: 81, y: 20,
    thumb: "assets/work/moxie/thumb-moxie.jpg", ratio: "16/9",
    description:
      "A packaging that stays with you beyond product that reminding you of your strength, your style and most important in what you stand for, because we know hair is everything.",
    details: {
      "Brief": "Moxie Beauty — Shampoo Sampler Packaging",
      "Project type": "Packaging, Graphic Design, Interaction Design",
      "Software": "Photoshop, Illustrator, Figma",
    },
    link: "https://www.behance.net/gallery/212308829/Moxies-Angle-Sampler-Packaging-Moxie-Beauty",
    seamless: true,                             // images stack with no gap between them
    images: [
      "assets/work/moxie/01.jpg",
      "assets/work/moxie/02.jpg",
      "assets/work/moxie/03.jpg",
      "assets/work/moxie/04.jpg",
      "assets/work/moxie/05.jpg",
      "assets/work/moxie/06.jpg",
      "assets/work/moxie/07.jpg",
      "assets/work/moxie/08.jpg",
      "assets/work/moxie/09.jpg",
      "assets/work/moxie/10.jpg",
      "assets/work/moxie/11.jpg",
      "assets/work/moxie/12.jpg",
    ],
  },
  {
    id: "gallery", title: "Gallery", type: "folder", x: 71, y: 40,
    description: "Photographs from the ghats of Varanasi and Pushkar, Rajasthan.",
    // each inner list is shown as its own block: Varanasi first, then Pushkar
    images: [
      Array.from({ length: 11 }, (_, i) => `assets/work/gallery/varanasi/${String(i + 1).padStart(2, "0")}.jpg`),
      Array.from({ length: 14 }, (_, i) => `assets/work/gallery/pushkar/${String(i + 1).padStart(2, "0")}.jpg`),
    ],
  },
  {
    id: "indian-coffee-house", name: "ICH Journey", title: "The Journey of Indian Coffee House: Animation", x: 84, y: 59,
    thumb: "assets/work/indian-coffee-house/thumb-ich.jpg", ratio: "16/9",
    description:
      "Dive into the incredible story of the Indian Coffee House, a symbol of India’s cultural and political heritage. This animation takes you on a journey starting from its origins in the 1940s under British rule to its transformation into a workers' cooperative in 1957.\n" +
      "Discover how Indian Coffee House became a hub for intellectual discussions, freedom movements, and political ideas, hosting legends like Jawaharlal Nehru, Subhas Chandra Bose, and many more. As we transition into the modern era, see how ICH is rebranding itself for Gen Z, blending tradition with innovation to remain relevant for future generations.\n" +
      "Through a stunning monochromatic visual style, with tones of coffee-brown and light grey evoking nostalgia, the animation transitions into vibrant colors to symbolize ICH's bright future. The simple and conversational voiceover ensures that history is accessible and engaging for everyone, especially the youth.",
    details: {
      "Project type": "Animation, Motion Graphics, Graphic Design",
      "Software": "Illustrator, After Effects, Premiere Pro",
    },
    link: "https://www.behance.net/gallery/214364175/The-Journey-of-Indian-Coffee-House-Animation",
    images: [
      "assets/work/indian-coffee-house/01.jpg",
      "assets/work/indian-coffee-house/02.jpg",
      "youtube:m58ujZu7Ptk|assets/work/indian-coffee-house/video-poster.jpg",
      "assets/work/indian-coffee-house/03.jpg",
      "assets/work/indian-coffee-house/04.jpg",
      "assets/work/indian-coffee-house/05.jpg",
      "assets/work/indian-coffee-house/06.jpg",
      "assets/work/indian-coffee-house/07.jpg",
      "assets/work/indian-coffee-house/08.jpg",
      // collage: 3 clips side by side, then 2
      ["assets/work/indian-coffee-house/09.mp4", "assets/work/indian-coffee-house/10.mp4", "assets/work/indian-coffee-house/11.mp4"],
      ["assets/work/indian-coffee-house/12.mp4", "assets/work/indian-coffee-house/13.mp4"],
      "assets/work/indian-coffee-house/14.jpg",
    ],
  },
  {
    id: "know-your-surroundings", name: "Know Your Surroundings", title: "Know Your Surroundings — Board Game for Kids", x: 68, y: 70,
    thumb: "assets/work/know-your-surroundings/thumb-kys-22.jpg", ratio: "1400/976",
    description: "“Know Your Surroundings” is a board game designed to communicate effectively with kids aged 10–12 years, educating them about socially relevant topics like recognizing good and bad touch. The objective is to create an engaging and fun experience for children while providing important education on these sensitive issues.",
    details: {
      "Project type": "Game Design, Graphic Design, Visualization",
      "Software": "Illustrator, Photoshop",
    },
    link: "https://www.behance.net/gallery/199577897/Know-Your-Surroundings-Board-Game-for-Kids",
    seamless: true,
    images: Array.from({ length: 23 }, (_, i) => `assets/work/know-your-surroundings/${String(i + 1).padStart(2, "0")}.jpg`),
  },
];

// The Notes app (dock). One note can be a link (e.g. your resume).
// Desktop widget (macOS-style): 4 of the images at a time; the Shuffle button deals 4 others.
// x / y = position in % of the screen (desktop only — on phones it sits at the top of the home screen).
const WIDGET = {
  title: "Vector Portraits",
  subtitle: "Illustrations",
  x: 2, y: 5,
  autoShuffle: 20,                      // seconds without a Shuffle click before it shuffles by itself (0 = off)
  link: "https://www.behance.net/gallery/115313415/VECTOR-PORTRAITS",
  images: Array.from({ length: 14 }, (_, i) => `assets/work/vector-portraits/${String(i + 1).padStart(2, "0")}.jpg`),
};

const NOTES = [
  {
    title: "Experience", date: "5 December 2026 at 10:00 PM", preview: "Snapdeal, Wishbox, Thumbpin…",
    bodyHtml: `
      <h3>Experience</h3>
      <p class="role"><b class="company">Snapdeal Pvt. Ltd.</b><span class="position">Graphic Designer</span><span class="muted">E-Commerce Platform · July 2025 – Present</span></p>
      <ul class="dots">
        <li>Designed category pages for Kids, Beauty and Women's Fashion for the Diwali Festival Sale, with multiple creatives live for over 5 months.</li>
        <li>Designed trend-focused fashion category pages for Snaptastic, aligned with modern, Gen Z aesthetics.</li>
        <li>Led the design of Trendz — from benchmarking and research to final live execution.</li>
        <li>Designed internal campaign creatives and standees for Snapdeal's “Ab Ki Baar 50 Lakh Paar” initiative.</li>
        <li>Streamlined daily design work using AI-assisted and technical tools.</li>
      </ul>
      <p class="role"><b class="company">Wishbox Communications Pvt. Ltd.</b><span class="position">Graphic Design Intern</span><span class="muted">Design Studio · January 2025 – May 2025</span></p>
      <ul class="dots">
        <li>Designed social media creatives and print collaterals for FMCG and café brands.</li>
        <li>Supported branding and promotional campaigns with visual identity assets and marketing creatives.</li>
      </ul>
      <p class="role"><b class="company">Thumbpin Pvt. Ltd.</b><span class="position">Graphic Design Intern</span><span class="muted">Advertising Agency · June 2022 – November 2022</span></p>
      <ul class="dots">
        <li>Designed promotional creatives and social media content to strengthen brand communication.</li>
        <li>Developed website visuals and marketing templates for a more consistent look.</li>
      </ul>
      <h3>Leadership</h3>
      <ul class="dots">
        <li>Conceptualised and developed the branding for the DTU Design Degree Show 2024.</li>
        <li>Designed branding for CCDR, CoEDRR and NCEET with DTU and Central Government initiatives.</li>
        <li>Redesigned the brand identity for DTU Innovation &amp; Incubation Foundation (DTU-IIF).</li>
        <li>Revamped the visual identity for NIELIT University.</li>
      </ul>
      <h3>Education</h3>
      <p class="role"><b class="company">Delhi Technological University</b><span class="position">M.Des, Visual Communication</span><span class="muted">July 2023 – June 2025 · 8.7 CGPA</span></p>
      <p class="role"><b class="company">College of Art, Delhi</b><span class="position">BFA, Applied Art</span><span class="muted">July 2018 – June 2022 · 76.8%</span></p>`,
  },
  {
    title: "About", date: "5 December 2026 at 10:00 PM", preview: "Hello there…", active: true,
    bodyHtml: `
      <h3>Hello!</h3>
      <p>I'm Ujjwal, a visual designer from New Delhi — currently a Graphic Designer at Snapdeal, with an M.Des in Visual Communication from Delhi Technological University.</p>
      <h3>What I Do</h3>
      <ul><li>Graphic Design</li><li>Interaction Design</li><li>Visual Storytelling</li><li>Typography</li><li>User-Centered Design</li><li>Information Architecture</li><li>Wireframing &amp; Prototyping</li><li>Design Thinking</li><li>User Research</li></ul>
      <h3>Recognitions</h3>
      <p><b>Typoday 2022</b> — Poster Design Competition Winner<br><span class="muted">September 2022</span></p>
      <p><b>D'source DIC-BHU SDGs</b> — Poster Design Challenge Winner<br><span class="muted">January 2024</span></p>
      <p><b>IFP – Indian Film Festival</b> — Nominated, 50-Hours Design Challenge<br><span class="muted">August 2024</span></p>
      <h3>Tools</h3>
      <ul><li>Adobe Illustrator</li><li>Adobe Photoshop</li><li>Adobe InDesign</li><li>Adobe After Effects</li><li>Adobe Premiere Pro</li><li>Adobe XD</li><li>Figma</li></ul>`,
  },
  { title: "Resume", href: PROFILE.resume },
];

function placeholder(id, title, x, y, color, ratio) {
  return {
    id, title, x, y, color, ratio,
    description: "Placeholder — describe the project: what it is, who it was for, and what you did.",
    details: { "Client": "Client name", "Project type": "e.g. Branding, Packaging", "Software": "e.g. Illustrator, Photoshop" },
    link: "",
    images: [],
  };
}

/* =========================================================
   Engine (no need to edit below)
   ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isMobile = () => window.matchMedia("(max-width: 700px)").matches;
const desktop = $("#desktop");
const DOCK_H = () => (isMobile() ? 88 : 96);

const ICONS = {
  shuffle: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>`,
  folder: `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M4 12a6 6 0 0 1 6-6h24l8 8h48a6 6 0 0 1 6 6v6H4z" fill="#4aa8ea"/><rect x="4" y="18" width="92" height="58" rx="6" fill="#7cc6f7"/><rect x="4" y="18" width="92" height="4" rx="2" fill="#a9dafb"/></svg>`,
  download: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>`,
  notes: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#fff"/><path d="M0 13A13 13 0 0 1 13 0h34a13 13 0 0 1 13 13v6H0z" fill="#f7c843"/><path d="M8 30h44M8 39h44M8 48h44" stroke="#d6d6d6" stroke-width="1.5"/><rect x=".5" y=".5" width="59" height="59" rx="12.5" fill="none" stroke="#0000001a"/></svg>`,
  github: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#181717"/><path transform="translate(12 12) scale(1.5)" fill="#fff" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#0a66c2"/><path fill="#fff" d="M15 24h7v22h-7zM18.5 13a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM26 24h6.7v3h.1c.9-1.8 3.2-3.6 6.6-3.6 7 0 8.3 4.6 8.3 10.6V46h-7V35.4c0-2.5 0-5.8-3.5-5.8s-4.1 2.8-4.1 5.6V46h-7z"/></svg>`,
  instagram: `<svg viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="ig" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285aeb"/></radialGradient></defs><rect width="60" height="60" rx="13" fill="url(#ig)"/><rect x="14" y="14" width="32" height="32" rx="9" fill="none" stroke="#fff" stroke-width="3.5"/><circle cx="30" cy="30" r="7.5" fill="none" stroke="#fff" stroke-width="3.5"/><circle cx="39.5" cy="20.5" r="2.2" fill="#fff"/></svg>`,
  behance: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#1769ff"/><text x="30" y="39" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="24" fill="#fff">Bē</text></svg>`,
  arrow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>`,
};

/* ---------- Window manager ---------- */
const wins = new Map();
let zTop = 10;
let cascade = 0;

function focusWin(el) {
  el.style.zIndex = ++zTop;
  document.querySelectorAll(".win.active").forEach((w) => w !== el && w.classList.remove("active"));
  el.classList.add("active");
}

function updateState() {
  const open = [...wins.values()].filter((w) => !w.el.classList.contains("minimized"));
  desktop.classList.toggle("has-window", open.length > 0);
  document.querySelectorAll(".dock-item[data-win]").forEach((d) => d.classList.toggle("running", wins.has(d.dataset.win)));
}

function openWin(id, { title, width = 980, height = 640, html, cls = "", x, y, onMount }) {
  const existing = wins.get(id);
  if (existing) { existing.el.classList.remove("minimized"); focusWin(existing.el); updateState(); return existing.el; }

  const el = document.createElement("section");
  el.className = `win ${cls}`;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", title || id);
  el.innerHTML = `
    <header class="win-bar">
      <div class="traffic">
        <button class="tl close" aria-label="Close">×</button>
        <button class="tl min" aria-label="Minimize">–</button>
        <button class="tl max" aria-label="Zoom">+</button>
      </div>
      <span class="win-title">${esc(title)}</span>
    </header>
    <div class="win-body">${html}</div>`;

  const w = Math.min(width, innerWidth - 40);
  const h = Math.min(height, innerHeight - DOCK_H() - 40);
  const off = (cascade++ % 5) * 26;
  el.style.width = w + "px";
  el.style.height = h + "px";
  el.style.left = (x ?? Math.max(20, (innerWidth - w) / 2 - 52 + off)) + "px";
  el.style.top = (y ?? Math.max(20, (innerHeight - DOCK_H() - h) / 2 - 26 + off)) + "px";

  $("#windows").appendChild(el);
  wins.set(id, { el });
  focusWin(el);
  updateState();

  el.addEventListener("pointerdown", () => focusWin(el));
  $(".close", el).addEventListener("click", () => closeWin(id));
  $(".min", el).addEventListener("click", () => { el.classList.add("minimized"); el.classList.remove("active"); updateState(); });
  $(".max", el).addEventListener("click", () => el.classList.toggle("maximized"));
  makeWindowDraggable(el);
  onMount?.(el);
  return el;
}

function closeWin(id) {
  const w = wins.get(id);
  if (!w) return;
  wins.delete(id);
  w.el.classList.add("closing");
  setTimeout(() => w.el.remove(), 200);
  updateState();
}

function makeWindowDraggable(el) {
  const bar = $(".win-bar", el);
  let start = null;
  bar.addEventListener("dblclick", (e) => { if (!e.target.closest(".tl")) el.classList.toggle("maximized"); });
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".tl") || isMobile() || el.classList.contains("maximized") || e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop };
    el.classList.add("dragging");
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener("pointermove", (e) => {
    if (!start) return;
    const left = Math.max(-el.offsetWidth + 120, Math.min(innerWidth - 120, start.left + e.clientX - start.x));
    const top = Math.max(0, Math.min(innerHeight - 60, start.top + e.clientY - start.y));
    el.style.left = left + "px";
    el.style.top = top + "px";
  });
  const stop = () => { start = null; el.classList.remove("dragging"); };
  bar.addEventListener("pointerup", stop);
  bar.addEventListener("pointercancel", stop);
}

/* ---------- Window contents ---------- */
// Details (+ Behance link) for a folder window; same look as a project's details.
function folderMeta(p) {
  const rows = Object.entries(p.details || (p.year ? { Year: p.year } : {}))
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const link = p.link ? `<div><dt>Project in detail</dt><dd><a class="go" href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="Open full project">${ICONS.arrow}</a></dd></div>` : "";
  return rows || link ? `<dl class="meta">${rows}${link}</dl>` : "";
}

function openProject(p) {
  if (p.type === "folder") {
    // images can be one list, or a list of sets — each set gets its own block, in order
    const sets = Array.isArray(p.images[0]) ? p.images : [p.images];
    const imgs = p.images.length
      ? sets.map((set) => `<div class="masonry">${set.map((s) => media(s, p.title)).join("")}</div>`).join("")
      : `<div class="gallery-empty">No images yet — add them to <code>images</code> for “${esc(p.title)}” in script.js.</div>`;
    return openWin(`p:${p.id}`, {
      title: p.title,
      html: `<div class="proj">
        <h2>${esc(p.title)}</h2>
        <p class="proj-desc">${esc(p.description)}</p>
        ${folderMeta(p)}
        ${imgs}
      </div>`,
      onMount: lazyVideos,
    });
  }
  const meta = Object.entries(p.details || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const link = p.link ? `<div><dt>Project in detail</dt><dd><a class="go" href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="Open full project">${ICONS.arrow}</a></dd></div>` : "";
  const gallery = p.images.length
    ? p.images.map((s) => (Array.isArray(s)
      ? `<div class="row">${s.map((x) => media(x, p.title)).join("")}</div>`
      : media(s, p.title))).join("")
    : `<div class="gallery-empty">No images yet — add them to <code>images</code> for “${esc(p.title)}” in script.js.</div>`;
  openWin(`p:${p.id}`, {
    title: p.title,
    html: `<article class="proj">
      <h2>${esc(p.title)}</h2>
      ${String(p.description).split(/\n+/).map((t) => `<p class="proj-desc">${esc(t)}</p>`).join("")}
      <dl class="meta">${meta}${link}</dl>
      <div class="gallery${p.seamless ? " seamless" : ""}">${gallery}</div>
    </article>`,
    onMount(win) { lazyVideos(win); fitRows(win); },
  });
}

// Collage rows: give each item a share of the row equal to its width/height, so every item
// in a row ends up the same height with nothing cropped.
function fitRows(win) {
  win.querySelectorAll(".gallery .row > img, .gallery .row > video").forEach((el) => {
    const fit = () => {
      const w = el.videoWidth || el.naturalWidth, h = el.videoHeight || el.naturalHeight;
      if (w && h) { el.style.aspectRatio = `${w} / ${h}`; el.style.flexGrow = w / h; }
    };
    el.addEventListener(el.tagName === "VIDEO" ? "loadedmetadata" : "load", fit);
    fit();
  });
}

// Images as <img>; .mp4 / .webm as silent looping videos (like GIFs, but far smaller);
// "youtube:ID" entries become a video card.
function media(src, alt = "") {
  const yt = String(src).match(/^youtube:([\w-]{6,})(?:\|(.+))?$/);
  if (yt) {
    // A poster that opens YouTube, rather than an inline player: some videos (e.g. with music
    // claims) refuse to play when embedded on other sites, and a link always works.
    const poster = yt[2] || `https://i.ytimg.com/vi/${yt[1]}/maxresdefault.jpg`;
    return `<a class="embed" href="https://www.youtube.com/watch?v=${yt[1]}" target="_blank" rel="noopener" aria-label="${esc(alt || "Play video")} on YouTube">
      <img src="${esc(poster)}" alt="" loading="lazy"><span class="play" aria-hidden="true"></span><span class="embed-note">Watch on YouTube</span></a>`;
  }
  return /\.(mp4|webm)$/i.test(src)
    ? `<video data-src="${esc(src)}" muted loop playsinline preload="none" aria-label="${esc(alt)}"></video>`
    : `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
}

// Load + play a video only while it's visible in its window; pause it when scrolled away.
function lazyVideos(win) {
  const vids = win.querySelectorAll("video[data-src]");
  if (!vids.length) return;
  const io = new IntersectionObserver((entries) => entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    } else v.pause();
  }), { root: win.querySelector(".win-body"), rootMargin: "300px 0px" });
  vids.forEach((v) => io.observe(v));
}

function openAbout() {
  const mail = PROFILE.email ? `<div class="about-row"><b>MAIL</b><a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></div>` : "";
  const phone = PROFILE.phone ? `<div class="about-row"><b>PHONE</b><a href="tel:${esc(PROFILE.phone.replace(/[^\d+]/g, ""))}">${esc(PROFILE.phone)}</a></div>` : "";
  openWin("about", {
    title: "", width: 500, height: 600,
    x: isMobile() ? 0 : Math.max(20, innerWidth / 2 - 560), y: isMobile() ? 0 : Math.max(20, innerHeight - DOCK_H() - 640),
    html: `<div class="about">
      <h2>About me</h2>
      <div class="about-top">
        <img class="about-photo" src="${esc(PROFILE.photo)}" alt="Photo of ${esc(PROFILE.name)}">
        <div class="about-rows">
          <div class="about-row"><b>NAME</b><span>${esc(PROFILE.name)}</span></div>
          <div class="about-row"><b>POSITION</b><span>${esc(PROFILE.position)}</span></div>
          ${mail}
          ${phone}
        </div>
      </div>
      <div class="about-bio">${PROFILE.bioHtml.map((p) => `<p>${p}</p>`).join("")}</div>
    </div>`,
  });
}

// Resume, shown like a document in macOS Preview, with Download and Open PDF buttons.
function openResume() {
  const file = PROFILE.resume;
  const name = `${PROFILE.name} Resume.pdf`;
  openWin("resume", {
    title: name, width: 820, height: 940, cls: "resume",
    html: `<div class="resume-bar">
        <span class="resume-name">${esc(name)}</span>
        <div class="resume-actions">
          <a class="resume-btn" href="${esc(file)}" target="_blank" rel="noopener">Open PDF</a>
          <a class="resume-btn primary" href="${esc(file)}" download="${esc(name.replace(/\s+/g, "-"))}">${ICONS.download}Download</a>
        </div>
      </div>
      <div class="resume-page">
        <a href="${esc(file)}" target="_blank" rel="noopener" aria-label="Open the resume PDF">
          <img src="${esc(PROFILE.resumePreview)}" alt="Resume of ${esc(PROFILE.name)}, ${esc(PROFILE.position)}">
        </a>
      </div>`,
  });
}

function openNotes() {
  const startIdx = Math.max(0, NOTES.findIndex((n) => n.active));
  openWin("notes", {
    title: "Notes", width: 760, height: 580, cls: "notes",
    html: `<aside class="notes-list">${NOTES.map((n, i) => n.href
        ? `<a class="note-item link" href="${esc(n.href)}" target="_blank" rel="noopener"${n.href === PROFILE.resume ? " data-resume" : ""}>${esc(n.title).toUpperCase()}</a>`
        : `<button class="note-item" data-i="${i}"><strong>${esc(n.title)}</strong><small>${esc(n.date.split(" at ")[0])} <span>${esc(n.preview)}</span></small></button>`
      ).join("")}</aside>
      <div class="note-view"></div>`,
    onMount(el) {
      const show = (i) => {
        el.querySelectorAll(".note-item[data-i]").forEach((b) => b.classList.toggle("active", +b.dataset.i === i));
        $(".note-view", el).innerHTML = `<p class="note-date">${esc(NOTES[i].date)}</p>${NOTES[i].bodyHtml}`;
        $(".note-view", el).scrollTop = 0;
      };
      el.querySelectorAll(".note-item[data-i]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
      // the Resume note opens the resume in its own window (with Download) instead of a new tab
      el.querySelectorAll("[data-resume]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openResume(); }));
      show(NOTES[startIdx].href ? 0 : startIdx);
    },
  });
}

/* ---------- Desktop icons ---------- */
function initials(t) {
  const num = t.match(/\d+$/);                       // "Project 03" -> "03"
  return num ? num[0] : t.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function renderIcons() {
  const wrap = $("#icons");
  wrap.innerHTML = PROJECTS.map((p, i) => {
    let thumb;
    if (p.type === "folder") thumb = `<span class="thumb folder">${ICONS.folder}</span>`;
    else if (p.thumb) thumb = `<span class="thumb" style="--ar:${esc(p.ratio || "4/3")}"><img src="${esc(p.thumb)}" alt=""></span>`;
    else thumb = `<span class="thumb placeholder" style="--ar:${esc(p.ratio || "4/3")}; --c:${esc(p.color || "#888")}">${esc(initials(p.title))}</span>`;
    return `<button class="icon" data-i="${i}" style="left:${p.x}%; top:${p.y}%; animation-delay:${0.35 + i * 0.06}s">
      <span class="thumb-wrap">${thumb}</span><span class="label">${esc(p.name || p.title)}</span></button>`;
  }).join("");

  let z = 1;
  wrap.querySelectorAll(".icon").forEach((el) => {
    const p = PROJECTS[+el.dataset.i];
    let start = null, dragged = false;

    el.addEventListener("pointerdown", (e) => {
      if (isMobile() || e.button !== 0) return;
      start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop, moved: false };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!start.moved && Math.hypot(dx, dy) < 5) return;
      if (!start.moved) { start.moved = true; el.classList.add("dragging"); el.style.zIndex = ++z; }
      el.style.left = Math.max(0, Math.min(wrap.clientWidth - el.offsetWidth, start.left + dx)) + "px";
      el.style.top = Math.max(0, Math.min(wrap.clientHeight - el.offsetHeight, start.top + dy)) + "px";
    });
    const end = () => { if (start?.moved) dragged = true; start = null; el.classList.remove("dragging"); };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("click", () => {
      if (dragged) { dragged = false; return; }           // a drag is not a click
      wrap.querySelectorAll(".icon.selected").forEach((o) => o.classList.remove("selected"));
      el.classList.add("selected");
      openProject(p);
    });
  });

  // clicking empty desktop clears the selection
  desktop.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".icon, .win")) wrap.querySelectorAll(".icon.selected").forEach((o) => o.classList.remove("selected"));
  });
}

/* ---------- Desktop widget ---------- */
function renderWidget() {
  const W = WIDGET;
  if (!W?.images?.length) return;
  const pick = (exclude = []) => {
    const pool = W.images.filter((s) => !exclude.includes(s));
    return [...(pool.length >= 4 ? pool : W.images)].sort(() => Math.random() - 0.5).slice(0, 4);
  };
  let shown = pick();
  const wrap = $("#icons");
  const el = document.createElement("section");
  el.className = "widget";
  el.setAttribute("aria-label", `${W.title} widget`);
  el.style.left = W.x + "%";
  el.style.top = W.y + "%";
  el.innerHTML = `
    <div class="widget-grid" aria-live="polite">
      ${shown.map((s) => `<a class="widget-ph" href="${esc(W.link)}" target="_blank" rel="noopener"><img src="${esc(s)}" alt="${esc(W.title)}" draggable="false"></a>`).join("")}
    </div>
    <div class="widget-foot">
      <div class="widget-text"><b>${esc(W.title)}</b><span>${esc(W.subtitle || "")}</span></div>
      <button class="widget-shuffle" type="button">${ICONS.shuffle}Shuffle</button>
    </div>`;
  wrap.prepend(el);

  // Shuffle: load the next four, then flip the photos over one after another.
  const btn = $(".widget-shuffle", el);
  const imgs = [...el.querySelectorAll(".widget-ph img")];
  let busy = false;
  const shuffle = async () => {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    shown = pick(shown);
    await Promise.all(shown.map((s) => { const im = new Image(); im.src = s; return im.decode().catch(() => {}); }));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    await Promise.all(imgs.map((img, i) => new Promise((done) => {
      if (calm) { img.src = shown[i]; return done(); }
      setTimeout(() => {
        img.animate([{ transform: "none", opacity: 1 }, { transform: "scale(.8) rotate(-8deg)", opacity: 0 }],
          { duration: 160, easing: "ease-in", fill: "forwards" }).onfinish = () => {
          img.src = shown[i];
          img.animate([{ transform: "scale(.8) rotate(8deg)", opacity: 0 }, { transform: "none", opacity: 1 }],
            { duration: 260, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "forwards" }).onfinish = done;
        };
      }, i * 70);
    })));
    btn.disabled = false;
    busy = false;
  };

  // Auto-shuffle: if nobody presses Shuffle for W.autoShuffle seconds, deal a new four by itself.
  // Pressing Shuffle restarts the countdown; it waits while the mouse is over the widget or the tab is hidden.
  let timer, hovering = false;
  const restart = () => {
    clearTimeout(timer);
    if (W.autoShuffle > 0) timer = setTimeout(auto, W.autoShuffle * 1000);
  };
  const auto = async () => {
    if (!hovering && !document.hidden) await shuffle();
    restart();
  };
  el.addEventListener("pointerenter", () => { hovering = true; });
  el.addEventListener("pointerleave", () => { hovering = false; });
  btn.addEventListener("click", () => { shuffle(); restart(); });
  restart();

  // Drag it around the desktop like the icons (not on phones); a drag doesn't open a photo.
  let start = null, dragged = false;
  el.addEventListener("pointerdown", (e) => {
    if (isMobile() || e.button !== 0 || e.target.closest(".widget-shuffle")) return;
    start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop, moved: false };
  });
  el.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 5) return;
    // grab the pointer only once it's really a drag, so a plain click still reaches the photo link
    if (!start.moved) { start.moved = true; el.setPointerCapture(e.pointerId); }
    el.classList.add("dragging");
    el.style.left = Math.max(0, Math.min(wrap.clientWidth - el.offsetWidth, start.left + dx)) + "px";
    el.style.top = Math.max(0, Math.min(wrap.clientHeight - el.offsetHeight, start.top + dy)) + "px";
  });
  // the flag only needs to swallow the click that ends this drag, so clear it right after
  const end = () => { if (start?.moved) { dragged = true; setTimeout(() => { dragged = false; }, 0); } start = null; el.classList.remove("dragging"); };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
  el.addEventListener("click", (e) => { if (dragged) e.preventDefault(); }, true);

  // Click to enlarge (a little); click outside or press Esc to shrink back. While it's small, a click on a
  // photo only enlarges the widget; once it's enlarged, a photo click opens the project on Behance.
  // The Shuffle button enlarges it too, and shuffles as usual.
  const setOpen = (on) => el.classList.toggle("expanded", on);
  el.addEventListener("click", (e) => {
    if (isMobile() || dragged) return;
    if (e.target.closest(".widget-shuffle")) return setOpen(true);
    if (!el.classList.contains("expanded")) { e.preventDefault(); setOpen(true); }
  });
  document.addEventListener("pointerdown", (e) => { if (!el.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* ---------- Dock ---------- */
function renderDock() {
  const dock = $("#dock");
  const item = (inner, label, attrs) => `<${attrs.href ? "a" : "button"} class="dock-item" aria-label="${esc(label)}" ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(" ")}>${inner}<span class="dock-tip">${esc(label)}</span></${attrs.href ? "a" : "button"}>`;
  dock.innerHTML =
    item(`<span class="dock-avatar"><span class="face"><img src="${esc(PROFILE.avatar)}" alt=""><img class="back" src="${esc(PROFILE.avatar)}" alt=""></span></span>`, "About Me", { "data-win": "about" }) +
    item(ICONS.notes, "Notes", { "data-win": "notes" }) +
    `<span class="dock-sep" aria-hidden="true"></span>` +
    LINKS.map((l) => item(ICONS[l.icon] || "", l.label, { href: l.url, target: "_blank", rel: "noopener" })).join("");

  dock.querySelectorAll(".dock-item[data-win]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.win;
    if (!wins.has(id)) { b.classList.remove("bounce"); void b.offsetWidth; b.classList.add("bounce"); }
    id === "about" ? openAbout() : openNotes();
  }));
}

/* ---------- Keyboard ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const active = [...wins.entries()].find(([, w]) => w.el.classList.contains("active"));
  if (active) closeWin(active[0]);
});

/* ---------- Live wallpaper ---------- */
// The wallpaper drifts opposite to the mouse (eased, like a parallax live desktop) and, all the time,
// floats slowly up and down — small and smooth enough not to distract.
function liveWallpaper() {
  const wp = $("#wallpaper");
  if (!wp || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const MAX = 30;                       // how far it follows the mouse, in px, each way
  const BOB_PX = 8, BOB_PERIOD = 6000;  // float: 8px up and down, one full cycle every 6 seconds
  let tx = 0, ty = 0, x = 0, y = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    tx = -(e.clientX / innerWidth - 0.5) * 2 * MAX;
    ty = -(e.clientY / innerHeight - 0.5) * 2 * MAX;
  });
  document.addEventListener("mouseleave", () => { tx = 0; ty = 0; });
  const frame = (t) => {
    x += (tx - x) * 0.06;               // ease towards the target
    y += (ty - y) * 0.06;
    const bob = Math.sin((t / BOB_PERIOD) * Math.PI * 2) * BOB_PX;     // gentle up-and-down float
    wp.style.transform = `translate3d(${x.toFixed(2)}px, ${(y + bob).toFixed(2)}px, 0)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

renderIcons();
renderWidget();
renderDock();
liveWallpaper();

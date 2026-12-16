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

// Subject line filled in when someone presses "Send Email" on the Contact card.
const CONTACT_SUBJECT = "Hello from your portfolio";

// Lock screen: the first thing visitors see on a computer (once per visit; add ?lock to the address to see it
// again). The US logo animation plays, then your name (PROFILE.name) rises in with a line on each side.
// messages are typed one after the other in the pill under your photo. A click or any key opens the desktop.
// logo: the animation as a sprite sheet — `frames` pictures of w × h, `cols` per row, played at `fps`; it stops
// on the last one. (Made from LOGOMARK_1.gif: background cut out, played up to the solid orange logo.)
const LOCK_SCREEN = {
  logo: { sprite: "assets/logo/us-logo-animation.png", frames: 67, cols: 10, w: 232, h: 338, fps: 25 },
  left: "Visual Designer",
  right: "Based in New Delhi, India",
  messages: ["Hey there!", "Click anywhere to enter"],
};

// Desktop items. x / y = position in % of the screen (desktop only — phones use a grid).
// name: short label under the desktop icon (the full title is shown inside the project window).
// type "project" (default) opens a project window; type "folder" opens a photo grid.
// thumb: image for the icon (if missing, a coloured tile with initials is shown using `color`).
// ratio: icon shape, e.g. "1/1", "4/3", "16/9", "3/4".
// seamless: true makes the project's images stack edge-to-edge with no gap.
// images can also include "youtube:VIDEO_ID|poster.jpg": a video card at that spot that opens the video on YouTube
// (poster is optional; YouTube's own thumbnail is used if it's left out).
// A list inside images, e.g. ["a.mp4", "b.mp4", "c.mp4"], puts those items side by side in one row (collage).
// For a folder, images can be named sets — [{ name: "Varanasi", images: [...] }, ...] — shown one after another,
// each with its own item in the window's sidebar.
const PROJECTS = [
  {
    id: "snapdeal-sale-branding", name: "Sale Branding", title: "Snapdeal: Sale Branding", x: 65, y: 12,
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
    seamless: true,                             // images stack with no gap between them
    images: Array.from({ length: 23 }, (_, i) => `assets/work/snapdeal/${String(i + 1).padStart(2, "0")}.${i + 1 === 21 ? "mp4" : "jpg"}`),
  },
  // ---- TODO: replace these placeholders with your real projects ----
  {
    id: "evolve-ather", name: "EVOLVE", title: "EVOLVE — Ather Community Branding", x: 75, y: 28,
    thumb: "assets/work/evolve/cover-thumb.jpg", ratio: "808/632",
    description:
      "The challenge set by Ather for Kyoorius Young Blood 2025 was to design a youth-led rider collective that transforms its users into a connected tribe. We asked ourselves how to make electric mobility not just smart, but socially exciting and culturally relevant for Gen Z. EVOLVE is our answer — a youth-driven electric community that blends bold design with real-world experiences. It’s not just about scooters; it’s about a lifestyle that celebrates progress, connection, and shared energy. Through dynamic branding and activation campaigns that live both outdoors and digitally, EVOLVE turns everyday rides into expressions of identity, belonging, and change — making sustainability feel cool, collective, and full of motion.",
    details: {
      "Brief": "Ather × Kyoorius Young Blood 2025",
      "Project type": "Advertising, Branding, Graphic Design",
      "Software": "Illustrator, Photoshop, After Effects, Figma",
    },
    link: "https://www.behance.net/gallery/237287685/EVOLVE-Ather-Community-Branding",
    seamless: true,                             // images stack with no gap between them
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
    id: "snapdeal-growing-collection", name: "The Growing Collection", title: "Snapdeal: The Growing Collection", x: 64, y: 46,
    thumb: "assets/work/snapdeal-growing/cover-thumb.jpg", ratio: "808/632",
    description:
      "This project brings together my best work at Snapdeal, showing what I contributed, how I think as a designer, and how each task helped me grow. It reflects my journey creating visuals for the app, website, and campaigns — and it will keep expanding as I continue learning and adding new work.",
    details: {
      "Client": "Snapdeal",
      "Project type": "Advertising, Graphic Design, Web Design",
      "Software": "Photoshop, Adobe XD, Illustrator",
    },
    link: "https://www.behance.net/gallery/239112777/Snapdeal-The-Growing-Collection",
    seamless: true,                             // images stack with no gap between them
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
    id: "jim-beam-vibe", name: "Jim Beam Vibe", title: "Jim Beam Vibe — Non Alcoholic Drink", x: 76, y: 4,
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
    id: "moxies-angle", name: "Moxie's Angle", title: "Moxie's Angle — Sampler Packaging", x: 86, y: 16,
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
    id: "gallery", title: "Gallery", type: "folder", x: 85, y: 42,
    description: "Photographs from the ghats of Varanasi and Pushkar, Rajasthan.",
    // named sets: each is its own block (Varanasi first, then Pushkar) and gets an item in the window's sidebar
    images: [
      { name: "Varanasi", images: Array.from({ length: 11 }, (_, i) => `assets/work/gallery/varanasi/${String(i + 1).padStart(2, "0")}.jpg`) },
      { name: "Pushkar", images: Array.from({ length: 14 }, (_, i) => `assets/work/gallery/pushkar/${String(i + 1).padStart(2, "0")}.jpg`) },
    ],
  },
  {
    id: "indian-coffee-house", name: "ICH Journey", title: "The Journey of Indian Coffee House: Animation", x: 79, y: 60,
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
    seamless: true,                             // images stack with no gap between them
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
    id: "know-your-surroundings", name: "Know Your Surroundings", title: "Know Your Surroundings — Board Game for Kids", x: 68, y: 75,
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
  {
    id: "theobroma", name: "Theobroma", title: "Theobroma — Pastry Packaging", x: 88, y: 78,
    thumb: "assets/work/theobroma/thumb-theobroma.jpg", ratio: "16/9",
    description:
      "Theobroma means 'Food of the Gods' in Greek, befitting our exclusive and indulgent range of offerings that include brownies, cakes, desserts, chocolates, breads and savouries. Our mission is to spread happiness by serving smiles on a plate, and this journey continues as we open Theobroma patisseries across the country.\n" +
      "In the pastry earlier packaging the plates, tissue and spoon were handed over to the customers individually. But now the problem is solved and the spoon and napkins comes with the box itself.",
    details: {
      "Brief": "Theobroma Bakery — Pastry Packaging",
      "Project type": "Packaging, Branding, Graphic Design",
      "Software": "Photoshop, Illustrator, InDesign, Lightroom",
    },
    link: "https://www.behance.net/gallery/137097907/Theobroma-Pastry-Packaging",
    seamless: true,
    images: Array.from({ length: 18 }, (_, i) => `assets/work/theobroma/${String(i + 1).padStart(2, "0")}.jpg`),
  },
];

// The Notes app (dock). One note can be a link (e.g. your resume).
// Wallpaper: the figure in the middle of the desktop. On a computer, clicking an empty part of the desktop
// switches to the next one (round and round). Each is a JPG plus a mask PNG that cuts its background away,
// so it works on any background (light and dark). The first one is also set in index.html.
const WALLPAPERS = Array.from({ length: 5 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { image: `assets/wallpapers/${n}.jpg`, mask: `assets/wallpapers/${n}-mask.png` };
});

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

// Photos widget (like the macOS Photos widget, a bit taller): one photo at a time, fading to the next every
// `interval` seconds. A click opens all of them in a window. caption: the small text at the bottom left.
// Every photo is shown whole (never cropped); any space around it is filled with a blurred copy of it.
// Computers only (hidden on phones): it sits under the Notes widget (see stackWidgets).
const PHOTOS_WIDGET = {
  show: false,                          // false = hidden for now; set to true to bring it back
  title: "Photos",
  caption: "Featured Photo",
  interval: 5,
  images: Array.from({ length: 10 }, (_, i) => `assets/photos/${String(i + 1).padStart(2, "0")}.jpg`),
};

// Notes widget on the desktop (like the macOS Notes widget; not shown on phones). One row per note — a click
// opens the Notes app on that note. note = the note's title in NOTES below; label = what the row says.
// It sits under the Vector Portraits widget (see stackWidgets).
const NOTES_WIDGET = {
  title: "Notes",
  items: [
    { label: "About Me", note: "About Me" },
    { label: "Experience", note: "Experience" },
    { label: "Recognitions", note: "Recognitions" },
    { label: "Resume", note: "Resume" },          // a link note: opens the Resume window
  ],
};

const NOTES = [
  {
    title: "About Me", date: "5 December 2026 at 10:00 PM", preview: "Hello there…", active: true,
    bodyHtml: `
      <h3>Hello!</h3>
      <p>I'm Ujjwal, a visual designer from New Delhi — currently a Graphic Designer at Snapdeal, with an M.Des in Visual Communication from Delhi Technological University.</p>
      <h3>What I Do</h3>
      <ul><li>Graphic Design</li><li>Interaction Design</li><li>Visual Storytelling</li><li>Typography</li><li>User-Centered Design</li><li>Information Architecture</li><li>Wireframing &amp; Prototyping</li><li>Design Thinking</li><li>User Research</li></ul>
      <h3>Tools</h3>
      <ul><li>Adobe Illustrator</li><li>Adobe Photoshop</li><li>Adobe InDesign</li><li>Adobe After Effects</li><li>Adobe Premiere Pro</li><li>Adobe XD</li><li>Figma</li></ul>`,
  },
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
    title: "Recognitions", date: "5 December 2026 at 10:00 PM", preview: "IFP, D'source, Typoday 2022…",
    bodyHtml: `
      <h3>Recognitions</h3>
      <p><b>IFP – Indian Film Festival</b> — Nominated, 50-Hours Design Challenge<br><span class="muted">August 2024</span></p>
      <p><b>D'source DIC-BHU SDGs</b> — Poster Design Challenge Winner<br><span class="muted">January 2024</span></p>
      <p><b>Typoday 2022</b> — Poster Design Competition Winner<br><span class="muted">September 2022</span></p>
      <p><b>Slogan Writing &amp; Poster Competition</b> — 1st Rank, Zonal Level<br><span class="muted">2017</span></p>
      <p><b>FIWLA</b> — Awarded Best Poster, National Level<br><span class="muted">2017</span></p>
      <p><b>Doordarshan Annual Calendar 2017</b> — 2 Posters Published<br><span class="muted">2017</span></p>`,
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
const MENU_H = () => (isMobile() ? 0 : 24);          // the macOS menu bar along the top (desktop only)

const ICONS = {
  shuffle: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>`,
  folder: `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M4 12a6 6 0 0 1 6-6h24l8 8h48a6 6 0 0 1 6 6v6H4z" fill="#4aa8ea"/><rect x="4" y="18" width="92" height="58" rx="6" fill="#7cc6f7"/><rect x="4" y="18" width="92" height="4" rx="2" fill="#a9dafb"/></svg>`,
  download: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>`,
  // Resume (shown in the dock while the Resume is open): an app-style tile in the site's orange with a CV page on it (photo, name, lines of text)
  resume: `<svg viewBox="0 0 60 60" aria-hidden="true"><defs><linearGradient id="rs-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb37a"/><stop offset="1" stop-color="#ef7d3c"/></linearGradient></defs><rect width="60" height="60" rx="13" fill="url(#rs-bg)"/><path d="M17 9h20l8 8v32a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" fill="#fff"/><path d="M37 9v6a2 2 0 0 0 2 2h6z" fill="#f1d3bd"/><circle cx="22.5" cy="20" r="3.6" fill="#e4574c"/><path d="M17.6 28.2c.6-2.6 2.6-4 4.9-4s4.3 1.4 4.9 4z" fill="#e4574c"/><path d="M29.5 18.6h7M29.5 22.6h5" stroke="#3a3a3c" stroke-width="2" stroke-linecap="round"/><path d="M19 33h22M19 37.5h22M19 42h16M19 46.5h19" stroke="#c9c9ce" stroke-width="1.6" stroke-linecap="round"/><rect x=".5" y=".5" width="59" height="59" rx="12.5" fill="none" stroke="#0000001a"/></svg>`,
  notes: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#fff"/><path d="M0 13A13 13 0 0 1 13 0h34a13 13 0 0 1 13 13v6H0z" fill="#f7c843"/><path d="M8 30h44M8 39h44M8 48h44" stroke="#d6d6d6" stroke-width="1.5"/><rect x=".5" y=".5" width="59" height="59" rx="12.5" fill="none" stroke="#0000001a"/></svg>`,
  github: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#181717"/><path transform="translate(12 12) scale(1.5)" fill="#fff" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#0a66c2"/><path fill="#fff" d="M15 24h7v22h-7zM18.5 13a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM26 24h6.7v3h.1c.9-1.8 3.2-3.6 6.6-3.6 7 0 8.3 4.6 8.3 10.6V46h-7V35.4c0-2.5 0-5.8-3.5-5.8s-4.1 2.8-4.1 5.6V46h-7z"/></svg>`,
  instagram: `<svg viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="ig" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285aeb"/></radialGradient></defs><rect width="60" height="60" rx="13" fill="url(#ig)"/><rect x="14" y="14" width="32" height="32" rx="9" fill="none" stroke="#fff" stroke-width="3.5"/><circle cx="30" cy="30" r="7.5" fill="none" stroke="#fff" stroke-width="3.5"/><circle cx="39.5" cy="20.5" r="2.2" fill="#fff"/></svg>`,
  behance: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#1769ff"/><text x="30" y="39" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="24" fill="#fff">Bē</text></svg>`,
  arrow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>`,
  // traffic-light glyphs (shown when the mouse is over the three buttons, like macOS)
  tlClose: `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.6 3.6l4.8 4.8M8.4 3.6l-4.8 4.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  tlMin: `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.8 6h6.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  tlMax: `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.3 3.3h4.4L3.3 7.7zM8.7 8.7H4.3l4.4-4.4z" fill="currentColor"/></svg>`,
  sideFolder: `<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M1.5 3.2c0-.9.7-1.7 1.7-1.7h4.2l1.8 1.9h7.6c.9 0 1.7.7 1.7 1.7v7.7c0 .9-.7 1.7-1.7 1.7H3.2c-.9 0-1.7-.7-1.7-1.7z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M1.7 6h16.6" stroke="currentColor" stroke-width="1.4"/></svg>`,
  // crescent moon (Focus / Do Not Disturb): an outline when off, filled when on (CSS fills it)
  moon: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.6 10.1A6 6 0 0 1 5.9 2.4a6 6 0 1 0 7.7 7.7z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  sidePhotos: `<svg viewBox="0 0 20 16" aria-hidden="true"><rect x="1.5" y="1.5" width="17" height="13" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2 12.5l4.6-4.6 3.4 3.4 2.4-2.4 5.4 4.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="13.5" cy="5.4" r="1.5" fill="currentColor"/></svg>`,
};

/* ---------- Window manager ---------- */
const wins = new Map();
let zTop = 10;
let cascade = 0;

function focusWin(el) {
  el.style.zIndex = ++zTop;
  document.querySelectorAll(".win.active").forEach((w) => w !== el && w.classList.remove("active"));
  el.classList.add("active");
  updateMenubar();
}

function updateState() {
  const open = [...wins.values()].filter((w) => !w.el.classList.contains("minimized"));
  desktop.classList.toggle("has-window", open.length > 0);
  document.querySelectorAll(".dock-item[data-win]").forEach((d) => d.classList.toggle("running", wins.has(d.dataset.win)));
  syncDockApps();
  updateMenubar();
}

const activeWin = () => [...wins.entries()].find(([, w]) => w.el.classList.contains("active"));
const minimizeWin = (el) => { el.classList.add("minimized"); el.classList.remove("active"); updateState(); };

// A macOS (Sequoia-style) window: frosted toolbar with traffic lights and a bold title, content scrolling
// underneath it. Options: app = name shown in bold in the menu bar while this window is in front;
// subtitle = small grey line under the title; tools = buttons on the right of the toolbar.
// full: open filling the screen down to the dock (computers; the green button makes it a normal-size window)
function openWin(id, { title, app, subtitle = "", tools = "", width = 980, height = 640, html, cls = "", x, y, full = false, onMount }) {
  const existing = wins.get(id);
  if (existing) { existing.el.classList.remove("minimized"); focusWin(existing.el); updateState(); return existing.el; }

  const el = document.createElement("section");
  el.className = `win ${cls}${full && !isMobile() ? " maximized" : ""}`;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", title || app || id);
  el.innerHTML = `
    <header class="win-bar">
      <div class="traffic">
        <button class="tl close" aria-label="Close">${ICONS.tlClose}</button>
        <button class="tl min" aria-label="Minimize">${ICONS.tlMin}</button>
        <button class="tl max" aria-label="Zoom">${ICONS.tlMax}</button>
      </div>
      <div class="win-heading"><span class="win-title">${esc(title)}</span>${subtitle ? `<span class="win-sub">${esc(subtitle)}</span>` : ""}</div>
      ${tools ? `<div class="win-tools">${tools}</div>` : ""}
    </header>
    <div class="win-body">${html}</div>`;

  const top = MENU_H(), free = innerHeight - top - DOCK_H();
  const w = Math.min(width, innerWidth - 40);
  const h = Math.min(height, free - 40);
  const off = (cascade++ % 5) * 26;
  el.style.width = w + "px";
  el.style.height = h + "px";
  el.style.left = (x ?? Math.max(20, (innerWidth - w) / 2 - 52 + off)) + "px";
  el.style.top = (y ?? Math.max(top + 14, top + (free - h) / 2 - 26 + off)) + "px";

  $("#windows").appendChild(el);
  wins.set(id, { el, app: app || title || id });
  focusWin(el);
  updateState();

  el.addEventListener("pointerdown", () => focusWin(el));
  $(".close", el).addEventListener("click", () => closeWin(id));
  $(".min", el).addEventListener("click", () => minimizeWin(el));
  $(".max", el).addEventListener("click", () => el.classList.toggle("maximized"));
  // like macOS, the toolbar's hairline only shows once the content has scrolled under it
  el.addEventListener("scroll", (e) => el.classList.toggle("scrolled", e.target.scrollTop > 2), true);
  makeWindowDraggable(el);
  onMount?.(el);
  // let other parts of the site react (e.g. notifications): "win:open" / "win:close" with the window id
  document.dispatchEvent(new CustomEvent("win:open", { detail: { id, el } }));
  return el;
}

function closeWin(id) {
  const w = wins.get(id);
  if (!w) return;
  wins.delete(id);
  w.el.classList.add("closing");
  w.el.classList.remove("active");
  setTimeout(() => w.el.remove(), 200);
  // like a Mac, the next window down becomes the active one
  const next = [...wins.values()].map((v) => v.el).filter((el) => !el.classList.contains("minimized"))
    .sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
  if (next) focusWin(next);
  updateState();
  document.dispatchEvent(new CustomEvent("win:close", { detail: { id } }));
}

function makeWindowDraggable(el) {
  const bar = $(".win-bar", el);
  let start = null;
  bar.addEventListener("dblclick", (e) => { if (!e.target.closest(".tl, .win-tools")) el.classList.toggle("maximized"); });
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".tl, .win-tools") || isMobile() || el.classList.contains("maximized") || e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop };
    el.classList.add("dragging");
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener("pointermove", (e) => {
    if (!start) return;
    const left = Math.max(-el.offsetWidth + 120, Math.min(innerWidth - 120, start.left + e.clientX - start.x));
    const top = Math.max(MENU_H(), Math.min(innerHeight - 60, start.top + e.clientY - start.y));   // not under the menu bar
    el.style.left = left + "px";
    el.style.top = top + "px";
  });
  const stop = () => { start = null; el.classList.remove("dragging"); };
  bar.addEventListener("pointerup", stop);
  bar.addEventListener("pointercancel", stop);
}

/* ---------- Window contents ---------- */
// "View on Behance" as a macOS push button
const projectLink = (p) => (p.link ? `<a class="mac-btn" href="${esc(p.link)}" target="_blank" rel="noopener">View on Behance ${ICONS.arrow}</a>` : "");

// Details (+ Behance link) for a folder window; same look as a project's details.
function folderMeta(p) {
  const rows = Object.entries(p.details || (p.year ? { Year: p.year } : {}))
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const link = p.link ? `<div><dt>Project in detail</dt><dd>${projectLink(p)}</dd></div>` : "";
  return rows || link ? `<dl class="meta">${rows}${link}</dl>` : "";
}

// A folder's images: one list, a list of lists, or named sets ({ name, images }).
function folderSets(p) {
  if (!p.images.length) return [];
  if (p.images[0]?.images) return p.images;
  return Array.isArray(p.images[0]) ? p.images.map((images) => ({ images })) : [{ images: p.images }];
}

function openProject(p) {
  if (p.type === "folder") {
    const sets = folderSets(p);
    const named = sets.length > 1 && sets.every((s) => s.name);
    const blocks = sets.length
      ? sets.map((s, i) => `<div class="masonry" data-set="${i}">${s.images.map((src) => media(src, s.name ? `${p.title} — ${s.name}` : p.title)).join("")}</div>`).join("")
      : `<div class="gallery-empty">No images yet — add them to <code>images</code> for “${esc(p.title)}” in script.js.</div>`;
    const content = `<div class="proj">
        <h2>${esc(p.title)}</h2>
        ${p.description ? `<p class="proj-desc">${esc(p.description)}</p>` : ""}
        ${folderMeta(p)}
        ${blocks}
      </div>`;
    // Named sets get a Finder-style sidebar: All Photos, then one item per set, to show just that set.
    const total = sets.reduce((n, s) => n + s.images.length, 0);
    const side = (i, icon, label, count) => `<button class="side-item${i === "all" ? " active" : ""}" data-show="${i}">${icon}<span>${esc(label)}</span><small>${count}</small></button>`;
    return openWin(`p:${p.id}`, {
      full: true,
      title: p.title, app: p.name || p.title,
      cls: named ? "finder sidebar-win" : "",
      html: named
        ? `<aside class="win-side"><p class="side-head">Places</p>
            ${side("all", ICONS.sidePhotos, "All Photos", total)}
            ${sets.map((s, i) => side(i, ICONS.sideFolder, s.name, s.images.length)).join("")}
          </aside>
          <div class="win-main">${content}</div>`
        : content,
      onMount(win) {
        lazyVideos(win);
        win.querySelectorAll(".side-item").forEach((b) => b.addEventListener("click", () => {
          win.querySelectorAll(".side-item").forEach((o) => o.classList.toggle("active", o === b));
          win.querySelectorAll(".masonry[data-set]").forEach((m) => { m.hidden = b.dataset.show !== "all" && m.dataset.set !== b.dataset.show; });
          $(".win-main", win).scrollTop = 0;
        }));
      },
    });
  }
  const meta = Object.entries(p.details || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const link = p.link ? `<div><dt>Project in detail</dt><dd>${projectLink(p)}</dd></div>` : "";
  const gallery = p.images.length
    ? p.images.map((s) => (Array.isArray(s)
      ? `<div class="row">${s.map((x) => media(x, p.title)).join("")}</div>`
      : media(s, p.title))).join("")
    : `<div class="gallery-empty">No images yet — add them to <code>images</code> for “${esc(p.title)}” in script.js.</div>`;
  openWin(`p:${p.id}`, {
    full: true,
    title: p.title, app: p.name || p.title,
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
  }), { root: win.querySelector(".win-main") || win.querySelector(".win-body"), rootMargin: "300px 0px" });
  vids.forEach((v) => io.observe(v));
}

// About Me, laid out like macOS "About This Mac": photo, name, role, details, a button, then the bio.
function openAbout() {
  const rows = [
    PROFILE.email && ["Email", `<a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>`],
    PROFILE.phone && ["Phone", `<a href="tel:${esc(PROFILE.phone.replace(/[^\d+]/g, ""))}">${esc(PROFILE.phone)}</a>`],
  ].filter(Boolean);
  openWin("about", {
    title: "", app: "About Me", cls: "about-win", width: 500, height: 610,
    x: isMobile() ? 0 : Math.max(20, innerWidth / 2 - 560), y: isMobile() ? 0 : Math.max(MENU_H() + 14, innerHeight - DOCK_H() - 650),
    html: `<div class="about">
      <img class="about-photo" src="${esc(PROFILE.photo)}" alt="Photo of ${esc(PROFILE.name)}">
      <h2>${esc(PROFILE.name)}</h2>
      <p class="about-sub">${esc(PROFILE.position)}</p>
      <dl class="about-specs">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <button class="mac-btn" type="button" data-resume>Resume…</button>
      <div class="about-bio">${PROFILE.bioHtml.map((p) => `<p>${p}</p>`).join("")}</div>
    </div>`,
    onMount(el) { $("[data-resume]", el).addEventListener("click", openResume); },
  });
}

// Resume, shown like a document in macOS Preview: file name + page count in the toolbar, with
// Open PDF and Download buttons on the right.
function openResume() {
  const file = PROFILE.resume;
  const name = `${PROFILE.name} Resume.pdf`;
  openWin("resume", {
    title: name, app: "Resume", subtitle: "Page 1 of 1", width: 820, height: 940, cls: "resume",
    tools: `<a class="mac-btn" href="${esc(file)}" target="_blank" rel="noopener">Open PDF</a>
      <a class="mac-btn primary" href="${esc(file)}" download="${esc(name.replace(/\s+/g, "-"))}">${ICONS.download}Download</a>`,
    html: `<div class="resume-page">
        <a href="${esc(file)}" target="_blank" rel="noopener" aria-label="Open the resume PDF">
          <img src="${esc(PROFILE.resumePreview)}" alt="Resume of ${esc(PROFILE.name)}, ${esc(PROFILE.position)}">
        </a>
      </div>`,
  });
}

// Notes, like Apple Notes: a frosted sidebar with the list of notes, and the open note on the right.
// openNotes("Experience") opens (or switches the open Notes window) to that note.
function openNotes(title) {
  const wanted = typeof title === "string" ? NOTES.findIndex((n) => n.title === title && !n.href) : -1;
  const startIdx = wanted >= 0 ? wanted : Math.max(0, NOTES.findIndex((n) => n.active));
  if (wins.has("notes")) {
    const el = openWin("notes", {});
    if (wanted >= 0) el.showNote?.(wanted);
    return el;
  }
  return openWin("notes", {
    title: "Notes", app: "Notes", width: 780, height: 580, cls: "notes sidebar-win",
    html: `<aside class="win-side notes-list"><p class="side-head">Notes</p>${NOTES.map((n, i) => n.href
        ? `<a class="note-item" href="${esc(n.href)}" target="_blank" rel="noopener"${n.href === PROFILE.resume ? " data-resume" : ""}><strong>${esc(n.title)}</strong><small>PDF <span>Open to view &amp; download</span></small></a>`
        : `<button class="note-item" data-i="${i}"><strong>${esc(n.title)}</strong><small>${esc(n.date.split(" at ")[0])} <span>${esc(n.preview)}</span></small></button>`
      ).join("")}</aside>
      <div class="win-main note-view"></div>`,
    onMount(el) {
      const show = (i) => {
        el.querySelectorAll(".note-item[data-i]").forEach((b) => b.classList.toggle("active", +b.dataset.i === i));
        $(".note-view", el).innerHTML = `<p class="note-date">${esc(NOTES[i].date)}</p>${NOTES[i].bodyHtml}`;
        $(".note-view", el).scrollTop = 0;
        document.dispatchEvent(new CustomEvent("note:show", { detail: { title: NOTES[i].title } }));
      };
      el.showNote = show;
      el.querySelectorAll(".note-item[data-i]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
      // the Resume note opens the resume in its own window (with Download) instead of a new tab
      el.querySelectorAll("[data-resume]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openResume(); }));
      show(NOTES[startIdx].href ? 0 : startIdx);
    },
  });
}

// Contact, as a macOS Contacts card: photo, name, role, then email (with Copy), phone and links.
// Opened from Contact → Contact Card…, and by the "Let's talk" / "Say hi" / "Schedule a call" notification buttons.
function openContact() {
  const short = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const rows = [
    PROFILE.email && ["email", `<a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>`],
    PROFILE.phone && ["mobile", `<a href="tel:${esc(PROFILE.phone.replace(/[^\d+]/g, ""))}">${esc(PROFILE.phone)}</a>`],
    ...LINKS.map((l) => [l.label.toLowerCase(), `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(short(l.url))}</a>`]),
  ].filter(Boolean);
  openWin("contact", {
    title: "", app: "Contact", cls: "about-win contact-win", width: 440, height: 500,
    html: `<div class="about contact">
      <img class="about-photo" src="${esc(PROFILE.photo)}" alt="Photo of ${esc(PROFILE.name)}">
      <h2>${esc(PROFILE.name)}</h2>
      <p class="about-sub">${esc(PROFILE.position)}</p>
      <div class="contact-actions">
        ${PROFILE.email ? `<a class="mac-btn primary" href="mailto:${esc(PROFILE.email)}?subject=${encodeURIComponent(CONTACT_SUBJECT)}">Send Email</a>
        <button class="mac-btn" type="button" data-copy-email>Copy Email</button>` : ""}
      </div>
      <dl class="contact-rows">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </div>`,
    onMount(el) { el.querySelectorAll("[data-copy-email]").forEach((b) => b.addEventListener("click", copyEmail)); },
  });
}

// Copies the email address (Contact card, Contact menu); a notification confirms it.
function copyEmail() {
  const done = () => document.dispatchEvent(new CustomEvent("email:copied"));
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(PROFILE.email).then(done, done);
  else {
    const t = Object.assign(document.createElement("textarea"), { value: PROFILE.email });
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); } catch { /* ignore */ }
    t.remove();
    done();
  }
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
  const dragged = widgetDrag(el, ".widget-shuffle");

  // Click to enlarge (a little); click outside or press Esc to shrink back. While it's small, a click on a
  // photo only enlarges the widget; once it's enlarged, a photo click opens the project on Behance.
  // The Shuffle button enlarges it too, and shuffles as usual.
  const setOpen = (on) => el.classList.toggle("expanded", on);
  el.addEventListener("click", (e) => {
    if (isMobile() || dragged()) return;
    if (e.target.closest(".widget-shuffle")) return setOpen(true);
    if (!el.classList.contains("expanded")) { e.preventDefault(); setOpen(true); }
  });
  document.addEventListener("pointerdown", (e) => { if (!el.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

// Drag a desktop widget around (not on phones). `skip`: parts that never start a drag (e.g. a button).
// Returns dragged(): true only for the click that ends a drag, so that click doesn't also open something.
function widgetDrag(el, skip) {
  const wrap = $("#icons");
  let start = null, dragged = false;
  el.addEventListener("pointerdown", (e) => {
    if (isMobile() || e.button !== 0 || (skip && e.target.closest(skip))) return;
    start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop, moved: false };
  });
  el.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 5) return;
    // grab the pointer only once it's really a drag, so a plain click still reaches the link / button
    if (!start.moved) { start.moved = true; el.dataset.moved = ""; el.setPointerCapture(e.pointerId); }
    el.classList.add("dragging");
    el.style.left = Math.max(0, Math.min(wrap.clientWidth - el.offsetWidth, start.left + dx)) + "px";
    el.style.top = Math.max(0, Math.min(wrap.clientHeight - el.offsetHeight, start.top + dy)) + "px";
  });
  // the flag only needs to swallow the click that ends this drag, so clear it right after
  const end = () => { if (start?.moved) { dragged = true; setTimeout(() => { dragged = false; }, 0); } start = null; el.classList.remove("dragging"); };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
  el.addEventListener("click", (e) => { if (dragged) e.preventDefault(); }, true);
  return () => dragged;
}

// The Notes widget (desktop only — hidden on phones by CSS): yellow header, then one row per note.
function renderNotesWidget() {
  const W = NOTES_WIDGET;
  const items = (W?.items || []).filter((it) => NOTES.some((n) => n.title === it.note));
  if (!items.length) return;
  const el = document.createElement("section");
  el.className = "notes-widget";
  el.setAttribute("aria-label", `${W.title} widget`);
  el.innerHTML = `
    <button class="nw-head" type="button" aria-label="Open ${esc(W.title)}">${ICONS.sideFolder}<span>${esc(W.title)}</span></button>
    <div class="nw-list">${items.map((it) => `<button class="nw-row" type="button" data-note="${esc(it.note)}">${esc(it.label)}</button>`).join("")}</div>`;
  $("#icons").append(el);
  const dragged = widgetDrag(el);
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || dragged()) return;
    if (b.dataset.note) trackEvent("Notes widget clicked", { note: b.dataset.note });
    const link = NOTES.find((n) => n.title === b.dataset.note && n.href);
    if (link) return link.href === PROFILE.resume ? openResume() : window.open(link.href, "_blank", "noopener");
    openNotes(b.dataset.note);
  });
}

// The Photos widget: two stacked slides that cross-fade, so the next one is loaded before it shows.
// A slide = the whole photo, on a blurred, zoomed-in copy of itself that fills the rest of the widget.
const photosFolder = () => ({ id: "photos", title: PHOTOS_WIDGET.title, type: "folder", images: PHOTOS_WIDGET.images });
function renderPhotosWidget() {
  const W = PHOTOS_WIDGET;
  if (!W?.show || !W.images?.length) return;
  const el = document.createElement("section");
  el.className = "photos-widget";
  el.setAttribute("aria-label", `${W.title} widget`);
  el.innerHTML = `
    <button class="pw-open" type="button" aria-label="Open ${esc(W.title)}">
      ${[0, 1].map((n) => `<span class="pw-slide${n ? "" : " show"}"><img class="pw-bg" alt="" draggable="false"${n ? "" : ` src="${esc(W.images[0])}"`}><img class="pw-img" alt="" draggable="false"${n ? "" : ` src="${esc(W.images[0])}"`}></span>`).join("")}
      <span class="pw-caption">${esc(W.caption || "")}</span>
    </button>`;
  $("#icons").append(el);

  const slides = [...el.querySelectorAll(".pw-slide")];
  let at = 0, front = 0;
  const next = async () => {
    if (!document.hidden && el.getClientRects().length && W.images.length > 1) {
      at = (at + 1) % W.images.length;
      const back = slides[1 - front], pics = [...back.querySelectorAll("img")];
      pics.forEach((img) => { img.src = W.images[at]; });
      await Promise.all(pics.map((img) => img.decode().catch(() => {})));
      back.classList.add("show");
      slides[front].classList.remove("show");
      front = 1 - front;
    }
    setTimeout(next, (W.interval || 5) * 1000);
  };
  setTimeout(next, (W.interval || 5) * 1000);

  const dragged = widgetDrag(el);
  $(".pw-open", el).addEventListener("click", () => {
    if (dragged()) return;
    trackEvent("Photos widget clicked");
    openProject(photosFolder());
  });
}

// Computers: the widgets on the left stack top to bottom — Vector Portraits, Notes, Photos — with even gaps.
// The Photos widget is as wide as the others and 4:3 tall (the shape of most photos); on a short screen only
// its height shrinks, down to the old wide strip at the very least.
// Runs on load, on resize and on Clean Up; a widget the visitor has dragged somewhere stays where they put it.
function stackWidgets() {
  const photos = $(".photos-widget");
  if (isMobile()) { if (photos) photos.style.width = photos.style.height = ""; return; }
  const wrap = $("#icons"), H = wrap.clientHeight, GAP = 18, BOTTOM = 12;
  const col = [$(".widget"), $(".notes-widget"), photos].filter(Boolean);
  let y = (WIDGET.y / 100) * H;
  for (const el of col) {
    if (el === photos) {
      const w = $(".notes-widget")?.offsetWidth || $(".widget")?.offsetWidth || 260;
      photos.style.width = w + "px";
      photos.style.height = Math.round(Math.max(w / 2.12, Math.min(w * 3 / 4, H - BOTTOM - y))) + "px";
    }
    if (!("moved" in el.dataset)) { el.style.left = WIDGET.x + "%"; el.style.top = Math.round(y) + "px"; }
    y += el.offsetHeight + GAP;
  }
}

/* ---------- Dock ---------- */
function renderDock() {
  const dock = $("#dock");
  const item = (inner, label, { cls = "", ...attrs }) => `<${attrs.href ? "a" : "button"} class="dock-item${cls ? " " + cls : ""}" aria-label="${esc(label)}" ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(" ")}>${inner}<span class="dock-tip">${esc(label)}</span></${attrs.href ? "a" : "button"}>`;
  dock.innerHTML =
    item(`<span class="dock-avatar"><span class="face"><img src="${esc(PROFILE.avatar)}" alt=""><img class="back" src="${esc(PROFILE.avatar)}" alt=""></span></span>`, "About Me", { "data-win": "about" }) +
    // computers only: Resume (on phones it shows up as a running app while it's open)
    item(ICONS.resume, "Resume", { "data-win": "resume", cls: "desktop-only" }) +
    // phones only: there's no Notes widget on phones, so Notes keeps its place in the dock there
    item(ICONS.notes, "Notes", { "data-win": "notes", cls: "phone-only" }) +
    `<span class="dock-sep" aria-hidden="true"></span>` +
    LINKS.map((l) => item(ICONS[l.icon] || "", l.label, { href: l.url, target: "_blank", rel: "noopener" })).join("") +
    `<span class="dock-sep apps-sep" aria-hidden="true" hidden></span><span class="dock-apps" id="dock-apps"></span>`;

  dock.querySelectorAll(".dock-item[data-win]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.win;
    if (!wins.has(id)) { b.classList.remove("bounce"); void b.offsetWidth; b.classList.add("bounce"); }
    ({ about: openAbout, resume: openResume, notes: openNotes })[id]?.();
  }));

  // clicking an open project's dock icon brings its window back to the front (and un-minimises it)
  $("#dock-apps").addEventListener("click", (e) => {
    const w = wins.get(e.target.closest(".dock-item")?.dataset.app);
    if (!w) return;
    w.el.classList.remove("minimized");
    focusWin(w.el);
    updateState();
  });
  syncDockApps();
  // phone ↔ desktop (e.g. resizing the window): the Resume / Notes icons come or go, so recount
  matchMedia("(max-width: 700px)").addEventListener("change", syncDockApps);
}

/* Like running apps on a Mac: while a project (or Notes / the Contact card) is open, its icon sits in the dock
   after a divider, with a dot under it. It pops in when the window opens and shrinks away when it closes.
   Windows that already have their own icon in the dock (About Me; Resume on computers; Notes on phones) just get the dot. */
function dockAppFor(id) {
  if (id === "resume") return { label: "Resume", icon: `<span class="dock-app bare">${ICONS.resume}</span>` };
  if (id === "notes") return { label: "Notes", icon: `<span class="dock-app bare">${ICONS.notes}</span>` };
  if (id === "p:photos") return { label: PHOTOS_WIDGET.title, icon: `<span class="dock-app"><img src="${esc(PHOTOS_WIDGET.images[0])}" alt=""></span>` };
  if (id === "contact") return { label: "Contact", icon: `<span class="dock-app"><img src="${esc(PROFILE.avatar)}" alt=""></span>` };
  const p = PROJECTS.find((q) => `p:${q.id}` === id);
  if (!p) return null;
  const icon = p.type === "folder" ? `<span class="dock-app folder">${ICONS.folder}</span>`
    : p.thumb ? `<span class="dock-app"><img src="${esc(p.thumb)}" alt=""></span>`
    : `<span class="dock-app placeholder" style="--c:${esc(p.color || "#888")}">${esc(initials(p.title))}</span>`;
  return { label: p.name || p.title, icon };
}

function dockAnimate(el, dir, done) {
  el.classList.remove("entering", "leaving");
  void el.offsetWidth;
  el.classList.add(dir);
  el.addEventListener("animationend", function end(e) {
    if (e.target !== el) return;
    el.removeEventListener("animationend", end);
    el.classList.remove("entering");
    done?.();
  });
}

function syncDockApps() {
  const box = $("#dock-apps"), sep = $(".apps-sep");
  if (!box) return;
  const fixed = (id) => [...document.querySelectorAll(".dock-item[data-win]")].some((d) => d.dataset.win === id && d.getClientRects().length);
  const shown = new Map([...box.querySelectorAll(".dock-item:not(.leaving)")].map((b) => [b.dataset.app, b]));
  shown.forEach((b, id) => { if (!wins.has(id) || fixed(id)) dockAnimate(b, "leaving", () => b.remove()); });
  wins.forEach((_, id) => {
    if (shown.has(id) || fixed(id)) return;
    const app = dockAppFor(id);
    if (!app) return;
    const b = document.createElement("button");
    b.className = "dock-item running";
    b.dataset.app = id;
    b.setAttribute("aria-label", app.label);
    b.innerHTML = `${app.icon}<span class="dock-tip">${esc(app.label)}</span>`;
    box.appendChild(b);
    dockAnimate(b, "entering");
  });
  // the divider comes and goes with the first / last open project
  const live = box.querySelectorAll(".dock-item:not(.leaving)").length;
  if (live && (sep.hidden || sep.classList.contains("leaving"))) { sep.hidden = false; dockAnimate(sep, "entering"); }
  else if (!live && !sep.hidden && !sep.classList.contains("leaving")) {
    dockAnimate(sep, "leaving", () => { if (!box.querySelector(".dock-item:not(.leaving)")) sep.hidden = true; sep.classList.remove("leaving"); });
  }
  // icon count, so the dock can shrink its icons if it would get wider than the screen
  const dock = $("#dock");
  dock.style.setProperty("--n", [...dock.querySelectorAll(".dock-item:not(.leaving)")].filter((d) => d.getClientRects().length).length);
  dock.style.setProperty("--seps", dock.querySelectorAll(".dock-sep:not([hidden]):not(.leaving)").length);
}

/* ---------- Menu bar + menus (macOS) ---------- */
// Along the top on desktop: your photo, the name of the window in front in bold (like the app name on a Mac),
// Projects / Contact / Window menus, and the date and time. Right-clicking the desktop opens the same kind of menu.
let openMenu = null;                                   // { el, btn } of the menu that's showing
const closeAllWins = () => [...wins.keys()].forEach((id) => closeWin(id));
const winTitle = (w) => w.el.getAttribute("aria-label");
const bringBack = (w) => { w.el.classList.remove("minimized"); focusWin(w.el); updateState(); };
const menuThumb = (p) => (p.type === "folder" ? ICONS.folder : p.thumb ? `<img src="${esc(p.thumb)}" alt="">` : "");

const MENUS = [
  { id: "me", cls: "logo", aria: PROFILE.name, label: () => `<img src="${esc(PROFILE.avatar)}" alt="">`, items: () => [
    { label: `About ${PROFILE.name}`, run: openAbout },
    { label: "Resume…", run: openResume },
    { label: "Notes", run: openNotes },
    "-",
    { label: "Clean Up Desktop", run: cleanUp },
    "-",
    { label: "Close All Windows", run: closeAllWins, disabled: !wins.size },
  ] },
  { id: "app", cls: "app", label: () => `<span class="mb-app-name">${esc(PROFILE.name)}</span>`, items: () => {
    const act = activeWin();
    if (!act) return [{ label: `About ${PROFILE.name}`, run: openAbout }, { label: "Resume…", run: openResume }];
    const [id, w] = act, p = PROJECTS.find((q) => `p:${q.id}` === id);
    return [
      ...(p?.link ? [{ label: "View on Behance", href: p.link, key: "↗" }, "-"] : []),
      { label: `Minimise ${w.app}`, run: () => minimizeWin(w.el) },
      { label: `Close ${w.app}`, key: "esc", run: () => closeWin(id) },
    ];
  } },
  { id: "projects", label: () => "Projects", items: () => PROJECTS.map((p) => ({ label: p.name || p.title, icon: menuThumb(p), run: () => openProject(p) })) },
  { id: "contact", label: () => "Contact", items: () => {
    const first = PROFILE.name.split(" ")[0];
    return [
      { label: "Contact Card…", run: openContact },
      "-",
      PROFILE.email && { label: `Email ${first}`, href: `mailto:${PROFILE.email}` },
      PROFILE.email && { label: "Copy Email Address", run: copyEmail },
      PROFILE.phone && { label: `Call ${first}`, href: `tel:${PROFILE.phone.replace(/[^\d+]/g, "")}` },
      "-",
      ...LINKS.map((l) => ({ label: l.label, href: l.url, key: "↗" })),
    ].filter(Boolean);
  } },
  { id: "window", label: () => "Window", items: () => {
    const act = activeWin(), list = [...wins.values()];
    return [
      { label: "Minimise", run: () => minimizeWin(act[1].el), disabled: !act },
      { label: "Zoom", run: () => act[1].el.classList.toggle("maximized"), disabled: !act },
      "-",
      ...(list.length
        ? list.map((w) => ({ label: winTitle(w), check: w === act?.[1], run: () => bringBack(w) }))
        : [{ label: "No Windows Open", disabled: true }]),
      "-",
      { label: "Close All", run: closeAllWins, disabled: !list.length },
    ];
  } },
];

function renderMenubar() {
  const bar = document.createElement("header");
  bar.className = "menubar";
  bar.setAttribute("role", "menubar");
  bar.setAttribute("aria-label", "Menu bar");
  bar.innerHTML = `<div class="mb-left">${MENUS.map((m) => `<button class="mb-item ${m.cls || ""}" type="button" role="menuitem" data-menu="${m.id}" aria-haspopup="menu" aria-expanded="false"${m.aria ? ` aria-label="${esc(m.aria)}"` : ""}>${m.label()}</button>`).join("")}</div>
    <div class="mb-right">
      <button class="mb-item mb-dnd" type="button" aria-haspopup="dialog" aria-expanded="false" aria-label="Focus: Do Not Disturb">${ICONS.moon}</button>
      <button class="mb-item mb-clock" type="button" aria-haspopup="dialog" aria-expanded="false"></button>
    </div>`;
  document.body.prepend(bar);

  const buttons = [...bar.querySelectorAll(".mb-left .mb-item")];
  const openFrom = (btn, focusFirst) => {
    const r = btn.getBoundingClientRect();
    showMenu(MENUS.find((m) => m.id === btn.dataset.menu).items(), r.left, r.bottom, { btn, focusFirst });
  };
  buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => (openMenu?.btn === btn ? closeMenu() : openFrom(btn)));
    // like a Mac: once one menu is open, moving along the bar opens the others
    btn.addEventListener("pointerenter", () => { if (openMenu?.btn?.dataset.menu && openMenu.btn !== btn) openFrom(btn); });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); openFrom(btn, true); }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        buttons[(i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length].focus();
      }
    });
  });

  // date and time, e.g. "Mon 7 Dec  9:41 PM" (clicking it opens Notification Center)
  const clock = $(".mb-clock", bar);
  const tick = () => {
    const d = new Date(), f = (o) => d.toLocaleString(undefined, o);
    clock.textContent = `${f({ weekday: "short" })} ${d.getDate()} ${f({ month: "short" })} ${f({ hour: "numeric", minute: "2-digit" })}`;
    clock.setAttribute("aria-label", `${clock.textContent}. Open Notification Center`);
  };
  tick();
  setInterval(tick, 10000);

  // right-click on the desktop or an icon (not inside windows, so images can still be saved)
  desktop.addEventListener("contextmenu", (e) => {
    if (isMobile() || e.target.closest(".win, .widget, .notes-widget, .photos-widget")) return;
    e.preventDefault();
    const icon = e.target.closest(".icon");
    const p = icon && PROJECTS[+icon.dataset.i];
    if (icon) {
      document.querySelectorAll(".icon.selected").forEach((o) => o.classList.remove("selected"));
      icon.classList.add("selected");
    }
    showMenu(p
      ? [{ label: "Open", run: () => openProject(p) }, ...(p.link ? [{ label: "View on Behance", href: p.link, key: "↗" }] : [])]
      : [{ label: `About ${PROFILE.name}`, run: openAbout }, { label: "Resume…", run: openResume }, { label: "Notes", run: openNotes }, "-", { label: "Clean Up", run: cleanUp }],
      e.clientX, e.clientY);
  });

  // a click anywhere else, resizing, or leaving the page closes the menu
  document.addEventListener("pointerdown", (e) => { if (openMenu && !openMenu.el.contains(e.target) && !e.target.closest(".mb-item")) closeMenu(); }, true);
  addEventListener("resize", () => closeMenu());
  addEventListener("blur", () => closeMenu());
  updateMenubar();
}

// Bold name in the menu bar = the window in front (or your name on the bare desktop).
function updateMenubar() {
  const name = $(".mb-app-name");
  if (name) name.textContent = activeWin()?.[1].app || PROFILE.name;
}

function showMenu(items, x, y, { btn = null, focusFirst = false } = {}) {
  closeMenu();
  const el = document.createElement("div");
  el.className = "menu";
  el.setAttribute("role", "menu");
  el.innerHTML = items.map((it) => {
    if (it === "-") return `<div class="menu-sep" role="separator"></div>`;
    const lead = it.icon !== undefined ? `<span class="menu-ic">${it.icon}</span>`
      : it.check !== undefined ? `<span class="menu-check">${it.check ? "✓" : ""}</span>` : "";
    const inner = `${lead}<span class="menu-label">${esc(it.label)}</span>${it.key ? `<span class="menu-key">${esc(it.key)}</span>` : ""}`;
    const dis = it.disabled ? ` aria-disabled="true"` : "";
    return it.href
      ? `<a class="menu-item" role="menuitem" tabindex="-1" href="${esc(it.href)}"${/^https?:/.test(it.href) ? ' target="_blank" rel="noopener"' : ""}${dis}>${inner}</a>`
      : `<button class="menu-item" role="menuitem" tabindex="-1" type="button"${dis}>${inner}</button>`;
  }).join("");
  // menus without checkmarks or icons don't need the left gutter
  if (!items.some((it) => it.check !== undefined || it.icon !== undefined)) el.classList.add("plain");
  document.body.appendChild(el);

  const real = items.filter((it) => it !== "-");
  const els = [...el.querySelectorAll(".menu-item")];
  els.forEach((node, i) => node.addEventListener("click", (e) => {
    if (real[i].disabled) { e.preventDefault(); return; }
    closeMenu();
    real[i].run?.();
  }));
  // keyboard: up / down between items, left / right to the next menu in the bar, Esc to close
  el.addEventListener("keydown", (e) => {
    const live = els.filter((n) => !n.hasAttribute("aria-disabled"));
    const at = live.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      live[(at + (e.key === "ArrowDown" ? 1 : -1) + live.length) % live.length]?.focus();
    } else if (btn && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const all = [...document.querySelectorAll(".mb-left .mb-item")];
      const next = all[(all.indexOf(btn) + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
      e.preventDefault();
      next.click();
      openMenu?.el.querySelector(".menu-item:not([aria-disabled])")?.focus();
    }
  });
  els.forEach((n) => n.addEventListener("pointerenter", () => { if (!n.hasAttribute("aria-disabled")) n.focus({ preventScroll: true }); }));
  el.addEventListener("pointerleave", () => { if (el.contains(document.activeElement)) document.activeElement.blur(); });

  // keep it on screen
  const r = el.getBoundingClientRect();
  el.style.left = Math.max(6, Math.min(x, innerWidth - r.width - 6)) + "px";
  el.style.top = Math.max(MENU_H(), Math.min(y, innerHeight - r.height - 6)) + "px";
  if (btn) { btn.setAttribute("aria-expanded", "true"); btn.classList.add("open"); }
  openMenu = { el, btn };
  if (focusFirst) el.querySelector(".menu-item:not([aria-disabled])")?.focus();
}

// Closes whatever is open from the menu bar: a menu, the Focus panel or Notification Center.
// Panels with data-leave slide out before they're removed.
function closeMenu() {
  if (!openMenu) return;
  const { el, btn, onClose } = openMenu;
  openMenu = null;
  onClose?.();
  if (el.dataset.leave && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.classList.add("leaving");
    setTimeout(() => el.remove(), 260);
  } else el.remove();
  if (btn) { btn.setAttribute("aria-expanded", "false"); btn.classList.remove("open"); }
}

// "Clean Up": slide the desktop icons and the widget back to their starting places.
function cleanUp() {
  const icons = [...document.querySelectorAll("#icons .icon")], widget = $(".widget"), notesWidget = $(".notes-widget"), photosWidget = $(".photos-widget");
  [...icons, widget, notesWidget, photosWidget].filter(Boolean).forEach((el) => el.classList.add("tidying"));
  icons.forEach((el) => { const p = PROJECTS[+el.dataset.i]; el.style.left = p.x + "%"; el.style.top = p.y + "%"; });
  [widget, notesWidget, photosWidget].forEach((el) => el && delete el.dataset.moved);
  stackWidgets();
  setTimeout(() => document.querySelectorAll(".tidying").forEach((el) => el.classList.remove("tidying")), 650);
}

/* ---------- Notifications (macOS-style) ---------- */
// One central notify() for the whole site. All the words live in notifications.config.js.
//   notify({ id, title, body,
//            app, icon,                                  (optional: default is your name + photo)
//            variant: "reminders" | "messages",          (optional: orange clock / green bubble with "typing…")
//            actions: [{ label, run, remind }],          (optional buttons; remind: true = "Remind me later")
//            instant: true,                              (a reply to something the visitor just did: no queue)
//            valid: () => true });                       (checked again just before showing, e.g. window still open)
// Rules: each id once per session; at least NOTIFY.gap seconds between notifications (the rest wait in a
// queue); up to NOTIFY.maxStack on screen; each hides after NOTIFY.duration seconds (paused while hovered);
// swipe right to dismiss; sound off by default. With Do Not Disturb on nothing pops up, but everything still
// goes to Notification Center (click the clock).
const NOTIFY = {
  gap: 20, duration: 6, maxStack: 3, remindLater: 120, firstDelay: 3, idle: 45, typing: 2.2, lateNight: { from: 23, to: 4 },
  ...(typeof NOTIFY_SETTINGS !== "undefined" ? NOTIFY_SETTINGS : {}),
};
const COPY = typeof NOTIFICATIONS !== "undefined" ? NOTIFICATIONS : {};

// Dev only (localhost, or ?dev in the address): notifyDev helpers + reset shortcuts. ?dev=fast shortens the waits.
const urlParams = new URLSearchParams(location.search);
const DEV = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || urlParams.has("dev");
if (urlParams.get("dev") === "fast") Object.assign(NOTIFY, { gap: 3, idle: 10, remindLater: 15 });

// localStorage / sessionStorage that never throws (e.g. in private browsing)
const store = {
  get(area, key, fallback) { try { const v = window[area].getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(area, key, value) { try { window[area].setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } },
};

const notifs = {
  queue: [],                                                     // waiting for their turn
  visible: [],                                                   // on screen: { n, el, hide }
  lastShown: 0,                                                  // when the last one appeared (ms)
  timer: 0,
  seen: new Set(store.get("sessionStorage", "notify-seen", [])),  // ids shown this session
  history: store.get("sessionStorage", "notify-history", []),     // what Notification Center lists, oldest first
  dnd: store.get("localStorage", "notify-dnd", false),           // Do Not Disturb (kept after a reload)
  sound: store.get("localStorage", "notify-sound", false),       // soft pop, off by default
};

// What the visitor has done, for the triggers.
const track = {
  visits: store.get("localStorage", "visit-count", 0),                  // visits on this browser
  viewed: new Set(store.get("sessionStorage", "notify-viewed", [])),     // projects opened this session
  contacted: store.get("sessionStorage", "notify-contacted", false),     // emailed, called, copied the email or opened Contact
};
if (!store.get("sessionStorage", "visit-counted", false)) {             // one visit per browser session
  track.visits += 1;
  store.set("localStorage", "visit-count", track.visits);
  store.set("sessionStorage", "visit-counted", true);
}
function markContacted() {
  track.contacted = true;
  store.set("sessionStorage", "notify-contacted", true);
}

const NOTIF_VARIANTS = {
  reminders: { app: "Reminders", icon: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="8.5" fill="#ff9500"/><circle cx="18" cy="18" r="10" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M18 12.4V18l3.7 2.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  messages: { app: "Messages", icon: `<svg viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="msg-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#65f37e"/><stop offset="1" stop-color="#0dbd2d"/></linearGradient></defs><rect width="36" height="36" rx="8.5" fill="url(#msg-grad)"/><path d="M18 9c-6 0-10.5 3.8-10.5 8.6 0 2.7 1.4 5 3.6 6.6-.2 1.6-1 3-2.2 4 2.4 0 4.4-.9 5.8-2.1 1 .2 2.1.3 3.3.3 6 0 10.5-3.8 10.5-8.6S24 9 18 9z" fill="#fff"/></svg>` },
};

// fills in the app name, icon and body defaults
function notifShape(n) {
  const v = NOTIF_VARIANTS[n.variant] || {};
  return {
    ...n,
    app: n.app || v.app || PROFILE.name,
    icon: n.icon || v.icon || `<img src="${esc(PROFILE.avatar)}" alt="">`,
    body: n.body ?? n.text ?? "",
    actions: (n.actions || []).filter((a) => a.label),
  };
}

function notify(input) {
  if (!input?.id || !input.title) return false;
  const n = notifShape(input);
  const waiting = notifs.queue.some((q) => q.id === n.id) || notifs.visible.some((v) => v.n.id === n.id);
  if (notifs.seen.has(n.id) || waiting) return false;             // once per session
  if (n.instant) {                                                // a direct reply: now, not after the queue
    if (n.valid && !n.valid()) return false;
    notifs.dnd ? recordNotification(n) : showNotification(n);
    return true;
  }
  notifs.queue.push(n);
  pumpNotifications();
  return true;
}

function pumpNotifications() {
  clearTimeout(notifs.timer);
  notifs.queue = notifs.queue.filter((n) => !n.valid || n.valid());   // drop ones that no longer make sense
  if (notifs.dnd) { notifs.queue.splice(0).forEach(recordNotification); return; }   // quietly to Notification Center
  if (!notifs.queue.length) return;
  const wait = notifs.lastShown + NOTIFY.gap * 1000 - Date.now();
  if (wait > 0) { notifs.timer = setTimeout(pumpNotifications, wait); return; }
  showNotification(notifs.queue.shift());
  pumpNotifications();                                            // schedules the next one
}

function recordNotification(n) {
  notifs.seen.add(n.id);
  notifs.history.push({ id: n.id, app: n.app, icon: n.icon, title: n.title, body: n.body, time: Date.now() });
  store.set("sessionStorage", "notify-seen", [...notifs.seen]);
  store.set("sessionStorage", "notify-history", notifs.history);
  renderNotificationCenter();
}

// "Remind me later": the same notification comes back once, without that button
function remindLater(n) {
  setTimeout(() => notify({ ...n, id: `${n.id}:again`, actions: n.actions.filter((a) => !a.remind) }), NOTIFY.remindLater * 1000);
}

const timeAgo = (t) => {
  const min = Math.floor((Date.now() - t) / 60000);
  if (min < 1) return "now";
  if (min < 60) return `${min} min ago`;
  const hr = Math.floor(min / 60);
  return hr < 24 ? `${hr} hr ago` : new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
};
// icon | app name · time / bold title / body
const notifCard = (n, time, bodyHtml) => `
  <span class="notif-icon">${n.icon || `<img src="${esc(PROFILE.avatar)}" alt="">`}</span>
  <div class="notif-text">
    <div class="notif-head"><span class="notif-app">${esc(n.app || PROFILE.name)}</span><time>${esc(time)}</time></div>
    <b class="notif-title">${esc(n.title)}</b>
    ${bodyHtml ?? (n.body ? `<p class="notif-body">${esc(n.body)}</p>` : "")}
  </div>`;
const typingBubble = (label) => `<p class="notif-body notif-typing"><span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>${esc(label)}</p>`;

function showNotification(n) {
  recordNotification(n);
  notifs.lastShown = Date.now();
  if (notifs.sound) pop();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = document.createElement("div");
  el.className = `notif${n.variant ? ` notif-${n.variant}` : ""}`;
  el.innerHTML = `
    <button class="notif-close" type="button" aria-label="Close notification">${ICONS.tlClose}</button>
    <div class="notif-main"${n.onClick ? ' role="button" tabindex="0"' : ""}>${notifCard(n, "now", n.typing ? typingBubble(n.typing) : null)}</div>
    ${n.actions.length ? `<div class="notif-actions">${n.actions.map((a, i) => `<button class="notif-btn" type="button" data-i="${i}">${esc(a.label)}</button>`).join("")}</div>` : ""}`;
  $("#notif-stack").prepend(el);                                  // newest on top

  // hide after NOTIFY.duration seconds; the countdown waits while it's hovered, focused, or still "typing…"
  let left = NOTIFY.duration * 1000, started = 0, timer = 0, typingTimer = 0;
  let hovered = false, focused = false, ready = !n.typing, gone = false;
  const hold = () => {
    if (!ready || gone) return;
    if (hovered || focused) { if (timer) { clearTimeout(timer); timer = 0; left -= Date.now() - started; } }
    else if (!timer) { started = Date.now(); timer = setTimeout(hide, Math.max(left, 1500)); }
  };
  function hide() {
    if (gone) return;
    gone = true;
    clearTimeout(timer);
    clearTimeout(typingTimer);
    notifs.visible = notifs.visible.filter((v) => v.el !== el);
    el.classList.add("leaving");
    setTimeout(() => el.remove(), calm ? 0 : 340);
  }
  notifs.visible.push({ n, el, hide });
  while (notifs.visible.length > NOTIFY.maxStack) notifs.visible[0].hide();   // too many: the oldest goes
  hold();
  if (n.typing) {                                                 // Messages: "typing…", then the line
    typingTimer = setTimeout(() => {
      $(".notif-typing", el).outerHTML = `<p class="notif-body">${esc(n.body)}</p>`;
      ready = true;
      hold();
    }, NOTIFY.typing * 1000);
  }
  el.addEventListener("pointerenter", () => { hovered = true; hold(); });
  el.addEventListener("pointerleave", () => { hovered = false; hold(); });
  el.addEventListener("focusin", () => { focused = true; hold(); });
  el.addEventListener("focusout", (e) => { if (!el.contains(e.relatedTarget)) { focused = false; hold(); } });

  $(".notif-close", el).addEventListener("click", hide);
  el.querySelectorAll(".notif-btn").forEach((b) => b.addEventListener("click", () => {
    const a = n.actions[+b.dataset.i];
    trackEvent("Notification button", { notification: n.id.split(":")[0], button: a.label });
    hide();
    if (a.remind) remindLater(n);
    a.run?.();
  }));
  if (n.onClick) {
    const main = $(".notif-main", el);
    main.addEventListener("click", () => { hide(); n.onClick(); });
    main.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hide(); n.onClick(); } });
  }

  // drag / swipe it to the right to dismiss (phones: up works too); a short drag springs back
  let drag = null, dragged = false;
  el.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".notif-close")) return;
    // stops the browser's own drag (of the icon / text), which would cancel this one
    if (e.pointerType === "mouse" && !e.target.closest("button")) e.preventDefault();
    drag = { x: e.clientX, y: e.clientY, dx: 0, dy: 0, moved: false };
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x;
    drag.dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(drag.dx, drag.dy) < 6) return;
      drag.moved = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
    }
    const up = isMobile() && drag.dy < 0 && -drag.dy > Math.abs(drag.dx);
    const dist = up ? -drag.dy : Math.max(0, drag.dx);
    el.style.transform = up ? `translateY(${drag.dy}px)` : `translateX(${dist}px)`;
    el.style.opacity = String(1 - Math.min(0.6, dist / 300));
  });
  const release = () => {
    if (!drag) return;
    const { moved, dx, dy } = drag;
    drag = null;
    if (!moved) return;
    el.classList.remove("dragging");
    dragged = true;                                               // the click that ends a drag isn't a click
    setTimeout(() => { dragged = false; }, 0);
    if (dx > 90 || (isMobile() && dy < -40 && -dy > Math.abs(dx))) hide();
    else { el.style.transform = ""; el.style.opacity = ""; }
  };
  el.addEventListener("pointerup", release);
  el.addEventListener("pointercancel", release);
  el.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
}

// A soft "pop" made in the browser (no sound file). Only plays when sounds are switched on.
let audioCtx = null;
function pop() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime, osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(640, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.09);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.16);
  } catch { /* no Web Audio: stay silent */ }
}

// Focus panel (Control Center style), from the moon in the menu bar: Do Not Disturb + notification sounds.
function setDnd(on) {
  notifs.dnd = on;
  store.set("localStorage", "notify-dnd", on);
  const moon = $(".mb-dnd");
  moon?.classList.toggle("on", on);
  moon?.setAttribute("aria-label", `Focus: Do Not Disturb ${on ? "on" : "off"}`);
  if (on) [...notifs.visible].forEach((v) => v.hide());           // anything showing goes away
  pumpNotifications();
}

function openFocusPanel(btn) {
  if (openMenu?.btn === btn) return closeMenu();
  closeMenu();
  const el = document.createElement("div");
  el.className = "cc";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Focus");
  const render = () => {
    el.innerHTML = `
      <div class="cc-tile${notifs.dnd ? " on" : ""}">
        <span class="cc-icon">${ICONS.moon}</span>
        <span class="cc-label"><b>Do Not Disturb</b><small>${notifs.dnd ? "On — notifications go quietly to Notification Center" : "Off"}</small></span>
        <button class="switch" type="button" role="switch" aria-checked="${notifs.dnd}" aria-label="Do Not Disturb" data-set="dnd"></button>
      </div>
      <div class="cc-row">
        <span>Notification sounds</span>
        <button class="switch" type="button" role="switch" aria-checked="${notifs.sound}" aria-label="Notification sounds" data-set="sound"></button>
      </div>`;
    el.querySelectorAll(".switch").forEach((s) => s.addEventListener("click", () => {
      if (s.dataset.set === "dnd") setDnd(!notifs.dnd);
      else {
        notifs.sound = !notifs.sound;
        store.set("localStorage", "notify-sound", notifs.sound);
        if (notifs.sound) pop();                                  // a preview (and lets the browser play sound)
      }
      render();
      $(`[data-set="${s.dataset.set}"]`, el).focus();
    }));
  };
  render();
  document.body.appendChild(el);
  const r = btn.getBoundingClientRect(), w = el.getBoundingClientRect().width;
  el.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + "px";
  el.style.top = r.bottom + 5 + "px";
  btn.setAttribute("aria-expanded", "true");
  btn.classList.add("open");
  openMenu = { el, btn };
}

// Notification Center (from the clock): everything shown this session, newest first.
function openNotificationCenter(btn) {
  if (openMenu?.btn === btn) return closeMenu();
  closeMenu();
  const el = document.createElement("aside");
  el.className = "nc";
  el.dataset.leave = "1";
  el.tabIndex = -1;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Notification Center");
  document.body.appendChild(el);
  renderNotificationCenter();
  const ticker = setInterval(renderNotificationCenter, 30000);   // keeps "2 min ago" up to date
  btn.setAttribute("aria-expanded", "true");
  btn.classList.add("open");
  openMenu = { el, btn, onClose: () => clearInterval(ticker) };
  el.focus({ preventScroll: true });
}

function renderNotificationCenter() {
  const el = document.querySelector(".nc:not(.leaving)");
  if (!el) return;
  const items = [...notifs.history].reverse();
  el.innerHTML = `
    <header class="nc-head">
      <h2>Notifications</h2>
      ${items.length ? `<button class="nc-clear" type="button">Clear all</button>` : ""}
    </header>
    ${items.length
      ? `<ul class="nc-list">${items.map((n) => `<li class="notif">${notifCard(n, timeAgo(n.time))}</li>`).join("")}</ul>`
      : `<p class="nc-empty">No notifications yet</p>`}`;
  $(".nc-clear", el)?.addEventListener("click", () => {
    notifs.history = [];
    store.set("sessionStorage", "notify-history", []);
    renderNotificationCenter();
    el.focus({ preventScroll: true });
  });
}

/* Triggers: what the visitor does → which notification. The text comes from notifications.config.js. */
// copy for one notification, with {project} filled in
function copyFor(key, vars = {}) {
  const c = COPY[key] || {};
  const fill = (s) => String(s ?? "").replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  return { app: c.app, title: fill(c.title), body: fill(c.body), typing: c.typing ? fill(c.typing) : "",
    yes: fill(c.yes), no: fill(c.no), button: fill(c.button), later: fill(c.later) };
}
const projectName = (p) => p.name || p.title;
const realProjects = () => PROJECTS.filter((p) => p.type !== "folder");   // the Gallery folder isn't a project
const stillOpen = (id) => () => wins.has(id);

const NOTICE = {
  welcome: () => ({ id: "welcome", ...copyFor("welcome") }),
  welcomeBack: () => ({ id: "welcome-back", ...copyFor("welcomeBack") }),
  lateNight: () => ({ id: "late-night", ...copyFor("lateNight") }),
  rate: (p) => {
    const c = copyFor("rate", { project: projectName(p) });
    return { id: "rate", ...c, valid: stillOpen(`p:${p.id}`), actions: [
      { label: c.yes, run: () => notify(NOTICE.liked()) },
      { label: c.no, run: () => notify(NOTICE.disliked(p)) },
    ] };
  },
  liked: () => ({ id: "liked", instant: true, ...copyFor("liked") }),
  disliked: (p) => {                                              // suggests one they haven't opened yet
    const others = realProjects().filter((q) => q !== p);
    const q = others.find((o) => !track.viewed.has(o.id)) || others[0];
    const c = copyFor("disliked", { project: projectName(q) });
    return { id: "disliked", instant: true, ...c, actions: [{ label: c.button, run: () => openProject(q) }] };
  },
  end: (p) => {
    const list = realProjects(), next = list[(list.indexOf(p) + 1) % list.length];
    const c = copyFor("end", { project: projectName(next) });
    return { id: "end", ...c, valid: stillOpen(`p:${p.id}`), actions: [{ label: c.button, run: () => openProject(next) }] };
  },
  speedrun: () => ({ id: "speedrun", instant: true, ...copyFor("speedrun") }),
  crush: () => { const c = copyFor("crush"); return { id: "crush", ...c, actions: [{ label: c.button, run: openContact }] }; },
  fitCheck: () => {
    const c = copyFor("fitCheck");
    return { id: "fit-check", ...c, valid: () => wins.has("resume") || wins.has("notes"),
      actions: [{ label: c.yes, run: openContact }, { label: c.no }] };
  },
  reminder: () => {
    const c = copyFor("reminder");
    return { id: "reminder", variant: "reminders", ...c, valid: () => !track.contacted,
      actions: [{ label: c.yes, run: openContact }, { label: c.later, remind: true }] };
  },
  resumeSaved: () => ({ id: "resume-saved", instant: true, ...copyFor("resumeSaved") }),
  emailCopied: () => ({ id: "email-copied", instant: true, ...copyFor("emailCopied") }),
  idle: () => ({ id: "idle", ...copyFor("idle") }),
  exit: () => { const c = copyFor("exit"); return { id: "exit", instant: true, ...c, actions: [{ label: c.button, run: openContact }] }; },
  contact: () => ({ id: "contact-typing", instant: true, variant: "messages", ...copyFor("contact") }),
};

// Project windows: halfway → "do you like this one?", the end → "you made it", too fast → "speedrunning?"
function watchProjectScroll(p, el) {
  const body = $(".win-body", el);
  let firstAt = 0, half = false, end = false, sped = false;
  body.addEventListener("scroll", () => {
    const max = body.scrollHeight - body.clientHeight;
    if (max < 300) return;
    const ratio = body.scrollTop / max, now = Date.now();
    firstAt ||= now;
    if (!sped && ratio > 0.85 && now - firstAt < 3000 && max > body.clientHeight * 3) { sped = true; notify(NOTICE.speedrun()); }
    // waits a moment, so a speedrun doesn't also get asked to rate
    if (!half && ratio >= 0.5) { half = true; setTimeout(() => { if (!sped) notify(NOTICE.rate(p)); }, 2500); }
    if (!end && ratio >= 0.98) { end = true; if (!sped) notify(NOTICE.end(p)); }
  }, { passive: true });
}

function notificationTriggers() {
  // first visit or returning visitor, a few seconds after load (after the lock screen); late night after that
  whenUnlocked(() => setTimeout(() => {
    notify(track.visits > 1 ? NOTICE.welcomeBack() : NOTICE.welcome());
    const h = new Date().getHours(), { from, to } = NOTIFY.lateNight;
    if (from > to ? h >= from || h < to : h >= from && h < to) notify(NOTICE.lateNight());
  }, NOTIFY.firstDelay * 1000));

  // windows opening: projects (count + scroll), Resume, Contact
  let experienceSeen = false;
  document.addEventListener("win:open", ({ detail: { id, el } }) => {
    const p = PROJECTS.find((q) => `p:${q.id}` === id);
    if (p && p.type !== "folder") {
      track.viewed.add(p.id);
      store.set("sessionStorage", "notify-viewed", [...track.viewed]);
      if (track.viewed.size >= 3) notify(NOTICE.crush());
      watchProjectScroll(p, el);
    }
    if (id === "resume") notify(NOTICE.fitCheck());
    if (id === "contact") { markContacted(); notify(NOTICE.contact()); }
  });
  // the Experience note in Notes counts like the Resume
  document.addEventListener("note:show", ({ detail }) => {
    if (detail.title !== "Experience") return;
    experienceSeen = true;
    notify(NOTICE.fitCheck());
  });
  // Resume / Experience closed without getting in touch → a reminder
  document.addEventListener("win:close", ({ detail: { id } }) => {
    const leftCv = id === "resume" || (id === "notes" && experienceSeen);
    if (id === "notes") experienceSeen = false;
    if (leftCv && !track.contacted) notify(NOTICE.reminder());
  });

  // getting in touch: email / phone links; and the resume Download button
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    if (/^(mailto|tel):/.test(a.getAttribute("href"))) markContacted();
    if (a.hasAttribute("download")) notify(NOTICE.resumeSaved());
  }, true);
  // email copied: with the Copy buttons, or by selecting it and copying
  const copied = () => { markContacted(); notify(NOTICE.emailCopied()); };
  document.addEventListener("email:copied", copied);
  document.addEventListener("copy", () => { if (PROFILE.email && String(getSelection()).includes(PROFILE.email)) copied(); });

  // idle: nothing moved for NOTIFY.idle seconds (time in another tab doesn't count)
  let lastMove = Date.now();
  ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach((t) =>
    addEventListener(t, () => { lastMove = Date.now(); }, { capture: true, passive: true }));
  document.addEventListener("visibilitychange", () => { lastMove = Date.now(); });
  const idleCheck = setInterval(() => {
    if (document.hidden || Date.now() - lastMove < NOTIFY.idle * 1000) return;
    clearInterval(idleCheck);
    notify(NOTICE.idle());
  }, 1000);

  // exit intent (desktop): the mouse leaves the page through the top
  const loadedAt = Date.now();
  document.addEventListener("mouseout", (e) => {
    if (e.relatedTarget || e.clientY > 0 || isMobile() || Date.now() - loadedAt < 8000) return;
    notify(NOTICE.exit());
  });
}

function initNotifications() {
  const stack = document.createElement("div");
  stack.className = "notif-stack";
  stack.id = "notif-stack";
  stack.setAttribute("role", "region");
  stack.setAttribute("aria-label", "Notifications");
  stack.setAttribute("aria-live", "polite");
  document.body.appendChild(stack);

  const moon = $(".mb-dnd"), clock = $(".mb-clock");
  moon.addEventListener("click", () => openFocusPanel(moon));
  clock.addEventListener("click", () => openNotificationCenter(clock));
  setDnd(notifs.dnd);
  notificationTriggers();

  if (DEV) {
    // Testing helpers (localhost or ?dev only). In the browser console:
    //   notifyDev.fire("rate")      show any notification now (names: notifyDev.fire() lists them)
    //   notifyDev.track()           visits, projects viewed, contacted, queue…
    //   notifyDev.reset()           forget this session (Alt+Shift+R)   notifyDev.reset(true): brand-new visitor (Alt+Shift+N)
    window.notifyDev = {
      fire(name, projectId) {
        if (!NOTICE[name]) return Object.keys(NOTICE);
        const p = PROJECTS.find((q) => q.id === projectId) || realProjects()[0];
        const n = NOTICE[name](p);
        return notify({ ...n, id: `${n.id}:dev-${Date.now()}`, instant: true, valid: null });
      },
      track: () => ({ visits: track.visits, projectsViewed: [...track.viewed], contacted: track.contacted, dnd: notifs.dnd,
        sound: notifs.sound, queued: notifs.queue.map((n) => n.id), seen: [...notifs.seen] }),
      reset(everything = false) {
        try {
          sessionStorage.clear();
          if (everything) ["visit-count", "notify-dnd", "notify-sound"].forEach((k) => localStorage.removeItem(k));
        } catch { /* storage unavailable */ }
        location.reload();
      },
    };
    addEventListener("keydown", (e) => {
      if (!e.altKey || !e.shiftKey) return;
      if (e.code === "KeyR") { e.preventDefault(); notifyDev.reset(); }
      if (e.code === "KeyN") { e.preventDefault(); notifyDev.reset(true); }
    });
    console.info("[notifications] dev tools: notifyDev.fire(name) · notifyDev.track() · Alt+Shift+R = reset session · Alt+Shift+N = new visitor");
  }
}

/* ---------- Keyboard ---------- */
// Esc closes an open menu first (and nothing else); otherwise it closes the window in front.
addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !openMenu) return;
  const btn = openMenu.btn;
  closeMenu();
  btn?.focus();
  e.stopImmediatePropagation();
}, true);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const active = activeWin();
  if (active) closeWin(active[0]);
});

/* ---------- Live wallpaper ---------- */
// Click an empty part of the desktop → the next wallpaper, swapped instantly (the portraits line up exactly, so
// only the clothes change). Not on phones, and not for a click that only closed a menu or panel.
function wallpaperSwitcher() {
  const fig = $("#figure");
  if (!fig || WALLPAPERS.length < 2) return;
  const imageFor = (w) => {
    const img = new Image(686, 768);
    img.alt = ""; img.src = w.image;
    img.style.webkitMaskImage = img.style.maskImage = `url("${w.mask}")`;
    return img;
  };
  const preload = (i) => { const w = WALLPAPERS[i % WALLPAPERS.length]; new Image().src = w.image; new Image().src = w.mask; };
  let at = 0, busy = false, closing = false;
  addEventListener("load", () => setTimeout(() => preload(1), 1500));
  // capture on window runs before the menus' own close-on-pointerdown, so this still sees them open
  addEventListener("pointerdown", () => { closing = !!openMenu || !!$(".widget.expanded"); }, true);
  desktop.addEventListener("click", async (e) => {
    if (isMobile() || busy || closing || e.target.closest(".icon, .widget, .notes-widget, .photos-widget, .win")) return;
    busy = true;
    at = (at + 1) % WALLPAPERS.length;
    const w = WALLPAPERS[at], old = fig.querySelector("img"), next = imageFor(w);
    const mask = new Image(); mask.src = w.mask;
    await Promise.all([next.decode(), mask.decode()].map((p) => p.catch(() => {})));   // ready first, so no blank frame
    old.replaceWith(next);
    trackEvent("Wallpaper changed");
    preload(at + 1);
    busy = false;
  });
}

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

/* =========================================================
   ANALYTICS — click counts sent to Umami (see index.html).
   Dashboard: cloud.umami.is → your site → Events.
   Only counted on the live site; on localhost each event is logged to the console instead.
   ========================================================= */
function trackEvent(name, data) {
  if (DEV) console.info("[analytics]", name, data || "");
  try { window.umami?.track(name, data); } catch {}
}

function initAnalytics() {
  const projectOf = (id) => PROJECTS.find((q) => `p:${q.id}` === id);
  const where = (node) => node.closest(".dock") ? "Dock"
    : node.closest(".menu, .menubar") ? "Menu"
    : node.closest(".notif, .nc") ? "Notification"
    : node.closest(".win")?.getAttribute("aria-label") || "Desktop";

  // each project gets its own event names, so the dashboard lists them one per row:
  // "Opened: EVOLVE", "Read to end: EVOLVE", "Behance: EVOLVE" (uses the short `name`, else the title)
  const label = (p) => p.name || p.title;

  // windows: projects (and whether they're read to the end), Resume, Contact card, About, Notes
  document.addEventListener("win:open", ({ detail: { id, el } }) => {
    const p = projectOf(id);
    if (p) {
      const project = label(p);
      trackEvent(`Opened: ${project}`);
      // the same open as one event with a "project" property: Umami's Properties view (Events → Properties →
      // "Project opened" → project) then lists every project with its count for whatever day / range is picked
      trackEvent("Project opened", { project });
      const body = $(".win-body", el);
      let done = false;
      body?.addEventListener("scroll", () => {
        const max = body.scrollHeight - body.clientHeight;
        if (!done && max > 300 && body.scrollTop / max >= 0.98) { done = true; trackEvent(`Read to end: ${project}`); }
      }, { passive: true });
      return;
    }
    const named = { resume: "Resume opened", contact: "Contact card opened", about: "About opened", notes: "Notes opened" };
    if (named[id]) trackEvent(named[id]);
  });
  document.addEventListener("note:show", ({ detail }) => trackEvent("Note viewed", { note: detail.title }));
  document.addEventListener("email:copied", () => trackEvent("Email copied"));

  // links: resume download / PDF, email, phone, LinkedIn / Instagram / Behance, Behance project pages
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href"), from = where(a);
    if (a.hasAttribute("download")) return trackEvent("Resume downloaded", { from });
    if (href === PROFILE.resume && !a.hasAttribute("data-resume")) return trackEvent("Resume PDF opened", { from });
    if (href.startsWith("mailto:")) return trackEvent("Email clicked", { from });
    if (href.startsWith("tel:")) return trackEvent("Phone clicked", { from });
    if (!/^https?:/.test(href)) return;
    const link = LINKS.find((l) => l.url === href);
    if (link) return trackEvent(`${link.label} clicked`, { from });
    const project = PROJECTS.find((p) => p.link === href);
    if (project) return trackEvent(`Behance: ${label(project)}`);
    if (href === WIDGET.link) return trackEvent("Vector Portraits widget clicked");
    trackEvent("Outbound link", { url: href, from });
  }, true);
}

/* ---------- Lock screen ---------- */
// Runs fn now, or once the lock screen has been opened.
function whenUnlocked(fn) {
  if (document.documentElement.classList.contains("locked")) document.addEventListener("lock:open", fn, { once: true });
  else fn();
}

// index.html decides whether to lock (computers, first page of the visit) before the page paints; this builds it,
// plays the intro and unlocks on a click or key press. Everything can be skipped at any moment by unlocking.
function lockScreen() {
  const root = document.documentElement, lock = $("#lock");
  if (!lock) return;
  if (!root.classList.contains("locked")) return lock.remove();
  const L = LOCK_SCREEN;
  const letters = (text) => [...text].map((c) => `<span>${esc(c)}</span>`).join("");
  const [first, ...rest] = PROFILE.name.split(" "), nameLines = [first, rest.join(" ")].filter(Boolean);   // two lines
  lock.classList.add("waiting");
  lock.innerHTML = `
    <canvas class="lock-logo" width="${L.logo.w}" height="${L.logo.h}" role="img" aria-label="US logo"></canvas>
    <div class="lock-hero">
      <div class="lock-row">
        <span class="lock-side l"><i></i><span class="lbl" aria-label="${esc(L.left)}">${letters(L.left)}</span></span>
        <h2 class="lock-name" aria-label="${esc(PROFILE.name)}">${nameLines.map((l) =>
          `<span class="line">${[...l].map((c) => `<span class="ch">${esc(c)}</span>`).join("")}</span>`).join("")}</h2>
        <span class="lock-side r"><span class="lbl" aria-label="${esc(L.right)}">${letters(L.right)}</span><i></i></span>
      </div>
    </div>
    <button class="lock-user" type="button" aria-label="Enter the portfolio">
      <img src="${esc(PROFILE.avatar)}" alt="" width="58" height="58" />
      <span class="lock-pill"><span class="lock-msg"></span><span class="lock-caret"></span></span>
    </button>`;
  const q = (sel) => lock.querySelector(sel), msg = q(".lock-msg");

  // typing in the pill: each message types out, waits, then deletes before the next (the last one stays)
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  const type = (i, at) => {
    const text = L.messages[i];
    if (text == null) return;
    [...text].forEach((_, k) => later(at + k * 55, () => { msg.textContent = text.slice(0, k + 1); }));
    if (i === L.messages.length - 1) return;
    const end = at + text.length * 55 + 1500;
    [...text].forEach((_, k) => later(end + k * 30, () => { msg.textContent = text.slice(0, text.length - k - 1); }));
    type(i + 1, end + text.length * 30 + 250);
  };

  // the logo animation: frame i of the sprite sheet drawn on the canvas
  const logo = q(".lock-logo"), ctx = logo.getContext("2d"), sheet = new Image(), last = L.logo.frames - 1;
  const drawFrame = (i) => {
    const { w, h, cols } = L.logo;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(sheet, (i % cols) * w, Math.floor(i / cols) * h, w, h, 0, 0, w, h);
  };
  sheet.src = L.logo.sprite;

  // hovering the name: letters near the mouse get wider and bolder (font width/weight), easing in and out
  const name = q(".lock-name"), chars = [...name.querySelectorAll(".ch")];
  const hover = (() => {
    const v = chars.map(() => 0);
    let px = -1e5, py = -1e5, raf = 0, sweeping = false;
    const frame = () => {
      raf = 0;
      const reach = parseFloat(getComputedStyle(name).fontSize) * 1.7;
      let moving = false;
      chars.forEach((el, i) => {
        const b = el.getBoundingClientRect();
        const d = Math.hypot(px - (b.left + b.width / 2), (py - (b.top + b.height / 2)) * 1.6);
        const k = Math.max(0, 1 - d / reach), target = k * k * (3 - 2 * k);           // smooth falloff
        v[i] += (target - v[i]) * 0.16;
        if (Math.abs(target - v[i]) < 0.002) v[i] = target; else moving = true;
        el.style.fontVariationSettings = `"wdth" ${(115 + 10 * v[i]).toFixed(2)}, "wght" ${(620 + 280 * v[i]).toFixed(1)}`;
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const to = (x, y) => { px = x; py = y; if (!raf) raf = requestAnimationFrame(frame); };
    return {
      move(x, y) { sweeping = false; to(x, y); },
      leave() { to(-1e5, -1e5); },
      // a "virtual mouse" passes over the name from left to right (stops if the visitor moves the mouse)
      sweep(ms) {
        const b = name.getBoundingClientRect(), from = performance.now();
        sweeping = true;
        const step = (now) => {
          if (!sweeping || done) return;
          const t = (now - from) / ms;
          if (t >= 1) { sweeping = false; return to(-1e5, -1e5); }
          to(b.left - b.height + (b.width + 2 * b.height) * t, b.top + b.height / 2);
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
    };
  })();
  lock.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") hover.move(e.clientX, e.clientY); });
  lock.addEventListener("pointerleave", () => hover.leave());

  const t0 = performance.now();
  let done = false;
  const start = (loaded) => {
    if (done) return;
    lock.classList.remove("waiting");
    q(".lock-user").focus({ preventScroll: true });
    if (!loaded) sheet.decode().then(() => drawFrame(last), () => {});   // slow connection: just show the logo when it arrives
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (loaded) drawFrame(last);
      msg.textContent = L.messages.at(-1) || "";
      return;
    }
    const ease = "cubic-bezier(.2,.8,.2,1)";
    const play = (sel, frames, opts) => lock.querySelectorAll(sel).forEach((el, i) =>
      el.animate(frames, { fill: "both", easing: ease, ...opts, delay: (opts.delay || 0) + i * (opts.stagger || 0) }));
    // 1. the logo animation plays in the middle of the screen, big…
    const logoStart = 250, logoEnd = loaded ? logoStart + (L.logo.frames / L.logo.fps) * 1000 : 600;
    if (loaded) {
      const from = performance.now() + logoStart;
      const step = (now) => {
        if (done) return;
        const i = Math.max(0, Math.min(last, Math.floor(((now - from) / 1000) * L.logo.fps)));
        drawFrame(i);
        if (i < last) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    const r = logo.getBoundingClientRect(), dy = innerHeight / 2 - (r.top + r.height / 2);
    // 2. …then shrinks up to the top of the screen
    logo.animate([{ transform: `translateY(${dy}px) scale(2)` }, { transform: "none" }], { duration: 850, delay: logoEnd + 50, fill: "both", easing: "cubic-bezier(.7,0,.2,1)" });
    // 3. the name rises letter by letter; the lines grow and the side labels type in; then a bold wave runs
    //    across the name once (the same effect as hovering it)
    const nameAt = logoEnd + 450, n = chars.length;
    play(".lock-name .ch", [{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 750, delay: nameAt, stagger: 45 });
    play(".lock-side i", [{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 900, delay: nameAt + 300 });
    play(".lock-side.l .lbl span", [{ opacity: 0 }, { opacity: 1 }], { duration: 60, delay: nameAt + 500, stagger: 28, easing: "linear" });
    play(".lock-side.r .lbl span", [{ opacity: 0 }, { opacity: 1 }], { duration: 60, delay: nameAt + 500, stagger: 28, easing: "linear" });
    later(nameAt + 750 + n * 45 + 300, () => hover.sweep(1500));
    // 4. the photo + pill (which says hello first)
    play(".lock-user", [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: 300 });
    type(0, 700);
  };
  // wait for the logo animation and the name's font to load (up to 3 s; after that the rest plays anyway and the
  // logo appears when it can)
  const font = document.fonts ? document.fonts.load(`600 100px "Archivo"`).catch(() => {}) : Promise.resolve();
  Promise.race([Promise.all([sheet.decode(), font]).then(() => true), new Promise((r) => setTimeout(() => r(false), 3000))])
    .catch(() => false).then((loaded) => requestAnimationFrame(() => start(loaded)));

  const unlock = (quick) => {
    if (done) return;
    done = true;
    store.set("sessionStorage", "lock-seen", true);
    timers.forEach(clearTimeout);
    trackEvent("Lock screen opened", { seconds: Math.round((performance.now() - t0) / 1000) });
    const finish = () => {
      root.classList.remove("locked");
      lock.remove();
      removeEventListener("keydown", onKey, true);
      document.dispatchEvent(new Event("lock:open"));
    };
    if (quick || matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    lock.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: "ease", fill: "forwards" }).finished.then(finish);
    lock.querySelectorAll(".lock-logo, .lock-hero, .lock-user").forEach((el) =>
      el.animate([{}, { transform: "translateY(-30px) scale(.98)" }], { duration: 500, easing: "ease-in", fill: "forwards" }));
  };
  // any key opens it (not shortcuts like ⌘R), and nothing else on the page reacts to that key
  const onKey = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || ["Shift", "Meta", "Control", "Alt", "Tab"].includes(e.key)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    unlock();
  };
  addEventListener("keydown", onKey, true);
  lock.addEventListener("click", () => unlock());
  // made narrow (phone size): no lock screen there
  const narrow = matchMedia("(max-width: 700px)");
  narrow.addEventListener("change", () => { if (narrow.matches) unlock(true); });
}

renderMenubar();
initAnalytics();
lockScreen();
initNotifications();
renderIcons();
renderWidget();
renderNotesWidget();
renderPhotosWidget();
stackWidgets();
let stackFrame;
addEventListener("resize", () => { cancelAnimationFrame(stackFrame); stackFrame = requestAnimationFrame(stackWidgets); });
document.fonts?.ready.then(stackWidgets);
renderDock();
liveWallpaper();
wallpaperSwitcher();

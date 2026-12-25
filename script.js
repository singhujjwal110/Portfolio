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
  phoneMessages: ["Hey there!", "Swipe up or tap to enter"],   // on phones, where it slides up like an iPhone's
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

// Paint the desktop (computers only): press and drag on an empty part of the desktop to paint — never on the
// portrait, icons, widgets, windows or dock (paint goes behind them). A plain click still changes the portrait's clothes.
// The paint can (bottom left) opens a colour wheel; the brush opens the brush type, the size and Undo / Redo.
//   opacity: the most opaque the paint can ever be (0.5 = 50%)
//   color, brush, size: what it starts with. brush: "spray" | "rectangle" | "round" | "marker"
//   collect: also send each visitor's painting to your private gallery (/paintings/; needs the Vercel Blob store —
//            see api/paintings.js). notice: the line under both paint panels that tells visitors.
const PAINT = {
  show: true, opacity: 0.5, color: "#e5392b", brush: "round", size: 18, minSize: 2, maxSize: 80,
  collect: true, notice: "Paintings left on this desktop are shared with {name}.",
  // the handwritten hint above the paint kit (one line each); it fades away at the visitor's first stroke
  hint: ["This desktop is your canvas!", "Drag anywhere to paint.", "Colours & brushes here"],
};

// Snowfall: snow drifts down the desktop — small far-off flakes behind the portrait, bigger ones in
// front — and on computers the front ones settle on the portrait's head and shoulders, piling up where it's flat enough and
// sliding off where it's steep. Changing the clothes shakes it all off, and it starts settling again. Phones have
// no portrait, so there it just falls (in a soft blue-grey, so it shows on their white wall).
//   amount: how much snow (1 = normal, 0.5 = half)   depth: the deepest it piles, as a share of the portrait's height
//   portrait: which portrait (in WALLPAPERS, 1 = first) the desktop opens with while the snow is on — 2 = the black hoodie
const SNOW = { show: true, amount: 1, depth: 0.018, portrait: 2 };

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
      : [{ label: `About ${PROFILE.name}`, run: openAbout }, { label: "Resume…", run: openResume }, { label: "Notes", run: openNotes }, "-",
         ...(PAINT?.show ? [{ label: "Save Desktop as Image", run: () => saveDesktopImage() }] : []), { label: "Clean Up", run: cleanUp }],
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
// Snapshot mode (/?snapshot, set in index.html): the private gallery loads the desktop in a hidden frame to take a
// picture of a visitor's painting on it. No lock screen, notifications, analytics, drifting wallpaper, and the
// visitor's own painting in this browser is neither shown nor touched. See paintDesktop → snapshotDesktop.
const SNAPSHOT = document.documentElement.classList.contains("snapshot-mode");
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
  painted: () => ({ id: "painted", instant: true, ...copyFor("painted") }),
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
  // winter (SNOW on): open on the winter portrait instead — swapped before it has loaded, so the first one never shows
  const winter = SNOW.show && SNOW.portrait > 1 && WALLPAPERS[SNOW.portrait - 1];
  if (winter && !SNAPSHOT) {
    at = SNOW.portrait - 1;
    const img = fig.querySelector("img");
    img.src = winter.image;
    img.style.webkitMaskImage = img.style.maskImage = `url("${winter.mask}")`;
  }
  addEventListener("load", () => setTimeout(() => preload(at + 1), 1500));
  // capture on window runs before the menus' own close-on-pointerdown, so this still sees them open
  addEventListener("pointerdown", () => { closing = !!openMenu || !!$(".widget.expanded") || !!$(".paint-pop:not([hidden])"); }, true);
  desktop.addEventListener("click", async (e) => {
    if (isMobile() || busy || closing || paintState.drew || e.target.closest(".icon, .widget, .notes-widget, .photos-widget, .win")) return;
    busy = true;
    at = (at + 1) % WALLPAPERS.length;
    const w = WALLPAPERS[at], old = fig.querySelector("img"), next = imageFor(w);
    const mask = new Image(); mask.src = w.mask;
    await Promise.all([next.decode(), mask.decode()].map((p) => p.catch(() => {})));   // ready first, so no blank frame
    old.replaceWith(next);
    document.dispatchEvent(new CustomEvent("wallpaper:change", { detail: { mask: w.mask } }));   // (the snow shakes off)
    trackEvent("Wallpaper changed");
    preload(at + 1);
    busy = false;
  });
}

/* ---------- Paint the desktop (settings: PAINT at the top) ---------- */
// The paint goes on a canvas inside the wallpaper layer, behind the portrait and below the icons, widgets, windows
// and dock — so none of those can be painted on — and it drifts with the wallpaper. A stroke can't start on the
// portrait either: its mask PNG tells which pixels are the portrait (the empty space around it can be painted).
// The canvas is shown at PAINT.opacity, so no paint is ever more opaque than that, however many coats.
// A stroke only starts once the mouse has moved a few pixels, so a plain click still changes the clothes.
const paintState = { drew: false };       // true after a press that dragged or painted (wallpaperSwitcher then ignores the click)
const BRUSHES = [
  { id: "spray", label: "Spray", icon: `<svg viewBox="0 0 24 24" aria-hidden="true">${[[12,12,1.6],[8,9,1.1],[15,8,1],[16,14,1.2],[9,15,1],[12,6,.8],[5,12,.8],[19,11,.8],[12,18,.9],[7,6,.6],[17,18,.7],[6,17,.6],[18,5,.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</svg>` },
  { id: "rectangle", label: "Rectangle", icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8.5" width="16" height="7" rx="1"/></svg>` },
  { id: "round", label: "Round", icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg>` },
  { id: "marker", label: "Marker", icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="12" r="6" opacity=".55"/><circle cx="14.5" cy="12" r="6" opacity=".55"/></svg>` },
];
const PAINT_ICONS = {
  can: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="pk-tin" x1="0" x2="1"><stop offset="0" stop-color="#c3c7ce"/><stop offset=".3" stop-color="#fff"/><stop offset=".62" stop-color="#f1f2f4"/><stop offset="1" stop-color="#b4b8c0"/></linearGradient>
      <linearGradient id="pk-rim" x1="0" x2="1"><stop offset="0" stop-color="#9ea3ab"/><stop offset=".4" stop-color="#eef0f2"/><stop offset="1" stop-color="#8f949c"/></linearGradient>
    </defs>
    <path d="M10.5 30C6 30 4.5 22 10 18" fill="none" stroke="#9ea3ab" stroke-width="2" stroke-linecap="round"/>
    <path d="M51.5 30c4.5 0 6-8 .5-12" fill="none" stroke="#9ea3ab" stroke-width="2" stroke-linecap="round"/>
    <path d="M11 16h40v40.5c0 2.2-9 3.5-20 3.5s-20-1.3-20-3.5z" fill="url(#pk-tin)"/>
    <path d="M11 55.5c0 2.2 9 3.5 20 3.5s20-1.3 20-3.5V57c0 2.2-9 3.5-20 3.5S11 59.2 11 57z" fill="#a9aeb6"/>
    <ellipse cx="31" cy="16" rx="20" ry="4.6" fill="url(#pk-rim)"/>
    <ellipse cx="31" cy="16" rx="17.4" ry="3.3" class="pk-paint" style="filter: brightness(.72)"/>
    <path class="pk-paint" d="M11.2 17.4c5 2.6 14 3.3 19.8 3.3s14.8-.7 19.8-3.3v5.4c0 1.4-1.2 2-2.1.9-.8-1-2.1-.6-2.1.8v3.2a1.6 1.6 0 0 1-3.2 0v-2.3c0-1.2-1.5-1.5-2.1-.4-.7 1.2-2.4 1.1-2.8-.2-.3-1-1.8-1-1.9.2v19.6a2 2 0 0 1-4 0V24.2c0-1.1-1.5-1.4-2-.3-.6 1.2-2.3 1.2-2.7 0-.3-.9-1.7-.9-1.8.2v12.2a1.9 1.9 0 0 1-3.8 0v-10c0-1-1.3-1.2-1.8-.4-.6.9-2 .6-2-.5z"/>
    <path d="M32.6 26v15M21.5 27.5v6" stroke="#fff" stroke-opacity=".55" stroke-width=".9" stroke-linecap="round"/>
  </svg>`,
  brush: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="pk-wood" x1="0" x2="1"><stop offset="0" stop-color="#d9a24f"/><stop offset=".45" stop-color="#f3d08f"/><stop offset="1" stop-color="#c98d3a"/></linearGradient>
      <linearGradient id="pk-steel" x1="0" x2="1"><stop offset="0" stop-color="#7d828a"/><stop offset=".45" stop-color="#e3e6ea"/><stop offset="1" stop-color="#6f747c"/></linearGradient>
      <linearGradient id="pk-hair" x1="0" x2="1"><stop offset="0" stop-color="#d6c08f"/><stop offset=".5" stop-color="#f1e3c0"/><stop offset="1" stop-color="#c9b17d"/></linearGradient>
    </defs>
    <g transform="rotate(28 32 32)">
      <path d="M32 2c3.4 6.5 5.4 15.5 5.4 24.5V34H26.6v-7.5C26.6 17.5 28.6 8.5 32 2z" fill="url(#pk-wood)"/>
      <rect x="24.5" y="33.5" width="15" height="10" rx="1.6" fill="url(#pk-steel)"/>
      <path d="M24.5 37.2h15M24.5 40h15" stroke="#5f646b" stroke-opacity=".5" stroke-width=".7"/>
      <path d="M24.8 43.5h14.4l1.4 13.2c.1 1.6-1 2.8-2.6 2.8H26c-1.6 0-2.7-1.2-2.6-2.8z" fill="url(#pk-hair)"/>
      <path class="pk-paint" d="M23.9 52.5h16.2l.5 4.2c.1 1.6-1 2.8-2.6 2.8H26c-1.6 0-2.7-1.2-2.6-2.8z"/>
      <path d="M28 45v8M32 45v8.5M36 45v8" stroke="#a8925f" stroke-opacity=".6" stroke-width=".6"/>
    </g>
  </svg>`,
};

function paintDesktop() {
  const P = PAINT, wp = $("#wallpaper"), icons = $("#icons");
  if (!P?.show || !wp) return;
  const st = { color: P.color, brush: P.brush, size: P.size };
  let syncHistory = () => {};               // set once the Undo / Redo buttons exist
  let hint = null;                          // the "you can paint here" note (see PAINT.hint), until the first stroke

  // two canvases: the painting, and the marker stroke being drawn (shown lighter, added to the painting at the end)
  const canvas = document.createElement("canvas"), live = document.createElement("canvas");
  canvas.className = "paint-canvas";
  live.className = "paint-canvas";
  canvas.style.opacity = P.opacity;
  live.style.opacity = P.opacity * PaintEngine.MARKER_ALPHA;
  wp.prepend(canvas, live);                // before the figure, so the portrait covers the paint
  const ctx = canvas.getContext("2d"), lctx = live.getContext("2d");
  let dpr = 0;

  // Every stroke is kept as a small record (brush, colour, size, points; spray also a random seed), so Undo can
  // redraw the painting without it and Redo can draw it again. Sizes and points are in canvas pixels.
  const strokes = [], undone = [];
  let cur = null, spot = null, sprayTimer = 0;
  const { puff, seg, settle, replay, along, seeded } = PaintEngine.painter(ctx, lctx, () => dpr);   // paint-engine.js
  const redraw = () => { ctx.clearRect(0, 0, canvas.width, canvas.height); strokes.forEach(replay); };

  const begin = (p) => {
    dropHint();
    cur = { brush: st.brush, color: st.color, size: st.size * dpr, seed: (Math.random() * 2 ** 32) >>> 0, pts: [p], last: p };
    if (cur.brush === "spray") {
      cur.rand = seeded(cur.seed); puff(cur, p); spot = p;
      sprayTimer = setInterval(() => { cur.pts.push(spot); puff(cur, spot); }, 35);   // keeps spraying while held still
    } else seg(cur, p, p);
  };
  const extend = (p) => {
    if (cur.brush === "spray") along(cur.last, p, Math.max(2, cur.size / 4), (q) => { cur.pts.push(q); puff(cur, q); });
    else { seg(cur, cur.pts[cur.pts.length - 1], p); cur.pts.push(p); }
    cur.last = spot = p;
  };
  let tracked = false;
  const finish = () => {
    clearInterval(sprayTimer);
    settle(cur);
    delete cur.rand; delete cur.last;
    strokes.push(cur);
    undone.length = 0;                       // a new stroke ends the Redo trail
    if (!tracked) {
      tracked = true;
      trackEvent("Painted on the desktop", { brush: cur.brush });
      if (P.collect) setTimeout(() => notify(NOTICE.painted()), 1200);   // tells them it's shared (once per visit)
    }
    cur = null;
    syncHistory();
    save();
  };
  const undo = () => { if (!strokes.length) return; undone.push(strokes.pop()); redraw(); syncHistory(); save(); };
  const redo = () => { if (!undone.length) return; const s = undone.pop(); strokes.push(s); replay(s); syncHistory(); save(); };

  // The painting is kept in the visitor's browser (localStorage), so it's still there when they come back — as the
  // strokes, so Undo still works and it's redrawn sharp at any screen size. Saved a moment after each change and
  // when the page is left.
  const KEY = "desktop-painting";
  let saveTimer = 0;
  const write = () => {
    clearTimeout(saveTimer);
    if (SNAPSHOT) return;
    try {
      if (!strokes.length) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify(PaintEngine.encode(strokes, canvas.width, canvas.height, dpr)));
    } catch {}                               // storage full or blocked (private mode): the painting just isn't kept
  };
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(write, 400); queueSend(); };
  const restore = () => {
    if (SNAPSHOT) return;
    try {
      strokes.push(...PaintEngine.decode(JSON.parse(localStorage.getItem(KEY) || "null"), canvas.width, canvas.height, dpr));
      redraw();
      syncHistory();
    } catch {}
  };

  // Collection (PAINT.collect): the painting is also sent to the private gallery (api/paintings.js → /paintings/),
  // a few seconds after the last change and when the page is left. Each browser has its own random id, so a
  // visitor's painting is updated, not duplicated, and undoing everything removes it. Nothing else is sent
  // (no name, no IP address) — just the strokes, the screen size and which portrait was showing.
  // Not on localhost / ?dev. The panels and a notification tell visitors (see PAINT.collect).
  const ID_KEY = "painting-id", ENDPOINT = "/api/paintings", BEACON_MAX = 60000;
  let sendTimer = 0, unsent = false, fallbackId = "";
  const visitorId = () => {
    const make = () => crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
    try {
      let id = localStorage.getItem(ID_KEY);
      if (!id) { id = make(); localStorage.setItem(ID_KEY, id); }
      return id;
    } catch { return (fallbackId ||= make()); }
  };
  const sitePath = (u) => { try { return new URL(u, location.href).pathname.replace(/^\//, ""); } catch { return ""; } };
  const payload = () => {
    const img = $("#figure img");
    return JSON.stringify({
      id: visitorId(), vw: innerWidth, vh: innerHeight, opacity: P.opacity,
      wallpaper: img ? { image: sitePath(img.getAttribute("src")), mask: sitePath(maskUrl(img)) } : null,
      ...PaintEngine.encode(strokes, canvas.width, canvas.height, dpr),
    });
  };
  const send = (leaving) => {
    clearTimeout(sendTimer);
    if (!unsent || !P.collect || DEV || SNAPSHOT) return;
    unsent = false;
    const body = payload();
    if (leaving && navigator.sendBeacon && body.length < BEACON_MAX && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "application/json" }))) return;
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: body.length < BEACON_MAX })
      .then((r) => { if (!r.ok) unsent = true; }).catch(() => { unsent = true; });
  };
  function queueSend() { unsent = true; clearTimeout(sendTimer); sendTimer = setTimeout(() => send(false), 4000); }
  addEventListener("pagehide", () => { write(); send(true); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { write(); send(true); } });

  // size the canvases to the wallpaper; on resize the painting keeps its place on the portrait (centred across,
  // on the bottom) and is redrawn sharp from the strokes
  const fit = () => {
    const r = Math.min(devicePixelRatio || 1, 2), W = Math.round(wp.clientWidth * r), H = Math.round(wp.clientHeight * r);
    if (!W || !H || (canvas.width === W && canvas.height === H)) return;
    if (dpr) {
      const k = r / dpr, dx = (W - canvas.width * k) / 2, dy = H - canvas.height * k;
      for (const s of [...strokes, ...undone]) { s.size *= k; s.pts = s.pts.map((p) => ({ x: p.x * k + dx, y: p.y * k + dy })); }
    }
    canvas.width = live.width = W; canvas.height = live.height = H; dpr = r;
    redraw();
  };
  fit();
  addEventListener("resize", () => { if (!cur) fit(); });

  // only an empty part of the desktop can be painted: the desktop itself, the icons layer, the wallpaper — and not
  // the portrait. The portrait's current mask (alpha) is read once per wallpaper to tell its pixels from the space around it.
  const fig = $("#figure"), masks = new Map();
  function maskUrl(img) { return (img.style.maskImage || img.style.webkitMaskImage || "").match(/url\(["']?(.*?)["']?\)/)?.[1] || ""; }
  let lastMask = null;                       // the portraits line up exactly, so any loaded mask will do meanwhile
  const maskOf = (img) => {
    const url = maskUrl(img);
    if (!url) return null;
    if (!masks.has(url)) {
      masks.set(url, null);
      const m = new Image();
      m.onload = () => {
        const c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
        c.width = m.naturalWidth; c.height = m.naturalHeight; x.drawImage(m, 0, 0);
        masks.set(url, lastMask = { w: c.width, h: c.height, a: x.getImageData(0, 0, c.width, c.height).data });
      };
      m.src = url;
    }
    return masks.get(url);
  };
  const onPortrait = (x, y) => {
    const img = fig?.querySelector("img");
    if (!img) return false;
    const b = img.getBoundingClientRect();
    if (x < b.left || x >= b.right || y < b.top || y >= b.bottom) return false;
    const m = maskOf(img) || lastMask;
    if (!m) return true;                     // no mask loaded yet: the whole picture counts as the portrait
    const mx = Math.floor((x - b.left) / b.width * m.w), my = Math.floor((y - b.top) / b.height * m.h);
    return m.a[(my * m.w + mx) * 4 + 3] > 40;
  };
  const paintable = (e) => (e.target === desktop || e.target === icons || wp.contains(e.target)) && !onPortrait(e.clientX, e.clientY);
  if (fig?.querySelector("img")) maskOf(fig.querySelector("img"));   // load the first mask now, so it's ready for the first stroke
  const at = (x, y) => { const b = canvas.getBoundingClientRect(); return { x: (x - b.left) * canvas.width / b.width, y: (y - b.top) * canvas.height / b.height }; };

  // the brush outline that follows the mouse over the paintable desktop
  const ring = document.createElement("div");
  ring.className = "paint-ring";
  ring.hidden = true;
  document.body.append(ring);
  const sizeRing = () => {
    ring.style.width = st.size + "px";
    ring.style.height = (st.brush === "rectangle" ? Math.max(2, st.size * 0.3) : st.size) + "px";
    ring.classList.toggle("square", st.brush === "rectangle");
  };
  sizeRing();

  // pointer: press on the desktop, then a stroke starts once it has moved 4px
  let stroke = null, blocked = false, press = null;
  addEventListener("pointerdown", () => { blocked = !!openMenu || !!$(".widget.expanded"); }, true);
  desktop.addEventListener("pointerdown", (e) => {
    paintState.drew = false;
    press = { x: e.clientX, y: e.clientY };
    if (isMobile() || blocked || e.button !== 0 || !paintable(e)) return;
    stroke = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false };
  });
  addEventListener("pointermove", (e) => {
    const over = !isMobile() && e.pointerType !== "touch" && (stroke?.on || paintable(e));
    ring.hidden = !over;
    desktop.classList.toggle("painting", !!over);
    if (over) ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) >= 4) paintState.drew = true;   // a drag, not a click
    if (!stroke || e.pointerId !== stroke.id) return;
    if (!stroke.on) {
      if (Math.hypot(e.clientX - stroke.x, e.clientY - stroke.y) < 4) return;
      stroke.on = paintState.drew = true;
      try { desktop.setPointerCapture(e.pointerId); } catch {}
      fit();
      begin(at(stroke.x, stroke.y));
    }
    const evs = e.getCoalescedEvents?.() || [];
    for (const ev of evs.length ? evs : [e]) extend(at(ev.clientX, ev.clientY));
  });
  const end = (e) => {
    press = null;
    if (!stroke || e.pointerId !== stroke.id) return;
    if (stroke.on) finish();
    stroke = null;
  };
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);
  document.addEventListener("mouseleave", () => { ring.hidden = true; });

  // the paint can + brush, bottom left, each opening a small panel above it
  const note = P.collect ? `<p class="pk-note">${esc(P.notice.replace("{name}", PROFILE.name.split(" ")[0]))}</p>` : "";
  const kit = document.createElement("div");
  kit.className = "paint-kit";
  kit.innerHTML = `
    <button class="pk-btn" type="button" data-pop="color" aria-label="Paint colour" aria-expanded="false" title="Paint colour">${PAINT_ICONS.can}</button>
    <button class="pk-btn" type="button" data-pop="brush" aria-label="Brush" aria-expanded="false" title="Brush">${PAINT_ICONS.brush}</button>
    <div class="paint-pop" data-for="color" role="dialog" aria-label="Paint colour" hidden>
      <div class="pk-wheel-wrap"><canvas class="pk-wheel" width="320" height="320" aria-label="Colour wheel"></canvas><span class="pk-dot"></span></div>
      <label class="pk-label">Brightness<input class="pk-light" type="range" min="0" max="100" step="1"></label>
      <div class="pk-now"><span class="pk-chip"></span><span class="pk-hex"></span></div>
      ${note}
    </div>
    <div class="paint-pop" data-for="brush" role="dialog" aria-label="Brush" hidden>
      <p class="pk-label">Brush</p>
      <div class="pk-types">${BRUSHES.map((b) => `<button type="button" data-brush="${b.id}" aria-pressed="false">${b.icon}<span>${b.label}</span></button>`).join("")}</div>
      <label class="pk-label">Size <output class="pk-size-out"></output><input class="pk-size" type="range" min="${P.minSize}" max="${P.maxSize}" step="1"></label>
      <div class="pk-history">
        <button class="pk-hist" type="button" data-hist="undo" disabled title="Undo (⌘Z)"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3 2.5 6l3 3M2.8 6H10a3.5 3.5 0 0 1 0 7H7"/></svg>Undo</button>
        <button class="pk-hist" type="button" data-hist="redo" disabled title="Redo (⇧⌘Z)">Redo<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3l3 3-3 3M13.2 6H6a3.5 3.5 0 0 0 0 7h3"/></svg></button>
      </div>
      <button class="pk-save" type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.8 7.3 8 10.5l3.2-3.2M3 12.5v1h10v-1"/></svg><span>Save as image</span></button>
      ${note}
    </div>`;
  document.body.append(kit);

  const pops = [...kit.querySelectorAll(".paint-pop")], btns = [...kit.querySelectorAll(".pk-btn")];
  const show = (which) => {
    pops.forEach((p) => { p.hidden = p.dataset.for !== which; });
    btns.forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.pop === which)));
  };
  btns.forEach((b) => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    show(open ? null : b.dataset.pop);
    if (!open) { if (b.dataset.pop === "color") drawWheel(); trackEvent("Paint panel opened", { panel: b.dataset.pop }); }
  }));
  addEventListener("pointerdown", (e) => { if (!kit.contains(e.target)) show(null); }, true);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && pops.some((p) => !p.hidden)) show(null); });

  // colour: a hue/saturation wheel + brightness (HSV)
  const hsv2hex = (h, s, v) => {
    const f = (n) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
    return "#" + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
  };
  const hex2hsv = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
    const h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
  };
  const hsv = hex2hsv(st.color);
  const wheel = $(".pk-wheel", kit), wctx = wheel.getContext("2d"), dot = $(".pk-dot", kit), light = $(".pk-light", kit);
  let wheelV = -1;
  function drawWheel() {
    if (wheelV === hsv.v) return;
    wheelV = hsv.v;
    const S = wheel.width, c = S / 2, img = wctx.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const dx = x - c + 0.5, dy = y - c + 0.5, d = Math.hypot(dx, dy) / c, i = (y * S + x) * 4;
      if (d > 1) continue;
      const hex = hsv2hex((Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, d, hsv.v);
      img.data[i] = parseInt(hex.slice(1, 3), 16); img.data[i + 1] = parseInt(hex.slice(3, 5), 16); img.data[i + 2] = parseInt(hex.slice(5, 7), 16);
      img.data[i + 3] = d > 0.985 ? Math.round(255 * (1 - d) / 0.015) : 255;   // soft edge
    }
    wctx.putImageData(img, 0, 0);
  }
  const setColor = () => {
    st.color = hsv2hex(hsv.h, hsv.s, hsv.v);
    kit.style.setProperty("--paint", st.color);
    $(".pk-chip", kit).style.background = st.color;
    $(".pk-hex", kit).textContent = st.color.toUpperCase();
    const a = hsv.h * Math.PI / 180;
    dot.style.left = 50 + Math.cos(a) * hsv.s * 50 + "%";
    dot.style.top = 50 + Math.sin(a) * hsv.s * 50 + "%";
    dot.style.background = st.color;
    light.style.setProperty("--hue", hsv2hex(hsv.h, hsv.s, 1));
  };
  light.value = Math.round(hsv.v * 100);
  setColor();
  const pick = (e) => {
    const b = wheel.getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2;
    hsv.h = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
    hsv.s = Math.min(1, Math.hypot(dx, dy) / (b.width / 2));
    if (hsv.v < 0.15) { hsv.v = 1; light.value = 100; drawWheel(); }     // picking a colour on a black wheel: light it up
    setColor();
  };
  wheel.addEventListener("pointerdown", (e) => { wheel.setPointerCapture(e.pointerId); pick(e); });
  wheel.addEventListener("pointermove", (e) => { if (wheel.hasPointerCapture(e.pointerId)) pick(e); });
  light.addEventListener("input", () => { hsv.v = light.value / 100; drawWheel(); setColor(); });

  // brush: type + size + clear
  const sizeIn = $(".pk-size", kit), sizeOut = $(".pk-size-out", kit);
  const setBrush = () => {
    kit.querySelectorAll("[data-brush]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.brush === st.brush)));
    sizeIn.value = st.size;
    sizeOut.textContent = st.size + " px";
    sizeRing();
  };
  setBrush();
  kit.querySelectorAll("[data-brush]").forEach((b) => b.addEventListener("click", () => { st.brush = b.dataset.brush; setBrush(); }));
  sizeIn.addEventListener("input", () => { st.size = +sizeIn.value; setBrush(); });

  // Undo / Redo: the buttons, and ⌘Z / ⇧⌘Z (Ctrl+Z / Ctrl+Y on Windows) — not while typing in a field
  const histBtn = (h) => $(`[data-hist="${h}"]`, kit);
  syncHistory = () => { histBtn("undo").disabled = !strokes.length; histBtn("redo").disabled = !undone.length; };
  restore();
  $(".pk-save", kit).addEventListener("click", () => saveDesktopImage($(".pk-save span", kit)));

  // The hint (PAINT.hint): a note "written" on the desktop just above the paint kit, under the Notes widget, with an
  // arrow down to the kit. It writes itself in once the desktop is open and fades away at the first stroke — and stays
  // away on later visits once they've painted. Not on phones, in snapshot mode, or where there isn't room for it.
  const HINT_KEY = "paint-hint-done";
  const hintDone = () => { try { return localStorage.getItem(HINT_KEY) === "1"; } catch { return false; } };
  if (P.hint?.length && !SNAPSHOT && !strokes.length && !hintDone()) {
    hint = document.createElement("div");
    hint.className = "paint-hint";
    hint.innerHTML = P.hint.map((t, i) => `<span class="ph-line" style="--i:${i}">${esc(t)}</span>`).join("") +
      `<svg class="ph-arrow" aria-hidden="true"><path/></svg>`;
    icons.append(hint);
    placeHint();
    addEventListener("resize", placeHint);
    document.fonts?.ready.then(placeHint);
    whenUnlocked(() => setTimeout(() => hint?.classList.add("in"), 600));
  }

  function placeHint() {
    if (!hint) return;
    // Sits just above the kit, in the gap under the Notes widget, with an arrow from the end of the last line down to
    // the brushes. Layout positions (offset*), not the on-screen box, so the widgets' entrance animation can't throw
    // it off.
    const notes = $(".notes-widget"), wrapTop = icons.getBoundingClientRect().top, kitTop = kit.getBoundingClientRect().top - wrapTop;
    const left = notes ? notes.offsetLeft + 8 : kit.offsetLeft, width = notes ? notes.offsetWidth - 16 : 250;
    const ceiling = notes ? notes.offsetTop + notes.offsetHeight + 16 : kitTop - 220, DROP = 30;   // room left for the arrow
    const room = kitTop - DROP - ceiling;
    const lines = [...hint.querySelectorAll(".ph-line")];
    Object.assign(hint.style, { left: `${left}px`, width: `${width}px` });
    hint.hidden = false;                     // (measured while showing)
    // the biggest handwriting (26px down to 16px) whose lines fit across and fit the height
    let size = 26;
    const fits = () => lines.every((l) => l.offsetWidth <= width - 24) && hint.offsetHeight <= room;
    do { hint.style.fontSize = `${size}px`; } while (!fits() && --size >= 16);
    if (isMobile() || size < 16) { hint.hidden = true; return; }
    const top = kitTop - DROP - hint.offsetHeight;
    hint.style.top = `${top}px`;
    // the arrow: a curl from just past the last line down to between the paint can and the brush
    const last = lines[lines.length - 1], brush = kit.querySelectorAll(".pk-btn")[1] || kit;
    const sx = last.offsetLeft + last.offsetWidth + 8, sy = last.offsetTop + last.offsetHeight * 0.5;
    const ex = kit.offsetLeft + brush.offsetLeft + brush.offsetWidth * 0.2 - left, ey = kitTop - top + 2;
    const cx = Math.max(sx, ex) + 14, cy = ey - 2;
    const a = Math.atan2(ey - cy, ex - cx), head = (t) => `${ex + 9 * Math.cos(a + t)} ${ey + 9 * Math.sin(a + t)}`;
    const path = hint.querySelector(".ph-arrow path");
    // one unbroken line (the head retraces through the tip), so it draws itself in order
    path.setAttribute("d", `M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}L${head(Math.PI - 0.6)}L${ex} ${ey}L${head(Math.PI + 0.6)}`);
    hint.style.setProperty("--len", Math.ceil(path.getTotalLength?.() || 200));
  }
  function dropHint() {
    if (!hint) return;
    try { localStorage.setItem(HINT_KEY, "1"); } catch {}
    const h = hint;
    hint = null;
    h.classList.add("gone");
    setTimeout(() => h.remove(), 800);
  }

  // Snapshot mode: the gallery calls snapshotDesktop(painting, scale) to get a picture of the whole desktop with that
  // painting on it — the portrait the visitor had, and the clock set to when they painted.
  if (SNAPSHOT) window.snapshotDesktop = async (p, scale = 1) => {
    const img = $("#figure img");
    if (img && p.wallpaper && sitePath(img.getAttribute("src")) !== p.wallpaper.image) {
      const next = new Image(686, 768);
      next.alt = "";
      next.src = "/" + p.wallpaper.image;
      next.style.webkitMaskImage = next.style.maskImage = `url("/${p.wallpaper.mask}")`;
      await next.decode().catch(() => {});
      img.replaceWith(next);
    }
    stackWidgets();
    fit();
    strokes.length = undone.length = 0;
    strokes.push(...PaintEngine.decode(p, canvas.width, canvas.height, dpr));
    canvas.style.opacity = p.opacity || P.opacity;
    redraw();
    const clock = $(".mb-clock"), when = new Date(p.savedAt || Date.now());
    if (clock && !Number.isNaN(+when)) {
      const f = (o) => when.toLocaleString(undefined, o);
      clock.textContent = `${f({ weekday: "short" })} ${when.getDate()} ${f({ month: "short" })} ${f({ hour: "numeric", minute: "2-digit" })}`;
    }
    return captureDesktop(scale);
  };
  histBtn("undo").addEventListener("click", undo);
  histBtn("redo").addEventListener("click", redo);
  addEventListener("keydown", (e) => {
    if (isMobile() || !(e.metaKey || e.ctrlKey) || e.altKey || e.target.closest?.("input, textarea, [contenteditable]")) return;
    const k = e.key.toLowerCase();
    if (k === "z" && !e.shiftKey && strokes.length) { e.preventDefault(); undo(); }
    else if (((k === "z" && e.shiftKey) || (k === "y" && e.ctrlKey)) && undone.length) { e.preventDefault(); redo(); }
  });
}

// "Save as image" (brush panel, or right-click the desktop): a picture of the whole desktop as it looks now —
// wallpaper, painting, portrait, icons, widgets, dock and any open windows — downloaded as a PNG.
// Browsers can't take real screenshots, so modern-screenshot (assets/vendor, MIT) redraws the page into an image;
// it's loaded only the first time someone saves. Pop-ups, menus and the brush outline are left out.
let screenshotLib = null;
// A PNG of the desktop as it is now (scale: image pixels per screen pixel). Also used by the gallery (snapshot mode).
async function captureDesktop(scale = Math.min(devicePixelRatio || 1, 2)) {
  screenshotLib ||= new Promise((ok, fail) => {
    const el = document.createElement("script");
    el.src = "/assets/vendor/modern-screenshot.js";
    el.onload = () => (window.modernScreenshot ? ok(window.modernScreenshot) : fail(new Error("modern-screenshot missing")));
    el.onerror = () => { screenshotLib = null; fail(new Error("modern-screenshot didn't load")); };
    document.head.append(el);
  });
  const lib = await screenshotLib, root = document.documentElement;
  root.classList.add("snapshot");            // no animations or transitions while the picture is taken (styles.css)
  try {
    const skip = ".paint-ring, .paint-pop, .paint-hint, .notif-stack, .nc, .cc, .menu, .lock, .dock-tip, noscript, script";
    const blob = await lib.domToBlob(document.body, {
      width: innerWidth, height: innerHeight, scale, backgroundColor: "#dde3ea",
      filter: (node) => !(node instanceof Element && node.matches(skip)),
    });
    if (!blob) throw new Error("no image");
    return blob;
  } finally {
    root.classList.remove("snapshot");
  }
}
async function saveDesktopImage(label) {
  if (saveDesktopImage.busy) return;
  saveDesktopImage.busy = true;
  const text = label?.textContent;
  if (label) label.textContent = "Saving…";
  try {
    const blob = await captureDesktop();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${PROFILE.name} – my desktop painting.png`;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    trackEvent("Painting saved");
    if (label) label.textContent = "Saved ✓";
  } catch (err) {
    console.warn("Couldn't save the desktop image:", err);
    if (label) label.textContent = "Couldn't save — try again";
  } finally {
    saveDesktopImage.busy = false;
    if (label) setTimeout(() => { label.textContent = text; }, 2200);
  }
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

/* ---------- Snowfall (settings: SNOW at the top) ---------- */
// Two canvases inside the wallpaper (so they drift with it): one behind the portrait for the far-off flakes, one in
// front for the near ones. The portrait's outline comes from its mask PNG: per 2px column, how far down its top edge
// is. A front flake that crosses that edge (plus the snow already there) settles; settled snow then slides down
// to a lower neighbouring column while the slope is steeper than about 35°, so it only builds up on the crown of the
// head and the shoulders, and runs off the sides.
function snowfall() {
  const S = SNOW, wp = $("#wallpaper"), fig = $("#figure");
  if (!S.show || !wp || !fig || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const back = document.createElement("canvas"), front = document.createElement("canvas");
  back.className = front.className = "snow-canvas";
  fig.before(back);
  fig.after(front);
  const bx = back.getContext("2d"), fx = front.getContext("2d");

  // the flake: a soft white dot with a glow — or, on phones (white wall), a soft blue-grey one
  const flakeSprite = (stops) => {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const g = c.getContext("2d"), grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    stops.forEach(([at, colour]) => grad.addColorStop(at, colour));
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    return c;
  };
  const white = flakeSprite([[0, "rgba(255,255,255,1)"], [0.45, "rgba(255,255,255,.97)"], [0.6, "rgba(235,241,248,.6)"], [1, "rgba(255,255,255,0)"]]);
  const tinted = flakeSprite([[0, "rgba(176,193,216,.95)"], [0.45, "rgba(186,201,222,.85)"], [0.65, "rgba(200,212,229,.4)"], [1, "rgba(210,220,234,0)"]]);
  let sprite = white, phone = false;

  const COL = 2, TALUS = 1.7;              // column width (px); the steepest a pile holds: 1.7px down per 2px across (~40°)
  let W = 0, H = 0, dpr = 1, f = null, surf = new Float32Array(0), depth = new Float32Array(0), maxDepth = 12;
  let flakesB = [], flakesF = [], bits = [], mask = null, running = false;
  const masks = new Map();
  const rand = (a, b) => a + Math.random() * (b - a);
  const flake = (near, anyY) => {
    const r = near ? rand(2.6, 4.8) : rand(1.3, 2.6);
    return { x: rand(-20, W + 20), y: anyY ? rand(-H * 0.1, H) : rand(-60, -8), r, vy: (near ? 0.45 : 0.25) + r * 0.14 + rand(0, 0.2),
             phase: rand(0, 6.3), sway: rand(0.15, 0.5), freq: rand(0.0006, 0.0014) };
  };

  // the portrait's top edge, per column, from its mask (Infinity where there's no portrait)
  const loadMask = (url) => {
    if (masks.has(url)) return Promise.resolve(masks.get(url));
    return new Promise((res) => {
      const m = new Image();
      m.onload = () => {
        const c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
        c.width = m.naturalWidth; c.height = m.naturalHeight; x.drawImage(m, 0, 0);
        const a = x.getImageData(0, 0, c.width, c.height).data, top = new Float32Array(c.width).fill(Infinity);
        for (let col = 0; col < c.width; col++) for (let row = 0; row < c.height - 1; row++)
          if (a[(row * c.width + col) * 4 + 3] > 140 && a[((row + 1) * c.width + col) * 4 + 3] > 140) { top[col] = row / c.height; break; }
        const out = { w: c.width, top };
        masks.set(url, out); res(out);
      };
      m.onerror = () => res(null);
      m.src = url;
    });
  };
  const outline = () => {
    const cols = f && !phone ? Math.ceil(f.w / COL) : 0;          // phones: no portrait to settle on
    surf = new Float32Array(cols).fill(Infinity);
    if (mask) for (let c = 0; c < cols; c++) {
      const t = mask.top[Math.min(mask.w - 1, Math.floor((c * COL + COL / 2) / f.w * mask.w))];
      surf[c] = t === Infinity ? Infinity : f.y + t * f.h;
    }
    depth = new Float32Array(cols);
  };

  const size = () => {
    W = wp.offsetWidth; H = wp.offsetHeight;                     // the wallpaper layer (a little bigger than the screen)
    phone = isMobile(); sprite = phone ? tinted : white;
    dpr = Math.min(2, devicePixelRatio || 1);
    for (const [cv, cx] of [[back, bx], [front, fx]]) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    f = PaintEngine.figureBox(innerWidth, innerHeight);
    maxDepth = f.h * S.depth;
    const area = W * H * (S.amount || 0);
    flakesB = Array.from({ length: Math.round(area / 11000) }, () => flake(false, true));
    flakesF = Array.from({ length: Math.round(area / 20000) }, () => flake(true, true));
    outline();
  };

  // settled snow slides down to the lower neighbour while the step to it is steeper than TALUS; off the portrait's
  // edge it falls away
  const top = (c) => (c < 0 || c >= surf.length ? Infinity : surf[c] - depth[c]);
  const settle = (c) => {
    for (let k = 0; k < 300; k++) {
      const t = top(c), l = top(c - 1) - t, r = top(c + 1) - t;
      const n = l > r ? c - 1 : c + 1, drop = Math.max(l, r);
      if (!(drop > TALUS) || depth[c] <= 0.01) break;
      const tn = top(n);
      if (tn === Infinity) { spill(c, depth[c] * 0.5); depth[c] *= 0.5; break; }
      const move = Math.min(depth[c], (drop - TALUS) / 2 + 0.01);
      depth[c] -= move; depth[n] += move; c = n;
    }
    if (depth[c] > maxDepth) depth[c] = maxDepth;
  };
  const land = (c, r) => {
    const amt = r * 7;
    for (const [d, share] of [[-2, 0.12], [-1, 0.22], [0, 0.32], [1, 0.22], [2, 0.12]]) {
      const n = c + d;
      if (n >= 0 && n < surf.length && surf[n] !== Infinity) { depth[n] += amt * share; settle(n); }
    }
  };
  // loose snow: little bits that tumble off (when it runs off an edge, or is shaken off)
  const spill = (c, amt) => {
    for (let i = 0; i < Math.min(4, amt); i++) bits.push({ x: f.x + c * COL + rand(-2, 2), y: top(c) - rand(0, 3), vx: rand(-0.6, 0.6), vy: rand(-0.4, 0.3), r: rand(1, 2.4) });
  };
  const shakeOff = () => {
    for (let c = 0; c < surf.length; c += 2) {
      if (depth[c] < 0.6 || bits.length > 900) continue;
      for (let i = 0; i < Math.min(4, depth[c] / 2); i++)
        bits.push({ x: f.x + c * COL + rand(-2, 2), y: surf[c] - rand(0, depth[c]), vx: rand(-1.4, 1.4), vy: rand(-2.2, -0.4), r: rand(1.2, 3) });
    }
    depth.fill(0);
  };

  const drawFlake = (cx, p) => { const s = p.r * 3; cx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s); };
  const drawPile = () => {
    // runs of columns with snow; the top edge softened a little so it looks like snow rather than a graph
    const n = surf.length, smooth = new Float32Array(n);
    for (let c = 0; c < n; c++) {
      let sum = 0, cnt = 0;
      for (let d = -2; d <= 2; d++) { const k = c + d; if (k >= 0 && k < n && depth[k] > 1) { sum += depth[k]; cnt++; } }
      smooth[c] = depth[c] > 1 ? sum / Math.max(cnt, 1) : 0;   // (a dusting thinner than 1px doesn't show yet)
    }
    // three passes over the same runs: the snow, a blue-grey shade along its base, a faint line along its top
    const area = new Path2D(), base = new Path2D(), edge = new Path2D();
    for (let c = 0; c < n; c++) {
      if (!smooth[c]) continue;
      const start = c;
      while (c + 1 < n && smooth[c + 1]) c++;
      const x = (k) => f.x + k * COL + COL / 2;
      area.moveTo(x(start), surf[start] + 1.5); base.moveTo(x(start), surf[start] + 1.5);
      edge.moveTo(x(start), surf[start] - smooth[start]);
      for (let k = start; k <= c; k++) {
        const t = surf[k] - smooth[k];
        area.lineTo(x(k), t); edge.lineTo(x(k), t);
        base.lineTo(x(k), Math.max(t, surf[k] - Math.min(4, smooth[k] * 0.45)));
      }
      for (let k = c; k >= start; k--) { area.lineTo(x(k), surf[k] + 1.5); base.lineTo(x(k), surf[k] + 1.5); }
      area.closePath(); base.closePath();
    }
    fx.save();
    fx.shadowColor = "rgba(60,80,115,.35)"; fx.shadowBlur = 4; fx.shadowOffsetY = 1.5;
    fx.fillStyle = "#fdfeff";
    fx.fill(area);
    fx.restore();
    fx.fillStyle = "rgba(196,210,230,.75)";
    fx.fill(base);
    fx.strokeStyle = "rgba(125,145,178,.5)"; fx.lineWidth = 1; fx.lineJoin = "round";
    fx.stroke(edge);
  };

  let last = 0;
  const frame = (t) => {
    const dt = Math.min(3, (t - (last || t)) / 16.67);
    last = t;
    const wind = Math.sin(t * 0.00011) * 0.25;
    bx.clearRect(0, 0, W, H); fx.clearRect(0, 0, W, H);
    for (const p of flakesB) {
      p.y += p.vy * dt; p.x += (wind + Math.sin(t * p.freq + p.phase) * p.sway) * dt;
      if (p.y > H + 10) Object.assign(p, flake(false));
      drawFlake(bx, p);
    }
    // the fine snow you can't see falling still settles: a light dusting on a few columns every frame
    for (let i = 0, n = surf.length / 90 * (S.amount || 0) * dt; i < n; i++) {
      const c = Math.floor(Math.random() * surf.length);
      if (surf[c] !== Infinity) { depth[c] += 0.16; settle(c); }
    }
    drawPile();
    for (const p of flakesF) {
      const py = p.y;
      p.y += p.vy * dt; p.x += (wind + Math.sin(t * p.freq + p.phase) * p.sway) * dt * 1.3;
      const c = Math.floor((p.x - f.x) / COL), tc = top(c);
      if (tc !== Infinity && py < tc && p.y >= tc) { land(c, p.r); Object.assign(p, flake(true)); continue; }
      if (p.y > H + 10) Object.assign(p, flake(true));
      drawFlake(fx, p);
    }
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.vy += 0.12 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.y > H + 10) { bits.splice(i, 1); continue; }
      drawFlake(fx, b);
    }
    if (running) requestAnimationFrame(frame);
  };
  const start = () => { if (!running) { running = true; last = 0; requestAnimationFrame(frame); } };

  size();
  const url = (fig.querySelector("img")?.style.maskImage || "").match(/url\(["']?(.*?)["']?\)/)?.[1];
  if (url) loadMask(url).then((m) => { mask = m; outline(); });
  document.addEventListener("wallpaper:change", ({ detail }) => {
    shakeOff();
    loadMask(detail.mask).then((m) => { mask = m; outline(); });
  });
  let resizing = 0;
  addEventListener("resize", () => {
    cancelAnimationFrame(resizing);
    resizing = requestAnimationFrame(() => {
      size();
      start();
    });
  });
  // starts once the desktop is open and the portrait has risen into place
  whenUnlocked(() => setTimeout(start, 1200));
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
    </button>
    <div class="lock-swipe" aria-hidden="true"><svg viewBox="0 0 22 12"><path d="M2 10l9-8 9 8"/></svg></div>`;
  const q = (sel) => lock.querySelector(sel), msg = q(".lock-msg");
  const phone = matchMedia("(max-width: 700px)").matches;
  const messages = (phone && L.phoneMessages) || L.messages;

  // typing in the pill: each message types out, waits, then deletes before the next (the last one stays)
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  const type = (i, at) => {
    const text = messages[i];
    if (text == null) return;
    [...text].forEach((_, k) => later(at + k * 55, () => { msg.textContent = text.slice(0, k + 1); }));
    if (i === messages.length - 1) return;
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
      msg.textContent = messages.at(-1) || "";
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
    play(".lock-swipe", [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 900 });
    type(0, 700);
  };
  // wait for the logo animation and the name's font to load (up to 3 s; after that the rest plays anyway and the
  // logo appears when it can)
  const font = document.fonts ? document.fonts.load(`600 100px "Archivo"`).catch(() => {}) : Promise.resolve();
  Promise.race([Promise.all([sheet.decode(), font]).then(() => true), new Promise((r) => setTimeout(() => r(false), 3000))])
    .catch(() => false).then((loaded) => requestAnimationFrame(() => start(loaded)));

  // fromY: how far it has already been dragged up (phones)
  const unlock = (quick, fromY = 0) => {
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
    if (phone) {                             // phones: the whole screen slides up and away, like an iPhone's
      lock.animate([{ transform: `translateY(${fromY}px)` }, { transform: "translateY(-100%)" }],
        { duration: Math.max(260, 480 * (1 + fromY / innerHeight)), easing: "cubic-bezier(.25,.8,.25,1)", fill: "forwards" }).finished.then(finish);
      return;
    }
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
  // phones: the screen follows a finger dragged upwards; let go past ~12% of the screen (or flick up) and it slides
  // away, otherwise it springs back. A tap slides it away too (the click below).
  let drag = null, dragged = false;
  lock.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || done) return;
    drag = { id: e.pointerId, y: e.clientY, t: performance.now(), dy: 0, v: 0 };
    dragged = false;
  });
  lock.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y, now = performance.now();
    if (Math.abs(dy) > 8) dragged = true;
    if (!dragged) return;
    drag.v = (dy - drag.dy) / Math.max(1, now - drag.t);   // px per ms (negative = upwards)
    drag.dy = dy; drag.t = now;
    lock.style.transform = `translateY(${dy < 0 ? dy : dy * 0.25}px)`;   // downwards: only a little, with resistance
  });
  const release = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { dy, v } = drag;
    drag = null;
    if (!dragged) return;                    // a tap: the click does it
    if (dy < -innerHeight * 0.12 || (v < -0.5 && dy < -20)) return unlock(false, dy);
    lock.animate([{ transform: lock.style.transform }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.3,1.3,.5,1)" });
    lock.style.transform = "";
  };
  lock.addEventListener("pointerup", release);
  lock.addEventListener("pointercancel", release);
  lock.addEventListener("click", () => { if (!dragged) unlock(); });
}

renderMenubar();
initAnalytics();
lockScreen();
if (!SNAPSHOT) initNotifications();
renderIcons();
renderWidget();
renderNotesWidget();
renderPhotosWidget();
stackWidgets();
let stackFrame;
addEventListener("resize", () => { cancelAnimationFrame(stackFrame); stackFrame = requestAnimationFrame(stackWidgets); });
document.fonts?.ready.then(stackWidgets);
renderDock();
if (!SNAPSHOT) liveWallpaper();
wallpaperSwitcher();
paintDesktop();
if (!SNAPSHOT) snowfall();

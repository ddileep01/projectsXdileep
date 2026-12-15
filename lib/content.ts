/**
 * Every word on the site, section by section, in page order.
 * Media paths point into /public — drop files in public/media/ and set the path.
 * Leave a media path "" to show a placeholder.
 */

export const CONTACT_HREF = "mailto:dileep18052001@gmail.com";

export const nav = {
  logo: "projectsxdileep",
  links: [
    { label: "The reel", href: "#reel" },
    { label: "Code", href: "#code" },
    { label: "Work", href: "#work" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "Contact",
};

export const hero = {
  video: "/media/hero.mp4", // kahani.mp4 Bengaluru mini vlog
  poster: "", // e.g. "/media/hero-poster.jpg"
  headline: "Love to code and design products.",
  // headline: "Love to code, design meaningful products, and get lost in the endless possibilities of creative spaces.",
  primary: "Start a project",
  secondary: "Watch the reel",
  stats: [
    // "github" pulls the live yearly total from GitHub; value is the fallback if GitHub is unreachable.
    { value: "599", label: "GitHub contributions", live: "github" },
    { value: "4", label: "Instagram pages" },
    { value: "1", label: "Film screened" },
  ],
};

export const reel = {
  eyebrow: "The reel",
  title: "Everything I make, in one minute.",
  intro: "Apps, models, invites and films. Tap a line to jump to it.",
  video: "/media/reel.mp4", // vertical 9:16
  poster: "",
  /** `at` is the second in the reel each line jumps to. */
  lines: [
    { text: "Web apps, designed and coded end to end.", at: 0 },
    { text: "Models that read health data from a wearable.", at: 8 },
    { text: "Wedding invites that families actually share.", at: 16 },
    { text: "A horror short, screened in Hyderabad.", at: 24 },
    { text: "Food and travel reels from the weekend.", at: 32 },
    { text: "All of it from one person, start to finish.", at: 40 },
  ],
  caption: "The reel",
  sub: "A minute of everything I've made this year.",
};

export const statement = {
  title: "Every idea deserves someone who will build it, measure it and film it.",
  body: "I'm Dileep, a full stack developer, data scientist and filmmaker in Hyderabad. By day I build software with a product team. After hours I run FXBazaar, my video-invitation business, and make reels for four Instagram pages. This paragraph is a placeholder until we write the real one together.",
};

/** Two scrolling rows of photos. `src` "" shows a placeholder tile. */
export const gallery = {
  top: [
    { src: "", alt: "FXBazaar wedding invite" },
    { src: "", alt: "InsureXpress dashboard" },
    { src: "", alt: "On set for Mithra" },
    { src: "", alt: "Daily Crave food shoot" },
    { src: "", alt: "kahani.mp4 train window" },
    { src: "", alt: "Model drift chart" },
    { src: "", alt: "Birthday invite" },
    { src: "", alt: "Editing late at night" },
  ],
  bottom: [
    { src: "", alt: "Dosa at Daily Crave" },
    { src: "", alt: "Mithra screening" },
    { src: "", alt: "Half saree invite" },
    { src: "", alt: "Code on screen" },
    { src: "", alt: "Travel montage still" },
    { src: "", alt: "House warming invite" },
    { src: "", alt: "Coffee and laptop" },
    { src: "", alt: "Hyderabad at night" },
  ],
};

export const features = {
  title: "What I can make for you",
  items: [
    { title: "Build", body: "Websites and web apps, designed and coded end to end." },
    { title: "Predict", body: "Models and dashboards that turn your data into decisions." },
    { title: "Animate", body: "Video invites, reels and films that people share." },
  ],
};

/** Live GitHub widget. The numbers come from GitHub; only these words are yours to edit. */
export const code = {
  eyebrow: "Proof of work",
  title: "Discipline you can check.",
  intro: "Every square is a day of real work on GitHub. Pulled live and refreshed every few hours, never a screenshot.",
  foot: "Hover or tap any day to see what I shipped.",
  cta: "See my GitHub",
};

export const work = {
  image: "/media/fxbazaar-banner.svg",
  imageAlt: "FXBazaar banner: a phone playing a wedding video invite, with birthday and festival cards and a WhatsApp delivery message",
  eyebrow: "Featured work",
  title: ["FXBazaar.", "Video invitations."],
  body: "My own e-invitation business. Families pick a template, send their names and dates, and get a finished video invite ready to share on WhatsApp. I designed and coded the site, and I make every template and edit.",
  facts: [
    { label: "Role", value: "Founder" },
    { label: "Made", value: "Site, templates and every edit" },
    { label: "For", value: "Weddings, birthdays, family events" },
  ],
  cta: { label: "Visit FXBazaar", href: "https://fx-bazaar.vercel.app/" },
};

export const faq = {
  title: "FAQ",
  items: [
    { q: "What do you do?", a: "I design and build web apps, train data science models, and make videos, from wedding invites to short films." },
    { q: "How do we start a project?", a: "Send me an email with what you have in mind. I'll reply with questions, a plan and a quote." },
    { q: "Do you work with clients outside Hyderabad?", a: "Yes. Most of my work happens online, wherever you are." },
    { q: "How long does a project take?", a: "It depends on the size. A landing page can take days; an app or a film takes weeks." },
    { q: "Can I order a video invite?", a: "Yes, through FXBazaar. Pick a template and send your details." },
    { q: "Can you make reels for my brand?", a: "Yes. I shoot and edit food, travel and brand reels." },
  ],
};

export const closing = {
  title: ["Have something in mind?", "Let's make it."],
  cta: "Start a project",
};

export const footer = {
  left: "© 2026 Dileep",
  middle: { label: "@projects_dileep", href: "https://www.instagram.com/projects_dileep/" },
  right: { label: "GitHub", href: "https://github.com/ddileep01" },
};

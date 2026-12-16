/**
 * Every word on the site, section by section, in page order.
 * Media paths point into /public — drop files in public/media/ and set the path.
 * Leave a media path "" to show a placeholder.
 *
 * Voice: show, don't list. The page reads like a week in Dileep's life —
 * code by day, data in the evenings, a camera on weekends, and FXBazaar
 * running alongside it all.
 */

export const CONTACT_HREF = "mailto:dileep18052001@gmail.com";
export const FXBAZAAR_HREF = "https://fx-bazaar.vercel.app/";
export const FXBAZAAR_IG = "https://www.instagram.com/fx_bazaar/";

export const nav = {
  logo: "projectsxdileep",
  links: [
    { label: "The reel", href: "#reel" },
    { label: "Crafts", href: "#crafts" },
    { label: "FXBazaar", href: "#work" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "Say hello",
};

export const hero = {
  video: "/media/hero.mp4", // kahani.mp4 Bengaluru mini vlog
  poster: "", // e.g. "/media/hero-poster.jpg"
  /** Small pill above the title that points people to FXBazaar. */
  badge: { label: "FXBazaar · Video invites, ready in 24 hours", href: FXBAZAAR_HREF },
  headline: "Love to code and design products. Lost in creative space.",
  primary: "Say hello",
  secondary: "Watch the reel",
  stats: [
    // "github" pulls the live yearly total from GitHub; value is the fallback if GitHub is unreachable.
    { value: "599", label: "Contributions this year", live: "github" },
    { value: "4", label: "Pages I shoot for" },
    { value: "1", label: "Film on the big screen" },
  ],
};

export const reel = {
  eyebrow: "A minute of my year",
  title: "One person. Many screens.",
  intro: "Tap a line to step into that part of my week.",
  video: "/media/reel.mp4", // vertical 9:16
  poster: "",
  /** `at` is the second in the reel each line jumps to. */
  lines: [
    { text: "Pull requests before breakfast.", at: 0 },
    { text: "Models that learn from a heartbeat.", at: 8 },
    { text: "Invites the whole family forwards.", at: 16 },
    { text: "A horror short, on a real cinema screen.", at: 24 },
    { text: "Train windows and long roads for kahani.mp4.", at: 32 },
    { text: "One more plate for Daily Crave.", at: 40 },
  ],
  caption: "The reel",
  sub: "Shot, cut and coded by the same pair of hands.",
};

export const statement = {
  title: "I never picked one craft. I just kept documenting all of them.",
  body: "Weekdays, I write the code behind products that real teams depend on. Evenings, I go looking for patterns in data, a habit I sharpened during my master's in data science and engineering at BITS Pilani. Weekends belong to the camera: a train window for kahani.mp4, a plate of something spicy for Daily Crave, a horror short with friends. And somewhere in between, a small studio called FXBazaar turns other people's big days into little films.",
};

/**
 * A scrolling row of 4:3 clips. They loop silently; tapping one opens the full video with sound.
 * Files live in public/media/clips: the .mp4 plus a .jpg poster frame (shown while loading).
 * `position` is the focal point when a 16:9 clip is cropped to 4:3 (CSS object-position).
 */
export const clips = {
  hint: "Tap any clip to watch it with sound",
  items: [
    { src: "/media/clips/pulse-a1c.mp4", poster: "/media/clips/pulse-a1c.jpg", title: "PulseA1c", note: "Glycaemic risk from a wristbeat" },
    { src: "/media/clips/built.mp4", poster: "/media/clips/built.jpg", title: "Built", note: "Kinetic type" },
    { src: "/media/clips/app-showcase.mp4", poster: "/media/clips/app-showcase.jpg", title: "App UI", note: "Screens in motion", position: "62% 50%" },
    { src: "/media/clips/none.mp4", poster: "/media/clips/none.jpg", title: "None", note: "Kinetic type" },
    { src: "/media/clips/portfolio-site.mp4", poster: "/media/clips/portfolio-site.jpg", title: "Portfolio", note: "Launch film" },
  ],
};

export const features = {
  title: "Same curiosity, different canvases",
  items: [
    {
      title: "Build",
      body: "Full stack products, from the first wireframe to the final deploy. The day job, and still my favourite puzzle.",
      link: { label: "See the work log", href: "#code" },
    },
    {
      title: "Predict",
      body: "Data science and engineering, sharpened through a master's at BITS Pilani. Models that notice what people miss.",
      link: { label: "Talk data with me", href: CONTACT_HREF },
    },
    {
      title: "Design",
      body: "Interfaces, motion graphics and the small details that make a screen feel alive.",
      link: { label: "Watch it move", href: "#reel" },
    },
    {
      title: "Capture",
      body: "Travel, food and faces through a lens. The hobby that became kahani.mp4 and Daily Crave.",
      link: { label: "Follow kahani.mp4", href: "https://www.instagram.com/kahani.mp4/" },
    },
  ],
};

/** Live GitHub widget. The numbers come from GitHub; only these words are yours to edit. */
export const code = {
  eyebrow: "The quiet part",
  title: "Showing up, week after week.",
  intro: "Behind every reel and every launch there's a habit. This is it, pulled live from GitHub.",
  foot: "Hover or tap any day to see it.",
  cta: "See my GitHub",
};

export const work = {
  image: "/media/fxbazaar-banner.svg",
  imageAlt: "FXBazaar banner: a phone playing a wedding video invite, with birthday and festival cards and a WhatsApp delivery message",
  eyebrow: "The studio I run on the side",
  title: ["FXBazaar.", "Invites people replay."],
  body: "Every wedding, birthday and festival deserves an entrance. FXBazaar turns your names and dates into a short film the whole family forwards: designed, animated and delivered on WhatsApp within a day. You only pay once you love it.",
  facts: [
    { label: "Ready in", value: "24 hours" },
    { label: "Starts at", value: "₹499" },
    { label: "You pay", value: "Only after you approve" },
    { label: "Made by", value: "Me, from template to final cut" },
  ],
  cta: { label: "Order your invite", href: FXBAZAAR_HREF },
  secondary: { label: "See recent invites on Instagram", href: FXBAZAAR_IG },
};

export const faq = {
  title: "Things people ask me",
  items: [
    {
      q: "So, are you a developer or a filmmaker?",
      a: "Both, and a data person too. Software keeps me sharp; the camera keeps me curious. My best ideas usually come from moving between the two.",
    },
    {
      q: "Where did the data science come from?",
      a: "A master's in data science and engineering at BITS Pilani. My dissertation looked at spotting chronic disease risk early, from wearable oxygen and blood pressure readings.",
    },
    {
      q: "Can you build something for me?",
      a: "Yes. Web apps, dashboards and models, designed and built end to end. Write to me with what you have in mind.",
    },
    {
      q: "Who makes the FXBazaar invites?",
      a: "I do, along with every template behind them. Pick a design on FXBazaar, share your details on WhatsApp, and your film arrives within a day.",
    },
    {
      q: "What are kahani.mp4 and Daily Crave?",
      a: "My weekend notebooks. kahani.mp4 is travel told in frames; Daily Crave is Hyderabad, one plate at a time.",
    },
    {
      q: "Do you shoot for brands?",
      a: "When the story fits. Food, travel and product reels, shot and edited by me.",
    },
  ],
};

export const closing = {
  title: ["Building something?", "Celebrating something?"],
  cta: "Start a project",
  secondary: { label: "Order an invite", href: FXBAZAAR_HREF },
};

export const footer = {
  left: "© 2026 Dileep · Hyderabad",
  middle: { label: "@projects_dileep", href: "https://www.instagram.com/projects_dileep/" },
  right: { label: "GitHub", href: "https://github.com/ddileep01" },
};

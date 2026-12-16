/**
 * Every word on the site, section by section, in page order.
 * Media paths point into /public — drop files in public/media/ and set the path.
 * Leave a media path "" to show a placeholder.
 *
 * Voice: show, don't list. The page reads like a week in Dileep's life —
 * code by day, data in the evenings, a camera on weekends, and FXBazaar
 * running alongside it all.
 *
 * Structure (from the portfolio review): say clearly what I do first, let visitors pick
 * the path they care about, show proof, then make it easy to get in touch.
 */

export const CONTACT_HREF = "mailto:dileep18052001@gmail.com";
export const FXBAZAAR_HREF = "https://fx-bazaar.vercel.app/";
export const FXBAZAAR_IG = "https://www.instagram.com/fx_bazaar/";
/** My personal Instagram. */
export const PERSONAL_IG = { handle: "d.leeeep", href: "https://www.instagram.com/d.leeeep/" };

export const nav = {
  logo: "projectsxdileep",
  links: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Creative", href: "/creative" },
    { label: "FXBazaar", href: "/fxbazaar" },
  ],
  cta: { label: "Let's work together", href: "#contact" },
};

/**
 * The intro at the top of each inner page. `title` also becomes the browser tab title.
 */
export const pages = {
  work: {
    title: "Work",
    eyebrow: "Build",
    heading: "Products I build, and the habit behind them.",
    intro: "My full-time work as a full stack developer, plus a live look at how often I ship.",
  },
  about: {
    title: "About",
    eyebrow: "The professional side",
    heading: "Engineer by degree. Storyteller by habit.",
    intro: "Where I studied, where I work, the studio I ran in college, and answers to the questions people ask most.",
  },
  creative: {
    title: "Creative",
    eyebrow: "Design · Motion · Photo · Film",
    heading: "Things I design, shoot and cut.",
    intro: "Motion graphics, product films and the weekend camera roll.",
  },
  fxbazaar: {
    title: "FXBazaar",
    eyebrow: "The studio I run on the side",
    heading: "Video invites for weddings, birthdays and festivals.",
    intro: "Designed, animated and delivered on WhatsApp within a day.",
    /** How ordering works, in three steps. */
    steps: [
      { title: "Pick a design", body: "Browse the templates on FXBazaar and choose the one that fits your day." },
      { title: "Share your details", body: "Send names, dates and venue on WhatsApp." },
      { title: "Get your film", body: "Your invite arrives within a day. You pay only once you love it." },
    ],
  },
};

export const hero = {
  video: "/media/hero.mp4", // kahani.mp4 Bengaluru mini vlog
  poster: "", // e.g. "/media/hero-poster.jpg"
  /** Small pill above the title that points people to FXBazaar. */
  badge: { label: "FXBazaar · Video invites, ready in 24 hours", href: FXBAZAAR_HREF },
  /** The main line says what I do; my own tagline sits right under it. */
  headline: "I build digital products and create visual stories.",
  tagline: "Love to code and design products🤞 lost in creative space.",
  roles: ["Developer", "Designer", "Data explorer", "Visual storyteller"],
  primary: { label: "Explore my work", href: "#crafts" },
  secondary: { label: "Let's collaborate", href: "#contact" },
  /** "Right now" strip along the bottom of the hero: plain facts, each one a link. */
  now: [
    { label: "Building", value: "Inleads & InsureXpress", href: "/work" },
    { label: "Running", value: "FXBazaar video invites", href: "/fxbazaar" },
    { label: "Education", value: "M.Tech, BITS Pilani", href: "/about#journey" },
    { label: "Based in", value: "Hyderabad, India", href: "#contact" },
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
    { src: "/media/clips/kinetic-red.mp4", poster: "/media/clips/kinetic-red.jpg", title: "Red", note: "Kinetic type" },
    { src: "/media/clips/portfolio-site.mp4", poster: "/media/clips/portfolio-site.jpg", title: "Portfolio", note: "Launch film" },
  ],
};

/**
 * A small side note about the college studio. Logos live in public/media/brand/.
 */
export const origin = {
  eyebrow: "A side story",
  title: "In college, I ran a studio. It paid for my first bike.",
  body: "DIGIQOL Studio Works was a 360° multimedia agency I started during my bachelor's: graphic design, photography and short films, with a team of 17 that I led. It still runs today, as PixelBoost Media.",
  facts: ["17-person team", "Design · Photo · Film", "First bike, self-funded"],
  then: { label: "Then", name: "DIGIQOL Studio Works", logo: "/media/brand/digiqol-studio-works.png", width: 449, height: 179 },
  now: { label: "Now", name: "PixelBoost Media", logo: "/media/brand/pixelboost-media.png", width: 230, height: 242 },
};

/** The products I work on in my full-time job. Kept short: a mention, not a case study. */
export const dayJob = {
  eyebrow: "The day job",
  title: "What I build from 9 to 6",
  intro: "Since I joined, I've worked full stack on two products, from the screens people click to the APIs behind them.",
  items: [
    {
      name: "Inleads",
      kind: "Sales & lead management",
      body: "A lightweight CRM for startups. Leads from WhatsApp, Facebook, LinkedIn and web forms land in one inbox, with pipelines, funnel analytics, automations and an AI copilot.",
      href: "https://www.inleads.ai/",
      logo: "/media/brand/inleads-mark.svg",
      accent: "#8f4ec7",
    },
    {
      name: "InsureXpress",
      kind: "Insurance automation",
      body: "An intelligent insurance broking platform that automates the whole journey, from the first lead and quote to policies, premiums and claims.",
      href: "https://insurexpress-webapp.vercel.app/",
      logo: "/media/brand/insurexpress-mark.svg",
      accent: "#2dd4bf",
    },
  ],
  role: "Full stack",
  visit: "Visit",
};

/**
 * "What brings you here?" The visitor finishes the sentence "I'm here to…" and gets a short,
 * plain answer with a preview and a link. Write answers casually: what's there, not a sales pitch.
 *
 * preview:
 *   { type: "video", src, poster }  a silent looping clip
 *   { type: "logos", items: [{ src, alt }] }  a few logo tiles
 *   { type: "image", src, alt }  a picture
 *   { type: "text", text }  a big line of type
 */
export const features = {
  eyebrow: "Make yourself at home",
  title: "What brings you here?",
  lead: "I'm here to",
  hint: "Tap one",
  items: [
    {
      label: "see what you build",
      answer: "Mostly web products. On weekdays I work on Inleads, a CRM for startups, and InsureXpress, which takes the paperwork out of insurance broking.",
      preview: {
        type: "logos",
        items: [
          { src: "/media/brand/inleads-mark.svg", alt: "Inleads" },
          { src: "/media/brand/insurexpress-mark.svg", alt: "InsureXpress" },
        ],
      },
      link: { label: "Have a look", href: "/work" },
    },
    {
      label: "watch something",
      answer: "Motion graphics, little product films and travel clips from the weekends. There's even a horror short that made it onto a cinema screen.",
      preview: { type: "video", src: "/media/clips/built.mp4", poster: "/media/clips/built.jpg" },
      link: { label: "Press play", href: "/creative" },
    },
    {
      label: "talk data",
      answer: "My master's project reads blood sugar levels (HbA1c) from a wrist sensor, no needle involved. I'm always up for a chat about it.",
      preview: { type: "video", src: "/media/clips/pulse-a1c.mp4", poster: "/media/clips/pulse-a1c.jpg" },
      link: { label: "Read the story", href: "/about#journey" },
    },
    {
      label: "order an invite",
      answer: "That's FXBazaar. Pick a design, send your names and dates on WhatsApp, and your video invite arrives within a day.",
      preview: { type: "image", src: "/media/fxbazaar-banner.svg", alt: "FXBazaar video invites" },
      link: { label: "Visit FXBazaar", href: "/fxbazaar" },
    },
    {
      label: "get to know you",
      answer: "Mechanical engineer turned developer. I ran a 17-person studio in college and still carry a camera everywhere. The everyday stuff lands on @d.leeeep.",
      preview: { type: "logos", items: [{ src: "/media/brand/pixelboost-media.png", alt: "PixelBoost Media" }] },
      link: { label: "Read more", href: "/about" },
    },
    {
      label: "work together",
      answer: "Tell me what you're making. The form at the bottom of this page opens an email with everything filled in.",
      preview: { type: "text", text: "Say hi." },
      link: { label: "Write to me", href: "#contact" },
    },
  ],
};

/**
 * Education and work, in order. `when` is shown as the label on the left: put exact dates here once confirmed.
 * `link` is optional and points to the section with more detail.
 */
export const journey = {
  eyebrow: "The professional side",
  title: "Education, work and everything in between",
  /** Put a PDF in public/ (e.g. "/Dileep-Resume.pdf") and its path here to show a download button. */
  resume: "",
  resumeLabel: "Download résumé",
  items: [
    {
      when: "College",
      title: "Founded DIGIQOL Studio Works",
      place: "Now PixelBoost Media",
      body: "Started and led a 17-person multimedia agency during my bachelor's: graphic design, photography and short films for real clients.",
      link: { label: "The side story", href: "/about#story" },
    },
    {
      when: "2022",
      title: "B.Tech, Mechanical Engineering",
      place: "",
      body: "An engineering degree that taught me to break big problems into small, buildable parts.",
    },
    {
      when: "Full-time",
      title: "Full stack development",
      place: "InnoWorks Software Solutions",
      body: "Building and shipping product features end to end on Inleads, a CRM for startups, and InsureXpress, an insurance broking platform.",
      link: { label: "See the products", href: "/work" },
    },
    {
      when: "M.Tech",
      title: "Data Science & Engineering",
      place: "BITS Pilani, WILP",
      body: "Dissertation: non-invasive HbA1c estimation and automated diabetes classification from wrist-based PPG signals.",
    },
    {
      when: "Alongside",
      title: "FXBazaar, kahani.mp4 & Daily Crave",
      place: "Ventures and side projects",
      body: "A video-invite studio I run, plus two Instagram pages: travel told in frames, and Hyderabad one plate at a time.",
      link: { label: "Meet FXBazaar", href: "/fxbazaar" },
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
      a: "A master's in data science and engineering at BITS Pilani. An M.Tech in data science and engineering at BITS Pilani (WILP). My dissertation estimates HbA1c without a blood test, from wrist-based PPG signals, and classifies diabetes automatically.",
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
      q: "Where can I follow you?",
      a: "My personal Instagram is @d.leeeep: everyday life, behind the scenes and whatever I'm filming that week. Work-in-progress lives on @projects_dileep, and the invites on @fx_bazaar.",
    },
    {
      q: "Is it true a college studio paid for your bike?",
      a: "Yes. DIGIQOL Studio Works, the multimedia agency I ran with a team of 17 during my bachelor's. Design, photography and short films for real clients. It lives on today as PixelBoost Media.",
    },
    {
      q: "Do you shoot for brands?",
      a: "When the story fits. Food, travel and product reels, shot and edited by me.",
    },
  ],
};

/**
 * Contact panel. Visitors pick what they need; the message opens in their email app, already filled in.
 * An enquiry with `href` sends people there instead (FXBazaar has its own ordering flow).
 */
export const closing = {
  title: ["Building something?", "Celebrating something?"],
  intro: "Tell me what you need. Pick a topic and I'll get your message with the details already in place.",
  topics: [
    { label: "Web development" },
    { label: "UI/UX & graphic design" },
    { label: "Data science / ML" },
    { label: "Video & motion graphics" },
    { label: "Brand & content collaboration" },
    { label: "Hiring / career opportunity" },
    { label: "Wedding & event invites", href: FXBAZAAR_HREF, note: "Invites are ordered on FXBazaar: pick a design, share your details on WhatsApp, and your film arrives within a day." },
  ],
  placeholder: "A few lines about your project, idea or role…",
  send: "Write the email",
  orderLabel: "Go to FXBazaar",
  after: "This opens your email app with the message filled in. Nothing is sent until you hit send.",
  direct: "Or write to me directly",
  dm: { label: `DM @${PERSONAL_IG.handle}`, before: "or slide into my DMs on Instagram" },
};

/**
 * Instagram accounts, shown as story-style circles on the Creative page.
 * `mark` is the letter(s) inside the circle; `personal` gets the moving ring.
 */
export const instagram = {
  eyebrow: "On Instagram",
  title: "Where the camera roll ends up",
  intro: "Clips, photos and the everyday bits that never make a portfolio.",
  accounts: [
    { handle: PERSONAL_IG.handle, href: PERSONAL_IG.href, mark: "D", note: "Me, unfiltered", personal: true },
    { handle: "kahani.mp4", href: "https://www.instagram.com/kahani.mp4/", mark: "k", note: "Travel in frames" },
    { handle: "projects_dileep", href: "https://www.instagram.com/projects_dileep/", mark: "P", note: "Work in progress" },
    { handle: "fx_bazaar", href: FXBAZAAR_IG, mark: "FX", note: "Video invites" },
  ],
  personalTag: "Personal",
};

export const footer = {
  left: "© 2026 Dileep · Hyderabad",
  middle: [
    { label: `@${PERSONAL_IG.handle}`, href: PERSONAL_IG.href },
    { label: "@projects_dileep", href: "https://www.instagram.com/projects_dileep/" },
  ],
  right: { label: "GitHub", href: "https://github.com/ddileep01" },
};

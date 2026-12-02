import type { FlashCard } from "@/components/ui/flashcard-wall";

export interface ProjectImage {
  src: string;
  alt: string;
  /** "contain" shows the whole image (diagrams, screenshots); photos fill the frame by default */
  fit?: "contain";
}

export interface ProjectSection {
  heading: string;
  body: string;
  image?: ProjectImage;
}

export interface CaseStudyImage extends ProjectImage {
  caption?: string;
}

export interface CaseStudyChapter {
  id: string;
  /** Short label for the chapter counter, e.g. "Visual identity" */
  title: string;
  heading: string;
  body: string[];
  /** Pull quote shown in large type */
  quote?: string;
  /** Images are phone screenshots: shown side by side in a phone frame */
  phones?: boolean;
  /** Short items shown as a two-column list */
  list?: string[];
  /** Small labelled steps shown as a flow, e.g. for a concept */
  flow?: string[];
  /** Accessible name of the flow */
  flowLabel?: string;
  /** Small note under the flow */
  flowNote?: string;
  images?: CaseStudyImage[];
  link?: { label: string; href: string };
}

/** Long-form case study with a looping photo reel beside the story */
export interface CaseStudy {
  kicker: string;
  year: string;
  tagline: string;
  facts: { term: string; value: string }[];
  links?: { label: string; href: string }[];
  /** Looping photo ring beside the chapters */
  reel?: ProjectImage[];
  /** Full-width wall of frosted cards above the chapters */
  /** Full-width wall of flash cards above the chapters */
  wall?: {
    caption: string;
    cards: FlashCard[];
  };
  chapters: CaseStudyChapter[];
}

export const disciplines = [
  {
    id: "ux-research",
    label: "UX research",
    description: "Finding out who a product is for and what is not working: interviews, tests and insights.",
  },
  {
    id: "visual-design",
    label: "UI & visual design",
    description: "Layout, colour, type and the visual identity of an interface.",
  },
  {
    id: "frontend",
    label: "Frontend development",
    description: "Turning designs into fast, accessible, well-structured code.",
  },
  {
    id: "interaction",
    label: "Interaction & motion",
    description: "Animation and interaction that make an interface feel alive and easy to use.",
  },
] as const;

export type DisciplineId = (typeof disciplines)[number]["id"];

export interface Project {
  slug: string;
  title: string;
  /** Folder colour on the homepage */
  color: string;
  /** Text version of `color` with at least 4.5:1 contrast on the page background */
  ink: string;
  /** Main topic the project is filed under on the projects page */
  discipline: DisciplineId;
  /** One sentence: what the project is and who it is for */
  summary: string;
  /** What a visitor finds inside the folder, shown under the active folder */
  contents: string[];
  meta: {
    role: string;
    stack: string;
    duration: string;
  };
  /** First three are fanned out of the folder */
  images: ProjectImage[];
  sections: ProjectSection[];
  caseStudy?: CaseStudy;
  /** Drafts show up in development only */
  draft?: boolean;
}

const pic = (file: string, alt: string, fit?: "contain"): ProjectImage => ({
  src: `/images/projects/${file}`,
  alt,
  ...(fit && { fit }),
});

const img = (slug: string, n: number, alt: string): ProjectImage => ({
  src: `/images/projects/${slug}-${n}.svg`,
  alt,
});

/**
 * Case-study skeleton. Every project tells its story in the same four steps,
 * so visitors know where to look. The bodies are writing prompts: replace
 * each one with the real story (TODO(Eugene)).
 */
const placeholderSections = (slug: string): ProjectSection[] => [
  {
    heading: "The problem",
    body: "In two or three sentences: who was this for, what was going wrong for them, and what was the brief or goal? Mention the client or course if there was one.",
    image: img(slug, 1, "Overview of the project"),
  },
  {
    heading: "Research & early concepts",
    body: "What did you find out (interviews, tests, competitor analysis) and which ideas did you sketch? Name one idea you threw away and why.",
    image: img(slug, 2, "Early sketches and concepts"),
  },
  {
    heading: "Frontend build",
    body: "How is it built? Name the main components, how data and state flow, and one technical decision you are proud of. Add what you did for accessibility and performance.",
    image: img(slug, 3, "Component structure"),
  },
  {
    heading: "Result & reflection",
    body: "What did the final product achieve? Include feedback from users or teachers, and finish with what you learned and what you would do differently next time.",
    image: img(slug, 4, "Final result"),
  },
];

const hv = (file: string, alt: string, caption?: string, fit?: "contain"): CaseStudyImage => ({
  src: `/images/projects/hiccupviews/${file}`,
  alt,
  ...(caption && { caption }),
  ...(fit && { fit }),
});

const hiccupviewsCaseStudy: CaseStudy = {
  kicker: "Selected project / 01",
  year: "2026",
  tagline: "Photography. Design. Technology.",
  facts: [
    { term: "Role", value: "Designer & developer" },
    { term: "Type", value: "Independent project" },
    { term: "Disciplines", value: "Brand, UX/UI, front-end, photography" },
    { term: "Stack", value: "React, TypeScript, Tailwind, Framer Motion, Vercel" },
  ],
  links: [
    { label: "Visit live site", href: "https://hiccupviews-portfolio.vercel.app" },
    { label: "View code", href: "https://github.com/Kilrlongbow/hiccupviews-portfolio" },
  ],
  reel: [
    hv("reel/klr05737.jpg", "Close portrait of a woman resting her cheek on her hand"),
    hv("reel/dsc03575.jpg", "Crowd celebrating around a statue in a city square, red flares and smoke"),
    hv("reel/klr00148.jpg", "Woman in a white jacket smiling in profile"),
    hv("reel/dsc05842-2.jpg", "Two friends smiling with drinks at a warmly lit bar"),
    hv("reel/klr00562.jpg", "Woman in glasses with newspaper text projected across her face"),
    hv("reel/klr02129.jpg", "Two friends in glitter laughing at a party"),
    hv("reel/klr03810.jpg", "Man with sunglasses and a man bun in warm golden light"),
    hv("reel/klr01235.jpg", "Three friends in costume under pink light, one in a skull mask"),
    hv("reel/klr08956.jpg", "Woman with curly hair in a white sweatshirt"),
    hv("reel/dsc06051-2.jpg", "Two friends making peace signs in a neon-lit bar"),
    hv("reel/klr04543.jpg", "Man in a purple hoodie crouching, looking into the camera"),
    hv("reel/klr00175.jpg", "Man in a bandana mid-dance at a party"),
    hv("reel/klr09951.jpg", "Man in round sunglasses in sunlight"),
    hv("reel/klr01135.jpg", "Woman in a corset and white blouse at a dark party"),
    hv("reel/klr02013.jpg", "Black-and-white photo of two friends, one winking"),
    hv("reel/dsc05702.jpg", "Couple kissing in a bar lit by warm and neon light"),
  ],
  chapters: [
    {
      id: "overview",
      title: "Overview",
      heading: "From a photography page to a creative identity.",
      body: [
        "Hiccupviews started as my Instagram page: a place to document people, moments and experiences from my perspective.",
        "In this project I turned it into a brand with its own visual language and website. I did the research, identity, photography, interface design and front-end development myself, from the first idea to a live site.",
      ],
      images: [hv("v2-scroll-hero.jpg", "The Hiccupviews website hero: the handwritten logo inside a ring of photos", "The finished website: the logo surrounded by a ring of photos.")],
    },
    {
      id: "challenge",
      title: "Challenge",
      heading: "Moving beyond social media.",
      body: [
        "On Instagram I had little control over how the brand was experienced or how its services were explained. There was no place that brought the personality, photography and offer together.",
      ],
      quote:
        "How might I turn an existing photography page into a distinctive creative brand through strategic design, visual storytelling and digital development?",
    },
    {
      id: "research",
      title: "Research & strategy",
      heading: "Understanding the opportunity.",
      body: [
        "I looked at how photography brands present themselves, how image-led websites structure their content, and how technology like AR can extend a photograph.",
        "That set the direction: authentic, simple and story-led. Hiccupviews became a studio that captures and designs visual experiences for people, brands and events, with room to grow into film and interactive work.",
      ],
      images: [
        hv("moodboard-1.jpg", "Moodboard in deep red and black with magazine layouts and portrait photography", "Moodboard: deep reds, editorial layouts, close portraits."),
        hv("moodboard-2.jpg", "Black-and-white moodboard with streetwear portraits and poster typography", "Moodboard: monochrome, poster type, street style."),
      ],
    },
    {
      id: "identity",
      title: "Visual identity",
      heading: "A distinctive visual signature.",
      body: [
        "I tested typefaces, letterforms and camera and eye symbols. Plain type felt too generic, so I drew a cursive, illustrated H, which gave the identity the personal touch it needed.",
        "Paired with a neutral, gallery-like palette and one red accent, the identity lets the photography lead. Inter carries the website; Gill Sans gives the brand documents an editorial feel.",
      ],
      images: [
        hv("logo-type-tests.png", "Sheet of typeface tests for the Hiccupviews name with camera and eye icons", "Type and symbol tests.", "contain"),
        hv("logo-iterations.png", "Grid of handwritten Hiccupviews logo iterations with an eye in the letter o", "Handwritten iterations.", "contain"),
        hv("logo-final.png", "Final Hiccupviews logo: a handwritten wordmark with a large cursive H and an eye above the name", "The final logo.", "contain"),
        hv("palette.png", "Colour palette: light grey, deep red, off-white and dark wine red", "Palette: neutrals with a red accent.", "contain"),
      ],
    },
    {
      id: "ux",
      title: "UX & interface",
      heading: "Designing the digital experience.",
      body: [
        "I tried several sitemaps before settling on a focused structure: home, work, services, about and contact, with room for future services.",
        "I sketched layouts by hand first, without worrying about styling or code, then turned the strongest ideas into digital wireframes.",
      ],
      images: [
        hv("sitemap-early.png", "Early sitemap: home branching to about, portfolio with three projects, and contact", "An early, simple sitemap.", "contain"),
        hv("sitemap-final.png", "Final sitemap: home branching to work, services, pricing, about, blog and contact", "The final structure, with room to grow.", "contain"),
        hv("sketch-scroll.jpg", "Hand-drawn wireframe of a full-screen image that scrolls into the services list", "Sketch: a full-screen image that scrolls into the services.", "contain"),
        hv("wireframe-image-led.png", "Digital wireframe of an image-led homepage with a headline and image reveals", "Digital wireframe of the image-led homepage.", "contain"),
      ],
    },
    {
      id: "development",
      title: "Development",
      heading: "Translating design into a working website.",
      body: [
        "I built the site in React and TypeScript with Vite and Tailwind, and used Framer Motion and Lenis for scroll-based animation and smooth transitions.",
        "I studied component libraries like 21st.dev and adapted their interactions to the Hiccupviews look, then deployed the site on Vercel.",
      ],
      images: [
        hv("v1-home.jpg", "Version 1 homepage: the name Hiccup views over a dark photo of confetti at a concert", "Version 1: a dark, photo-filled hero."),
        hv("v2-dark-sphere.jpg", "Version 2 homepage in dark mode with photos floating in a 3D sphere", "Version 2: photos floating in a 3D sphere."),
      ],
    },
    {
      id: "photography",
      title: "Photography",
      heading: "Creating the content behind the experience.",
      body: [
        "The photography is my own. For the first version I focused on portraits and events, two very different settings that share one thing: real, unposed human connection.",
        "Because I made both the images and the platform, the content, identity and interface work as one.",
      ],
      images: [
        hv("photo-portrait.jpg", "Woman in a denim top posing against a white car in a parking garage", "Portraits."),
        hv("photo-event.jpg", "Crowd in red celebrating around a statue in a city square, under red flare smoke", "Events."),
      ],
    },
    {
      id: "iteration",
      title: "Iteration",
      heading: "Refining the experience.",
      body: [
        "Each step from sketch to wireframe to code showed where to cut. I asked how much text was really needed, how to group the photos and when an animation helps rather than distracts.",
        "The dark sphere became a light, calmer homepage with a clear tagline and two actions: view the portfolio or book a shoot.",
      ],
      images: [
        hv("v2-white.jpg", "Light version of the homepage with floating photos, the tagline and buttons to view the portfolio or book a shoot", "The refined light homepage with clear calls to action."),
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      heading: "Bringing the identity to life.",
      body: [
        "Hiccupviews now has a visual identity, a clear creative direction and its own live website, independent of Instagram.",
        "The project brings brand strategy, visual identity, photography, UX/UI design and front-end development together in one experience.",
      ],
      link: { label: "Visit the live site", href: "https://hiccupviews-portfolio.vercel.app" },
    },
    {
      id: "future",
      title: "Future exploration",
      heading: "Beyond the static image.",
      body: [
        "A concept I researched but have not built yet: augmented reality that turns a printed photo into a trigger for video, animation or sound, revealing the story behind the moment.",
      ],
      flow: ["Printed photo", "Image recognition", "Video, sound or animation"],
      flowLabel: "Concept flow",
      flowNote: "Concept, not built yet",
    },
    {
      id: "reflection",
      title: "Reflection",
      heading: "From concept to experience.",
      body: [
        "I took this project from idea to live product on my own. It taught me how design decisions and technical limits shape each other, and that a site is never finished: I treat it as a product that keeps improving through feedback.",
      ],
    },
  ],
};

/** Crow Studios image; shown whole by default, `null` fills the frame */
const cs = (file: string, alt: string, caption?: string, fit: "contain" | null = "contain"): CaseStudyImage => ({
  src: `/images/projects/crow-studio/${file}`,
  alt,
  ...(caption && { caption }),
  ...(fit && { fit }),
});

const crowStudioCaseStudy: CaseStudy = {
  kicker: "Case study / 02",
  year: "2026",
  tagline: "Branding. Strategy. Collaboration.",
  facts: [
    { term: "My role", value: "Graphic designer, photographer & presenter" },
    { term: "Team", value: "5 ICT & Media Design students" },
    { term: "Stakeholder", value: "JoinUs Foundation" },
    { term: "Disciplines", value: "Branding, strategy, creative direction" },
  ],
  links: [{ label: "Play Kauwe Bende", href: "https://kauwebende.vercel.app" }],
  wall: {
    caption: "Flash cards from Kauwe Bende, the conversation game we made for JoinUs, in its four colour categories. Click a card to bring it to the centre.",
    cards: [
      { category: "positive", symbol: "crow", question: "If your life was a meme, what would the caption say?" },
      { category: "reflective", symbol: "feather", question: "What do you wish people understood about you?" },
      { category: "future", symbol: "egg", question: "What skill would you love to master?" },
      { category: "competitive", symbol: "stick", question: "Defend an unpopular food opinion." },
      { category: "positive", symbol: "feather", question: "What weird food combination do you enjoy?" },
      { category: "reflective", symbol: "crow", question: "When was the last time you felt deeply connected to someone?" },
      { category: "future", symbol: "stick", question: "What trip would you love to take soon?" },
      { category: "competitive", symbol: "egg", question: "What movie would you defend forever?" },
      { category: "positive", symbol: "egg", question: "What's the best piece of advice you've ever received?" },
      { category: "reflective", symbol: "stick", question: "What news headline would describe your past year?" },
      { category: "future", symbol: "crow", question: "What moment this year would you fast forward to?" },
      { category: "competitive", symbol: "feather", question: "Rank these: sleep, money, free time." },
      { category: "positive", symbol: "stick", question: "What object deserves a massive upgrade?" },
      { category: "reflective", symbol: "egg", question: "What advice did you ignore but later realised was right?" },
      { category: "future", symbol: "feather", question: "What would your dream internship look like?" },
      { category: "competitive", symbol: "crow", question: "What is the ultimate study snack?" },
    ],
  },
  chapters: [
    {
      id: "overview",
      title: "Project overview",
      heading: "Building a creative agency with a purpose.",
      body: [
        "Crow Studios is the creative media agency five ICT & Media Design students at Fontys set up for the Media Creation challenge. We had to form our own agency, give it a professional identity and use it to take on a real social challenge.",
        "We built everything from scratch: the name, brand identity, mission, vision, communication and creative direction, around the theme \"Social Experiences for Students in Need\".",
      ],
      images: [cs("team-and-sketches.jpg", "Illustrated portraits of the five team members above a whiteboard of bird-themed name and logo sketches", "The five of us, and the first whiteboard of name ideas.")],
    },
    {
      id: "stakeholder",
      title: "The stakeholder",
      heading: "Designing for meaningful social connections.",
      body: [
        "JoinUs is a Dutch foundation that tackles loneliness among young people and helps them build meaningful social connections.",
        "Working with them gave our agency a real context. We had to understand what stops young people from joining in and talking to strangers, and how interactive media could make that first step easier. That meant looking at the challenge from a human side, not only a design side.",
      ],
    },
    {
      id: "establishing",
      title: "Establishing Crow Studios",
      heading: "Five individuals. One creative vision.",
      body: [
        "Before we could help JoinUs, we had to decide who we were. Each of us brought different skills, so we turned them into one shared identity that would guide how we worked and communicated.",
      ],
      list: [
        "A distinctive name and visual identity",
        "A shared mission, vision and values",
        "A consistent creative direction",
        "Clear roles and responsibilities",
        "A professional way of working together",
        "Brand guidelines for all future work",
      ],
    },
    {
      id: "my-role",
      title: "My role",
      heading: "Graphic designer, photographer and presenter.",
      body: [
        "In the team charter I took on graphic design, photography, presenting and part of the documentation.",
        "I led the name and logo exploration: sketching bird-based names, researching their symbolism and designing a logo concept of my own. When the group chose another logo, I worked out the palette options and homepage variants that went into the brand guide.",
      ],
      images: [cs("eugene-swot.jpg", "Eugene's personal SWOT: strengths vision-first thinking and graphic design, weaknesses self-dependence and time management", "My personal SWOT, written at the start of the project.")],
    },
    {
      id: "research",
      title: "Research & discovery",
      heading: "Learning how creative studios present themselves.",
      body: [
        "I collected the visual language of other creative studios in mood boards: bold type, dark backgrounds and bright accents.",
        "Next to the visuals we researched what a crow stands for, so the identity would have a reason behind it and not just a look.",
      ],
      images: [cs("moodboards.jpg", "Mood board of creative studio branding with bold typography and bright accents on dark backgrounds", "Mood board of studio identities that shaped our direction.")],
    },
    {
      id: "naming",
      title: "Naming & symbolism",
      heading: "Giving visibility to overlooked experiences.",
      body: [
        "We explored parrots, ravens and birds in general. Parrot felt too playful and raven too dark. Crow was the balance: intelligent, observant and social, but often misunderstood.",
        "That made it fit the challenge. Young people who feel lonely often have experiences others don't see. The crow became our philosophy: look beyond what is visible before you design.",
      ],
      quote: "On the outside, a crow is seen as a harbinger of death. On the inside, crows are smart, social, playful creatures.",
      images: [cs("name-sketches.jpg", "Hand-drawn sketches of names such as Social Studios, Bird Studio, Raven Studio, Parrot Studio and Crow Studio", "Name sketches: social, bird, raven, parrot and crow.")],
    },
    {
      id: "strategy",
      title: "Brand strategy",
      heading: "Mission, vision and values.",
      body: [
        "Our mission: build something that brings people together through shared experiences. Our vision: a social tool that stays relevant and useful for years.",
        "Four values kept the team on track: punctuality, communication, respecting deadlines and being creative.",
      ],
      images: [cs("guide-values.jpg", "Brand guide slide listing the four values next to the mascot asking What is Crow Studio?", "Our values, as they appear in the brand guide.")],
    },
    {
      id: "identity",
      title: "Visual identity",
      heading: "From a realistic crow to a bold mark.",
      body: [
        "My own concept paired a realistic crow with a handwritten \"Crow Studio\" wordmark and an orange and red palette. It had energy, but the group chose Jannes's simpler crow mark because it was more robust at small sizes.",
        "I then tested lockups, layouts and palettes around that mark. We settled on navy, violet and pink, with Krona One for headings and Kufam for text.",
      ],
      images: [
        cs("eugene-logo-concept.jpg", "Eugene's logo concept: a realistic crow illustration with a handwritten Crow Studio wordmark and an orange palette", "My first concept, with its own palette."),
        cs("logo-lockups.jpg", "Five lockups of the final crow mark with the Crow Studios wordmark in different arrangements", "Lockups of the chosen crow mark."),
        cs("palette-iterations.jpg", "Three palette options: Black and Gold Elegance, Dark Enchantment in pink and navy, and a gold and wine variant", "Palette iterations I made for the group."),
      ],
    },
    {
      id: "applications",
      title: "Brand applications",
      heading: "Seeing the identity at work.",
      body: [
        "To test the identity in context, I mocked up homepage variations in each palette, from navy to wine red to pink. Gianmarco designed our mascot Crowine, a shy introvert in a crow hat, for promotional material.",
      ],
      images: [
        cs("homepage-variants.jpg", "Homepage mockups for Crow Studios in navy, wine red and pink colour variations", "Homepage variations in each palette."),
        cs("guide-mascot.jpg", "Brand guide slide with the rules for the mascot Crowine and her character sheet", "Mascot rules for Crowine."),
      ],
    },
    {
      id: "guidelines",
      title: "Brand guidelines",
      heading: "One system the whole team could use.",
      body: [
        "Everything came together in a brand guide: how to use the logo, the colour palette, the fonts, the mascot and which file types to deliver. It meant anyone on the team could make work that looked like Crow Studios.",
      ],
      images: [
        cs("guide-logo-usage.jpg", "Brand guide slide showing correct use of the crow logo in black and white", "Logo usage."),
        cs("guide-palette.jpg", "Brand guide colour palette: off-white, deep navy, violet, pink, teal and blue", "Colour palette."),
        cs("guide-fonts.jpg", "Brand guide slide with the fonts Kufam for text and Krona One for headings", "Typography."),
      ],
    },
    {
      id: "iterations",
      title: "Testing & iterations",
      heading: "Letting feedback decide.",
      body: [
        "We didn't pick the name or logo on our own taste. We presented the options to classmates, listened to their reactions and let the feedback decide. My own logo didn't make it, and that was the right call: the final mark is simpler and stronger.",
      ],
      flow: ["Bird names sketched", "Feedback from classmates", "Crow Studios chosen", "Logo, palette and UI variants"],
      flowLabel: "How the identity was decided",
    },
    {
      id: "collaboration",
      title: "Creative collaboration",
      heading: "A team contract we actually used.",
      body: [
        "We wrote a team charter and contract with roles, ways of working and consequences, so five people could work as one studio.",
      ],
      list: [
        "Stand-up every Monday, stand-down every Thursday",
        "Discord to talk, Teams for files",
        "Trello for tasks, GitLab for code",
        "Own branches, merge when finished",
        "Files in shared formats and folders",
        "A two-strike system for missed agreements",
      ],
    },
    {
      id: "outcome",
      title: "Final outcome",
      heading: "A complete agency identity.",
      body: [
        "Crow Studios ended up with a name with meaning, a logo, palette and type system, a mascot, a brand guide, a team charter and a clear mission. That foundation is what we took into the JoinUs challenge.",
      ],
    },
    {
      id: "kauwe-bende",
      title: "Kauwe Bende",
      heading: "From agency to a game that gets people talking.",
      body: [
        "With the agency in place, we built our answer for JoinUs. It started as a phone game that matched players by their answers, and became Kauwe Bende (\"crow gang\"), a card game played around a table.",
        "Each card has a colour category (positive, reflective, future or competitive) and a symbol (crow, feather, stick or egg). You play a card that matches the colour or symbol on the pile and answer a question from its category. We tested it in three sessions with 13 players. Every session got people talking; the feedback was to make it less like Uno, with stranger questions and more action cards.",
      ],
      flow: ["Match the colour or symbol", "Answer a question", "Talk"],
      flowLabel: "How a turn works",
      images: [
        cs("cards-positive.jpg", "Sheet of yellow Positive question cards from Kauwe Bende with crow, feather, stick and egg symbols", "Positive cards, ready to print.", undefined),
        cs("cards-reflective.jpg", "Sheet of blue Reflective question cards from Kauwe Bende", "Reflective cards.", undefined),
      ],
    },
    {
      id: "final-game",
      title: "The final game",
      heading: "A playable game, live on the web.",
      body: [
        "The finished Kauwe Bende combines the physical cards with a companion web app on a tablet in the middle of the table. The colour of the card you play decides which category you tap; the app then gives you a random question to answer, and others can join in.",
        "The four category cards float in a 3D scene built with Three.js and tilt along when you move the tablet. Questions are in Dutch and can be read aloud, a player may ask for one other question per turn, and the full rules are one tap away. The app installs to the home screen and works like a native app.",
      ],
      list: [
        "Four 3D category cards, one per colour",
        "Random questions per category",
        "Read aloud in a Dutch voice",
        "One \"other question\" per turn",
        "Tilt the tablet to move the scene",
        "Installs to the home screen",
      ],
      phones: true,
      images: [
        cs("kauwe-live-scene.jpg", "Kauwe Bende app: four 3D Kauwe Bende cards in yellow, green, blue and red on a dark purple grid", "The four categories as 3D cards.", null),
        cs("kauwe-live-question.jpg", "Kauwe Bende app showing a yellow Positiviteit question with buttons to read it aloud, pick another question or close", "A Positive question, with read-aloud.", null),
        cs("kauwe-live-rules.jpg", "Kauwe Bende app with the rules panel open, listing the four colour categories and how to set up", "The rules, built into the app.", null),
      ],
      link: { label: "Play Kauwe Bende", href: "https://kauwebende.vercel.app" },
    },
    {
      id: "reflection",
      title: "Personal reflection",
      heading: "What I learned about working as a studio.",
      body: [
        "I learned that a brand needs a reason before a look, and that letting go of my own concept made the result better.",
        "I also learned to be honest about how I work. I am strongest when I can set the creative direction early, and I want to join planning sooner and ask for feedback more often, instead of working alone and showing my work late.",
      ],
      quote: "I should lean into my strengths of being a vision-first creative: defining direction, feeling and outcome before execution.",
    },
  ],
};

const allProjects: Project[] = [
  {
    slug: "hiccupviews",
    title: "HiccupViews",
    color: "#C1121F",
    ink: "#C1121F",
    discipline: "visual-design",
    contents: ["Research & strategy", "Visual identity", "UX & interface", "Development", "Photography"],
    summary:
      "An independent project that turned my photography page into a multidisciplinary brand: research, visual identity, interface design and front-end development in one live website.",
    meta: { role: "Designer & developer", stack: "React, TypeScript, Tailwind, Vite", duration: "Spring 2026" },
    caseStudy: hiccupviewsCaseStudy,
    images: [
      pic("hiccupviews-1.png", "The HiccupViews logo: a handwritten wordmark with an eye", "contain"),
      pic("hiccupviews-2.jpg", "Hand-drawn wireframes for the HiccupViews website", "contain"),
      pic("hiccupviews-3.jpg", "HiccupViews event photo of two friends at a party"),
      pic("hiccupviews-4.jpg", "HiccupViews portrait of a woman looking at her phone"),
    ],
    sections: [
      {
        heading: "The problem",
        body: "HiccupViews only lived on Instagram. I wanted to turn it into a real brand, with a clear identity and a website that brands and event organisers can book from.",
      },
      {
        heading: "Research & early concepts",
        body: "I studied photography portfolio sites, defined the brand's mission, values and audience, and sketched the site structure on paper first.",
      },
      {
        heading: "Brand & website",
        body: "I designed the logo and built the portfolio site in React and TypeScript, with galleries for events and portraits.",
      },
      {
        heading: "Result & reflection",
        body: "HiccupViews now has a brand and a home outside Instagram. Next I want to explore AR, so a printed photo can open a digital story.",
      },
    ],
  },
  {
    slug: "crow-studio",
    title: "Crow Studios",
    color: "#003049",
    ink: "#003049",
    discipline: "interaction",
    contents: ["Agency", "Brand strategy", "Visual identity", "Kauwe Bende", "Playable game"],
    summary:
      "The creative agency five of us built from scratch, and what it made: Kauwe Bende, a conversation card game for the JoinUs Foundation, now playable with its 3D companion app on the web.",
    meta: { role: "Graphic designer, photographer & presenter (team of 5)", stack: "Illustrator, Figma, JavaScript, Three.js, Vite", duration: "Spring 2026" },
    caseStudy: crowStudioCaseStudy,
    images: [
      pic("crow-studio-1.jpg", "Crow Studios brand guide page with the team values and the mascot Crowine", "contain"),
      pic("crow-studio-2.jpg", "JoinUs game: creating your character", "contain"),
      pic("crow-studio-3.jpg", "JoinUs game: picking favourite film genres", "contain"),
      pic("crow-studio-4.jpg", "JoinUs game: drawing a question card", "contain"),
    ],
    sections: [
      {
        heading: "The problem",
        body: "JoinUs fights loneliness among young people, but many visitors at their events find it hard to start a conversation. They asked for a new game for groups of three or four.",
      },
      {
        heading: "Research & early concepts",
        body: "I sketched card-game concepts and researched conversation-starting questions. Our chosen idea pairs players who give the same answer.",
      },
      {
        heading: "Game prototype",
        body: "Players join on their phone, build a character from their interests and draw question cards. The phone stays in the background so the talking happens face to face.",
      },
      {
        heading: "Result & reflection",
        body: "We tested it with players and used their feedback to improve the character builder. I learned I should join planning earlier and ask for feedback more often.",
      },
    ],
  },
  {
    slug: "smarthome",
    title: "SmartHome",
    color: "#669BBC",
    ink: "#2F6585",
    discipline: "interaction",
    contents: ["Problem", "Research", "Frontend build", "Result"],
    summary: "TODO(Eugene): one sentence on what SmartHome is and who it is for.",
    meta: { role: "Frontend developer", stack: "React, REST API", duration: "5 weeks" },
    images: [1, 2, 3, 4].map((n) => img("smarthome", n, `SmartHome screen ${n}`)),
    sections: placeholderSections("smarthome"),
  },
  {
    slug: "krom-studio",
    title: "Krom Studio",
    color: "#780000",
    ink: "#780000",
    discipline: "ux-research",
    contents: ["Problem", "Research", "Prototype", "Result"],
    summary:
      "Linked: for Krom Studio's brief Who Owns the Night?, a web app that lets someone who feels unsafe on a night out in Eindhoven ask for help in one tap.",
    meta: { role: "Researcher, designer & developer (team of 4)", stack: "HTML, CSS, JavaScript, NFC", duration: "Sep 2026 – Jan 2027" },
    images: [
      pic("krom-studio-1.jpg", "User journey of Sara asking for help during a night out", "contain"),
      pic("krom-studio-2.jpg", "Three concept directions for the help screen, with one-tap chosen", "contain"),
      pic("krom-studio-3.jpg", "Wireframes of the request flow: idle, sent, received and cancelled", "contain"),
      pic("krom-studio-4.jpg", "Flow diagram of a help request", "contain"),
    ],
    sections: [
      {
        heading: "The problem",
        body: "Eindhoven already has night-time support, but people who feel something is wrong often don't know where to go or what will happen if they ask.",
      },
      {
        heading: "Research & early concepts",
        body: "We mapped existing services and user journeys, then compared three help screens and chose the simplest: one big button.",
      },
      {
        heading: "Prototype",
        body: "Linked lets you ask for help, share an approximate location only if you choose, and cancel at any time. An NFC wristband opens it without an app.",
      },
      {
        heading: "Result & reflection",
        body: "The prototype is still being tested with users and volunteers. It taught me to design for people under stress: fewer choices, clear words, no surprises.",
      },
    ],
  },
  {
    slug: "new-project-2",
    title: "New PR 2",
    color: "#D9A441",
    ink: "#8A5A00",
    discipline: "frontend",
    contents: ["Open slot"],
    summary: "Open slot for the next project.",
    meta: { role: "—", stack: "—", duration: "—" },
    images: [1, 2, 3, 4].map((n) => img("new-project-2", n, `New project 2 image ${n}`)),
    sections: placeholderSections("new-project-2"),
    draft: true,
  },
];

/** A section without its own image shows the project image in the same position */
const withSectionImages = (project: Project): Project => ({
  ...project,
  sections: project.sections.map((section, i) => ({
    ...section,
    image: section.image ?? project.images[i],
  })),
});

export const projects: Project[] = (
  process.env.NODE_ENV === "production"
    ? allProjects.filter((project) => !project.draft)
    : allProjects
).map(withSectionImages);

/** Text still waiting for real content; hidden on the site, listed in the change log */
export function isPlaceholder(text: string) {
  return text.startsWith("TODO");
}

export function projectsByDiscipline() {
  return disciplines
    .map((discipline) => ({
      ...discipline,
      projects: projects.filter((project) => project.discipline === discipline.id),
    }))
    .filter((group) => group.projects.length > 0);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

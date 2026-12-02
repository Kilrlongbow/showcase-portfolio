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
  /** Small labelled steps shown as a flow, e.g. for a concept */
  flow?: string[];
  images?: CaseStudyImage[];
  link?: { label: string; href: string };
}

/** Long-form case study with a looping photo reel beside the story */
export interface CaseStudy {
  kicker: string;
  year: string;
  tagline: string;
  facts: { term: string; value: string }[];
  links: { label: string; href: string }[];
  reel: ProjectImage[];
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
    title: "Crow Studio",
    color: "#003049",
    ink: "#003049",
    discipline: "interaction",
    contents: ["Problem", "Research", "Game prototype", "Result"],
    summary:
      "Our student media agency. For the JoinUs Foundation we made an icebreaker game that helps young people start real conversations.",
    meta: { role: "Concept & research (team of 5)", stack: "HTML, CSS, JavaScript", duration: "Spring 2026" },
    images: [
      pic("crow-studio-1.jpg", "Crow Studio brand guide page with the team values and the mascot Crowine", "contain"),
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

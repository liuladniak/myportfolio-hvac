// Content for the HVAC / BIM portfolio. Everything marked TODO is a placeholder to be replaced.
export const site = {
  name: "Liu Ladniak",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About & contact", href: "/about" },
  ],
  contact: {
    email: "liuladniak@gnail.com", // TODO: confirm the email (copied from the developer site, looks like a typo)
    github: "https://github.com/liuladniak",
    linkedin: "https://www.linkedin.com/in/liuladniak/",
  },
  status: "Open to HVAC design / BIM roles", // TODO: final wording once the target role is decided
  statusShort: "Open to work",
  cv: "/Liu-Ladniak-CV.pdf", // TODO: add the HVAC CV to public/ under this name
  availability: {
    location: "TODO: location",
    setup: "remote / hybrid / open to relocation",
    timezone: "TODO: time zone",
  },
  // Google Analytics ID for this site. Leave null until a separate property is created.
  analyticsId: null as string | null,
};

// Secondary projects on the homepage. TODO: replace the placeholder card.
export const otherProjects = [
  {
    title: "TODO: second project",
    text: "A short, plain-language description of the project.",
    note: "Placeholder",
  },
];

export const home = {
  title: "Liu Ladniak — HVAC design & BIM",
  description:
    "Portfolio of Liu Ladniak: HVAC design and Revit MEP modelling for commercial buildings.",
  tagline: "TODO: one-line headline, e.g. HVAC design and Revit MEP modelling for commercial buildings.",
  summary:
    "TODO: short intro. Text wrapped in ==double equals== is highlighted, e.g. a ==degree in building engineering==.",
  actions: [
    { label: "See my work", href: "#work" },
    { label: "View CV", href: site.cv, external: true },
    { label: "About & contact", href: "/about" },
  ],
  tags: ["Portfolio", "HVAC · BIM"],
  skills: {
    label: "Tools",
    text: "TODO: e.g. Revit MEP, Navisworks, AutoCAD",
  },
  heroImage: {
    alt: "Line illustration of a woman with long wavy hair, round glasses and a striped sweater, resting her chin on her hand",
  },
  facts: {
    kicker: "Overview",
    heading: "A little about me",
    items: [
      {
        icon: "compass",
        title: "Engineering background",
        note: "TODO: degree and specialisation.",
      },
      {
        icon: "globe",
        title: "International experience",
        note: "Worked in the US, Canada and Europe, adapting to different cultures, time zones and ways of working.",
      },
      {
        icon: "users",
        title: "Teaching & mentoring",
        note: "TODO: keep or replace with something closer to HVAC work.",
      },
      {
        icon: "book",
        title: "Always learning",
        note: "TODO: what you are learning now.",
      },
    ],
  },
  work: {
    kicker: "Projects",
    heading: "Selected work",
    intro: "TODO: one line introducing the projects.",
    primary: {
      label: "Main case study",
      title: "TODO: main project",
      tagline: "TODO: e.g. HVAC design for a small restaurant",
      text: "TODO: what the building is, what you designed and modelled, and what the deliverables are.",
      tech: ["Revit MEP", "Navisworks"],
      actions: [] as { label: string; href: string }[],
      sectionsLabel: "On the page",
      sections: [
        { title: "TODO: section", blurb: "What this section shows", color: "#007aff" },
        { title: "TODO: section", blurb: "What this section shows", color: "#34c759" },
      ] as { title: string; blurb: string; color: string; href?: string }[],
    },
    moreLabel: "More projects",
  },
  contact: {
    kicker: "Contact",
    heading: "Get in touch",
    lead: "TODO: e.g. Hiring an HVAC designer?",
    emphasis: "I’d be glad to talk.",
    text: "Email is the quickest way to reach me. I reply in English or Ukrainian.",
    imageAlt: "A paper plane flying along a dotted trail",
  },
};

export const about = {
  title: "About & contact — Liu Ladniak",
  description: "About Liu Ladniak, HVAC design and BIM, and how to get in touch.",
  heading: "My journey",
  kicker: "About & contact",
  story: [
    "I graduated with a Master's degree with honors in Building and Civil Engineering from Vinnytsia National Technical University in 2018.",
    "TODO: work experience related to HVAC / construction.",
    "TODO: what role you are looking for now.",
  ],
  portrait: {
    alt: "Liu Ladniak walking through a greenhouse entrance, seen from behind",
  },
};

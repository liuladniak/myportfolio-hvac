// Site-wide content for the HVAC design portfolio.
export const site = {
  name: "Liu Ladniak",
  fullName: "Liudmyla Ladniak",
  nav: [
    { label: "Project", href: "/projects/restaurant-hvac" },
    { label: "About & contact", href: "/about" },
  ],
  contact: {
    email: "liuladniak@gmail.com",
    github: "https://github.com/liuladniak",
    linkedin: "https://www.linkedin.com/in/liuladniak/",
  },
  status: "Open to HVAC design roles",
  statusShort: "Open to work",
  // Path of the CV in public/. Set to null to hide every CV link until the PDF is added.
  cv: "/files/Liu-Ladniak_CV.pdf" as string | null,
  availability: {
    location: "Toronto, Canada",
    setup: "remote / hybrid / open to relocation",
  },
  // Google Analytics ID for this site. Leave null until a separate property is created.
  analyticsId: null as string | null,
};

export const home = {
  title: "Liu Ladniak — HVAC design",
  description:
    "HVAC design portfolio of Liu Ladniak: loads, equipment selection, kitchen exhaust, duct design and a full Revit drawing set for a full-service restaurant.",
  tags: ["Portfolio", "HVAC design · Revit MEP"],
  heroImage: {
    alt: "Line illustration of a woman with long wavy hair, round glasses and a striped sweater, resting her chin on her hand",
  },
  roles: ["HVAC / Mechanical Design", "BIM", "MEP"],
  rolesSecondary: ["Software Developer", "AI", "Python"],
  tagline: "Commercial buildings, from load calculation to an issued drawing set.",
  summary:
    "==Master's in Building and Civil Engineering (HVAC major)==.",
  skills: {
    label: "Tools",
    text: "Revit 2027 (MEP), Carrier HAP 6.4, COMcheck, Dynamo / Python, Excel",
  },
  capabilities: {
    kicker: "What I do",
    heading: "Design work I can take on",
    items: [
      {
        icon: "thermo",
        title: "Loads & psychrometrics",
        proof: "30.1 tons · HAP 6.4",
        href: "/projects/restaurant-hvac#challenges",
        note: "Carrier HAP, ventilation, humidity checks.",
      },
      {
        icon: "hood",
        title: "Kitchen ventilation",
        proof: "UL 710 hood · 3,450 cfm",
        href: "/projects/restaurant-hvac#challenges",
        note: "Type I hoods, grease exhaust, make-up air.",
      },
      {
        icon: "duct",
        title: "Equipment & air distribution",
        proof: "3 RTUs · hot-gas reheat",
        href: "/projects/restaurant-hvac#process",
        note: "RTU selection, duct sizing, static pressure.",
      },
      {
        icon: "sheet",
        title: "Drawings & compliance",
        proof: "8 sheets · COMcheck pass",
        href: "/projects/restaurant-hvac#drawings",
        note: "Revit sets, controls sequences, COMcheck.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    heading: "Get in touch",
    lead: "Hiring an HVAC designer?",
    emphasis: "I’d be glad to talk.",
    text: "Email is the quickest way to reach me. I reply in English or Ukrainian.",
    imageAlt: "A paper plane flying along a dotted trail",
  },
};

// Secondary work, shown smaller under the featured project.
export const otherProjects = [
  {
    title: "CityGo",
    note: "Software · side project",
    text: "Tour booking app and staff dashboard, built end to end.",
    href: "/projects/citygo",
  },
];

export const about = {
  title: "About & contact",
  description: "About Liu Ladniak, HVAC designer, and how to get in touch.",
  kicker: "About & contact",
  heading: "About me",
  story: [
    "I hold a Master's degree in Building and Civil Engineering, with a focus on building engineering systems. My main interests are HVAC, mechanical design and BIM. I am also interested in how software development and emerging technologies can improve engineering work.",
    "Having lived in the United States & Canada for the past five years, I am familiar with the North American professional and cultural environment.",
    "I have a strong interest in engineering fundamentals and understanding how building systems work.",
    "I am developing my skills in Revit MEP,  BIM coordination and Mechanical Engineering. This includes learning how to integrate HVAC systems with other building disciplines and create technical models and documentation.",
    "Alongside engineering, I enjoy exploring Python, software development and AI. I am particularly interested in using these tools to automate repetitive tasks and improve engineering workflows.",
    "My goal is to build a career that combines engineering fundamentals, mechanical design and digital technologies.",
  ],
  portrait: {
    alt: "Liu Ladniak walking through a greenhouse entrance, seen from behind",
  },
};

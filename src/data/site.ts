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
  cv: null as string | null,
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
  tagline: "HVAC designer. Commercial buildings, from load calculation to an issued drawing set.",
  summary:
    "I hold a ==Master's in Building and Civil Engineering (HVAC major)==. My featured project takes a full-service restaurant through the complete design: ==Carrier HAP loads==, rooftop unit selection, kitchen hood exhaust and make-up air, duct design and ==a Revit 2027 drawing set==, with controls and IECC compliance. Every software result is checked by hand.",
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
        note: "Heating and cooling loads in Carrier HAP, ventilation to IMC / ASHRAE 62.1, part-load humidity checks.",
      },
      {
        icon: "hood",
        title: "Kitchen ventilation",
        note: "Type I hood exhaust, grease duct and fan, make-up air and building air balance to IMC 506–508.",
      },
      {
        icon: "duct",
        title: "Equipment & air distribution",
        note: "Rooftop unit selection, diffuser layout, duct sizing and static pressure for fan selection.",
      },
      {
        icon: "sheet",
        title: "Drawings & compliance",
        note: "Revit drawing sets with schedules and details, sequence of operations, COMcheck for IECC 2021.",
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
    text: "A booking app for Istanbul city tours, with an admin dashboard for staff. Built end to end in React, Node.js and PostgreSQL.",
    href: "https://portfolio.liuladniak.com/case-study",
  },
];

export const about = {
  title: "About & contact",
  description: "About Liu Ladniak, HVAC designer, and how to get in touch.",
  kicker: "About & contact",
  heading: "About me",
  story: [
    "I graduated in 2018 from Vinnytsia National Technical University with a Master's in Building and Civil Engineering (HVAC major), with honors.",
    "Before moving into HVAC design, I worked in software: I built web applications and mentored more than 50 students in BrainStation's Software Engineering program. That work taught me to break large problems into checked steps, and to automate the repetitive ones. Today I use Dynamo and Python inside Revit for the same reason.",
    "My restaurant project follows a full design workflow, from load calculation to a revised, issued drawing set, using US codes (IMC, IECC 2021) and industry tools. I am looking for an HVAC designer role where I can grow toward full mechanical design.",
  ],
  portrait: {
    alt: "Liu Ladniak walking through a greenhouse entrance, seen from behind",
  },
};

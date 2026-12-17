// CityGo side-project page (/projects/citygo): the old dev-site case study, cut to about half.
import browse from "../assets/citygo/browse.jpg";
import detail from "../assets/citygo/detail.jpg";
import checkout from "../assets/citygo/checkout.jpg";
import dashboard from "../assets/citygo/dashboard-home.jpg";
import newBooking from "../assets/citygo/new-booking.jpg";
import team from "../assets/citygo/team.jpg";
import milo from "../assets/citygo/milo.jpg";

export const citygo = {
  description:
    "CityGo: a booking platform for a city-tours agency, with a storefront for travellers, a dashboard for staff and one shared API. A software side project by Liu Ladniak.",
  lede: "A full-stack booking platform for a city tour agency: a storefront for travellers with an AI chat assistant, a workspace for staff, one shared backend.",
  note: "An independent project, designed and built from scratch. The apps are live; the bookings in the dashboard are demo data.",
  links: [
    { label: "Client app", href: "https://citygo.liuladniak.com" },
    { label: "Dashboard", href: "https://citygo-dashboard.liuladniak.com" },
    { label: "Source", href: "https://github.com/liuladniak/citygo" },
  ],
  heroAlt: "The CityGo admin dashboard on a laptop and the client app on a phone",
  facts: [
    ["Role", "Sole designer & engineer"],
    ["Timeline", "2025 — ongoing"],
    ["Architecture", "Full-stack · multi-app"],
    ["Status", "Live side project"],
  ] as [string, string][],
  problem:
    "A small tour agency runs bookings through emails and spreadsheets, assigns guides by hand and reconciles payments weekly. Updates get missed.",
  response:
    "CityGo puts bookings, availability, payments and staff work in one platform, so every role sees the same live data.",
  audiences: [
    ["Travellers", "Browse, check dates, book in their currency.", "#007aff"],
    ["Staff", "Create and manage bookings in five steps.", "#34c759"],
    ["Managers", "Assign guides, track revenue.", "#ff9500"],
  ] as [string, string, string][],
  screens: [
    { title: "Client · Browse and search", image: browse, alt: "Tour listing with filters above a grid of tour cards" },
    { title: "Client · Tour details", image: detail, alt: "Tour page with photo gallery, key facts and available dates" },
    { title: "Client · Three-step checkout", image: checkout, alt: "Checkout with trip, details and payment steps beside a price summary" },
    { title: "Dashboard · Overview", image: dashboard, alt: "Dashboard overview with booking stats, activity feed and tasks" },
    { title: "Dashboard · New booking wizard", image: newBooking, alt: "Booking wizard on the guest details step with a live preview" },
    { title: "Dashboard · Team and guides", image: team, alt: "Team directory with a guide profile open" },
  ],
  ai: {
    kicker: "AI assistant",
    heading: "Milo, the AI tour assistant",
    intro: "Travellers ask in plain language; Milo answers and links to the right tour.",
    image: milo as ImageMetadata | null,
    alt: "Milo answering \"Can I swim on any tour?\" with beach options near Istanbul and a link to plan a private trip",
    points: [
      { title: "Grounded in live data", text: "The API picks matching tours from the database and sends them with the question, so Milo only suggests tours that exist." },
      { title: "Python AI service", text: "FastAPI service calling the Google Gemini API, with a system prompt that keeps answers short and on topic." },
      { title: "Guard rails", text: "Prompt-injection filter, rate limit, and a fallback to the contact page for bookings and refunds." },
    ],
  },
  architectureIntro: "Two apps on one server, one shared API, and a few services around it.",
  client: {
    kicker: "Client app",
    heading: "The traveller side",
    intro: "From finding a tour to paying for it.",
    items: [
      { title: "Find a tour", color: "#007aff", text: "Filter by category; each tour has a gallery, route map and reviews." },
      { title: "Choose a date", color: "#34c759", text: "Availability comes from the API, so dashboard changes show up live." },
      { title: "Pay in your currency", color: "#ff9500", text: "Three-step Stripe checkout; the server sets the final price." },
      { title: "AI chat assistant", color: "#af52de", text: "Milo answers questions and suggests real tours." },
      { title: "Your account", color: "#007aff", text: "Google or email sign-in, bookings, wishlist, photo reviews." },
      { title: "Travel guide", color: "#8e8e93", text: "Istanbul tips and help pages, before booking." },
    ],
  },
  admin: {
    kicker: "Admin dashboard",
    heading: "The staff side",
    intro: "Daily agency work in one app, with tools by role.",
    items: [
      { title: "Bookings", color: "#007aff", text: "Five-step wizard for walk-ins and calls; payments, balances, vouchers." },
      { title: "Guide assignment", color: "#ff9500", text: "Assign guides and drivers; they get the tour details by email." },
      { title: "Schedule", color: "#34c759", text: "Central calendar; blocked dates update the storefront at once." },
      { title: "Automated tasks", color: "#af52de", text: "An hourly job creates reminders; staff comment and close them." },
      { title: "Tours & routes", color: "#007aff", text: "Photos, time slots, highlights and a map route editor." },
      { title: "Roles & overview", color: "#8e8e93", text: "Admin, manager and associate access; activity feed and revenue." },
    ],
  },
  hood: [
    { area: "AI assistant", color: "#af52de", place: "Python FastAPI service on the Gemini API. The Node API scores tours against the question and passes the best matches as context." },
    { area: "Database", color: "#ff9500", place: "About 30 PostgreSQL tables on Supabase. A booking writes six tables in one transaction." },
    { area: "Payments & access", color: "#007aff", place: "Stripe Payment Intents with server-side pricing and signed webhooks. Supabase Auth plus role checks in the API." },
    { area: "Background jobs", color: "#af52de", place: "BullMQ sends emails in batches; scheduled jobs create tasks hourly and reminders at 07:00." },
    { area: "Testing & demo data", color: "#34c759", place: "24 tests on cart logic. A Python seeder (psycopg2, Faker) generates realistic demo data." },
    { area: "Deployment", color: "#e0562b", place: "Docker Compose, a self-hosted GitHub Actions runner, Nginx Proxy Manager, Grafana monitoring." },
  ],
  next: [
    { area: "Reliability", color: "#34c759", place: "Idempotent webhooks, server-side availability checks, email retries." },
    { area: "Quality", color: "#007aff", place: "Playwright end-to-end tests and CI checks." },
    { area: "AI assistant", color: "#af52de", place: "Multi-turn chat, so Milo remembers the conversation." },
  ],
  chips: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Supabase", "Stripe", "Redis", "Python", "FastAPI", "Gemini API", "Docker"],
};

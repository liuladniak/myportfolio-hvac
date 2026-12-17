// Content for the restaurant HVAC case study (/projects/restaurant-hvac).
// Numbers come from the Rev 1 calculation package (December 17, 2026).

export const files = {
  drawings: { href: "/files/Restaurant-HVAC_Drawing-Set_Rev1.pdf", size: "0.5 MB", pages: "8 sheets, 36 × 24 in" },
  calcs: { href: "/files/Restaurant-HVAC_Calc-Package_Rev1.pdf", size: "15 MB", pages: "97 pages" },
  comcheck: { href: "/files/Restaurant-HVAC_COMcheck_IECC-2021.pdf", size: "0.8 MB", pages: "18 pages" },
};

export const restaurant = {
  title: "Full-service restaurant HVAC design",
  description:
    "Case study: complete HVAC design for a 5,400 SF full-service restaurant in Pittsburgh, PA. Loads, rooftop units, kitchen exhaust, ductwork, controls, COMcheck and a Revit 2027 drawing set.",
  kicker: "Case study · RST-2026-01",
  heading: "Full-service restaurant, Pittsburgh PA",
  lead: "Complete HVAC design for a 5,400 SF restaurant with a commercial kitchen, from loads to an issued drawing set.",
  note: "Self-initiated portfolio project. Not for construction.",

  snapshot: [
    { label: "Building", value: "Restaurant, A-2 · 5,400 SF" },
    { label: "Location", value: "Pittsburgh, PA · CZ 5A" },
    { label: "Codes", value: "2021 IMC · IECC · NFPA 96" },
    { label: "Systems", value: "3 RTUs · Type I hood · 2 fans" },
    { label: "Role", value: "Sole designer" },
    { label: "Tools", value: "Revit 2027 · HAP 6.4 · COMcheck" },
    { label: "Issue", value: "Rev 1 · Dec 17, 2026" },
  ],

  stats: [
    { value: "30.1", unit: "tons", label: "cooling load" },
    { value: "3,450", unit: "cfm", label: "hood exhaust" },
    { value: "4,250", unit: "cfm", label: "outdoor air" },
    { value: "Pass", unit: "", label: "COMcheck, IECC 2021" },
  ],

  brief:
    "Floor plan from the NIST / DOE full-service restaurant model. Architecture rebuilt in Revit, envelope designed to IECC 2021, HVAC designed from scratch.",

  challenges: [
    {
      n: "01",
      title: "Kitchen exhaust, no make-up air unit",
      problem: "Gas charbroiler line: an unlisted hood would exhaust 5,500 cfm.",
      solution: "UL 710 listed hood at 3,450 cfm; make-up air by transfer from dining plus 600 cfm on RTU-2. Building stays +360 cfm.",
    },
    {
      n: "02",
      title: "Dining humidity at part load",
      problem: "~50% outdoor air: on mild, humid days the room drifts to 67–72% RH.",
      solution: "Hot-gas reheat at 55% RH. Units sized for dehumidification: 12.5 t holds the room, 10 t would not.",
    },
    {
      n: "03",
      title: "Code checks that moved equipment",
      problem: "Grease fan outlet 2–3 ft from the parapet; IMC 506.3.13 asks for 10 ft.",
      solution: "EF-1 moved to 10 ft on a 24 in curb, slab edge to R-15, loads rerun, issued as Revision 1.",
    },
  ],

  process: ["Model & spaces", "Loads (HAP)", "Kitchen exhaust", "RTU selection", "Duct design", "Drawing set", "Controls & COMcheck", "Revision 1"],

  checks: [
    { title: "Two load tools", text: "HAP vs Revit: 9.3 t gap traced item by item." },
    { title: "Rules of thumb", text: "~180 SF/ton, inside the 150–250 range." },
    { title: "Static by hand", text: "Critical paths checked against the Revit report." },
  ],

  sheets: [
    { id: "M-001", title: "Legend, abbreviations and general notes" },
    { id: "M-101", title: "HVAC floor plan, ductwork" },
    { id: "M-102", title: "HVAC roof plan" },
    { id: "M-301", title: "HVAC sections" },
    { id: "M-401", title: "Enlarged kitchen HVAC plan" },
    { id: "M-501", title: "HVAC details" },
    { id: "M-601", title: "HVAC schedules" },
    { id: "M-701", title: "HVAC controls" },
  ],

  downloads: [
    {
      title: "Drawing set, Revision 1",
      text: "Mechanical sheets M-001 to M-701.",
      ...files.drawings,
    },
    {
      title: "HVAC calculation package",
      text: "Loads, ventilation, exhaust, equipment, ducts, code log; HAP and Revit reports.",
      ...files.calcs,
    },
    {
      title: "COMcheck, IECC 2021",
      text: "Certificate and inspection checklist.",
      ...files.comcheck,
    },
  ],

  next: "Next on the same building: plumbing, then fire protection.",
};

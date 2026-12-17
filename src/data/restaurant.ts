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
  lead:
    "Complete HVAC design for a one-storey, 5,400 SF restaurant with a commercial kitchen: from design weather and load calculation to a revised, issued drawing set.",
  note: "Self-initiated portfolio project. Not for construction.",

  snapshot: [
    { label: "Building", value: "Full-service restaurant, A-2, one storey, ~5,400 SF, 295 occupants" },
    { label: "Location", value: "Pittsburgh, PA · IECC climate zone 5A" },
    { label: "Codes", value: "PA UCC: 2021 IMC, IFGC, IECC, IBC · NFPA 96 · ASHRAE 62.1 method" },
    { label: "Systems", value: "3 gas/electric rooftop units, Type I hood with upblast exhaust, restroom exhaust, electric unit heaters" },
    { label: "Role", value: "Sole designer: loads, selections, model, drawings, calculations" },
    { label: "Tools", value: "Revit 2027, Carrier HAP 6.4, COMcheck-Web, Dynamo / Python" },
    { label: "Issue", value: "Rev 1, December 17, 2026" },
  ],

  stats: [
    { value: "30.1", unit: "tons", label: "calculated cooling (33.5 t installed)" },
    { value: "3,450", unit: "cfm", label: "listed hood exhaust (5,500 if unlisted)" },
    { value: "4,250", unit: "cfm", label: "outdoor air, building +360 cfm with hood on" },
    { value: "+2%", unit: "", label: "envelope better than IECC 2021 (COMcheck pass)" },
  ],

  brief:
    "The floor plan comes from the NIST full-service restaurant reference model, which is based on the DOE commercial prototype. NIST published only plumbing, and the architecture had no heights, ceilings or wall assemblies. I rebuilt the architecture in Revit, designed the envelope to IECC 2021, and designed the complete HVAC system. Internal loads and schedules follow the DOE restaurant prototype.",

  challenges: [
    {
      n: "01",
      title: "Kitchen exhaust without a make-up air unit",
      problem:
        "A 12'-9\" cooking line with a gas charbroiler needs a Type I hood. An unlisted hood sized from the IMC table would exhaust 5,500 cfm, and that air must be replaced.",
      solution:
        "A UL 710 listed wall canopy hood brings the exhaust to 3,450 cfm. Make-up air comes from the dining units' outdoor air (transfer through a doorless opening) plus 600 cfm on the kitchen unit, so no separate make-up air unit is needed. With the hood on, the building stays 360 cfm positive and the kitchen stays negative to the dining room.",
    },
    {
      n: "02",
      title: "Dining humidity at part load",
      problem:
        "The dining units bring in about 50% outdoor air. On a humid, mild day the thermostat is satisfied early, the compressor cycles off, and the room drifts to 67–72% RH.",
      solution:
        "Hot-gas reheat on both dining units, controlled by a humidistat at 55% RH, also in unoccupied hours. The unit size was set by the dehumidification case, not peak cooling: a 12.5-ton unit holds the room, a 10-ton unit would leave it at ~66% RH.",
    },
    {
      n: "03",
      title: "Code checks that moved equipment",
      problem:
        "The first roof layout put the grease exhaust outlet 2–3 ft from the parapet; IMC 506.3.13 asks for 10 ft. The slab edge insulation also fell short of IECC Table C402.1.3.",
      solution:
        "EF-1 was moved to 10 ft from the parapets and raised on a 24 in curb to discharge above the 42 in parapet, with the grease duct rerouted and the fan rechecked at 1.25 in wg. The slab edge went to R-15, loads were rerun, and the changes were issued as Revision 1.",
    },
  ],

  process: [
    { step: "Model & spaces", text: "Architecture rebuilt in Revit 2027; MEP model linked, 10 spaces and plenums defined." },
    { step: "Loads", text: "Carrier HAP 6.4 loads of record (5 runs), cross-checked in Revit and against rules of thumb." },
    { step: "Kitchen exhaust", text: "Cooking equipment basis, listed hood, grease duct, EF-1 and the building air balance." },
    { step: "Equipment", text: "Three Carrier 48FE rooftop units selected for cooling, heating and dehumidification." },
    { step: "Air distribution", text: "Diffusers, duct sizing and critical-path static pressure, checked by hand and in Revit." },
    { step: "Drawings", text: "Eight-sheet set: plans, roof, sections, enlarged kitchen, details, schedules, controls." },
    { step: "Controls & code", text: "Sequence of operations, IMC / IECC code log, COMcheck and the calculation package." },
    { step: "Revision 1", text: "Review findings fixed in the model and issued with clouds and a revision log." },
  ],

  checks: [
    {
      title: "Two load tools, one explained gap",
      text: "Revit gave 19.7 tons against 29.3 in HAP. Each part of the 9.3-ton difference was traced: diner heat gain, outdoor air, glass solar, kitchen latent load, plenum and fan heat. HAP stays the tool of record.",
    },
    {
      title: "Rules of thumb",
      text: "About 180 SF/ton calculated, within the usual 150–250 SF/ton for full-service restaurants, at the dense end because of the high outdoor air.",
    },
    {
      title: "Static pressure by hand",
      text: "Critical paths were added up by hand and compared with the Revit pressure loss report. Design external static: 0.50 in wg for the rooftop units, 1.25 in wg for the hood fan.",
    },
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
      text: "Design criteria, loads, ventilation, dehumidification, kitchen exhaust, equipment, ducts, static pressure, code log. HAP and Revit reports in the appendices.",
      ...files.calcs,
    },
    {
      title: "COMcheck, IECC 2021",
      text: "Compliance certificate and inspection checklist: envelope and mechanical.",
      ...files.comcheck,
    },
  ],

  next:
    "Next on the same building: plumbing (domestic water, sanitary and grease interceptor, gas), then fire protection.",
};

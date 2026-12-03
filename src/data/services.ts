export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  eyebrow: string;
  summary: string;
  intro: string;
  included: string[];
  applications: string[];
  heroImage: string;
  supportingImages: string[];
  faqs: ServiceFaq[];
  keywords: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "industrial-commercial-electrical-installation",
    title: "Industrial & Commercial Electrical Installation",
    navTitle: "Industrial & Commercial Installation",
    eyebrow: "Full-scope installations",
    summary:
      "Complete electrical installations for factories, warehouses, workshops, retail and commercial buildings — designed, installed and commissioned as one accountable scope.",
    intro:
      "From a single production line to a full building fit-out, we install electrical infrastructure that is built for daily industrial demand. Distribution boards, sub-mains, cable routes, containment, lighting and power circuits are planned together so the installation is safe, serviceable and easy to extend later. Every installation is carried out to SANS 10142-1 and handed over with the documentation your insurer and auditor expect.",
    included: [
      "Distribution boards, sub-mains and final circuits",
      "Cable containment, tray, ladder and wireway",
      "Industrial lighting, small power and dedicated machine supplies",
      "Earth leakage, surge protection and earthing systems",
      "Isolation and labelling to current standards",
      "As-built drawings and handover documentation",
    ],
    applications: [
      "Factories and manufacturing plants",
      "Warehouses and logistics facilities",
      "Workshops and engineering premises",
      "Retail, office and mixed-use buildings",
      "Farm and agricultural processing installations",
    ],
    heroImage: "industrial-workshop-installation",
    supportingImages: [
      "distribution-boards-industrial",
      "electrician-distribution-board",
      "lv-switchgear-team",
    ],
    faqs: [
      {
        q: "Do you work on live installations?",
        a: "Work is planned around controlled shutdowns and safe isolation. Where a shutdown is required, we agree the window with you in advance and sequence the work to keep critical circuits running for as long as possible.",
      },
      {
        q: "Can you extend an existing installation?",
        a: "Yes. We assess the existing distribution boards, cable capacity and earthing first, then design the extension so it remains compliant and does not overload the supply.",
      },
      {
        q: "Do you issue a Certificate of Compliance?",
        a: "A Certificate of Compliance is issued for the installation work we carry out, once it has been tested and verified. We can also verify and certify existing installations where the condition of the installation allows it.",
      },
    ],
    keywords: ["electrical contractor Springs", "industrial electrical installation Gauteng"],
    featured: true,
  },
  {
    slug: "switchboard-refurbishment-rewiring",
    title: "Refurbishment & Re-wiring of Switchboards",
    navTitle: "Switchboard Refurbishment",
    eyebrow: "Safe, orderly distribution",
    summary:
      "Old switchboards re-wired, re-labelled and brought back to a serviceable, compliant condition — without replacing what still has good life left in it.",
    intro:
      "Aged switchboards are a common source of nuisance tripping, loose connections and unplanned downtime. We strip out deteriorated wiring, replace failed components, correct phase identification and rebuild the internal layout so the board can be worked on safely. Where a board is beyond economic repair, we recommend replacement and manage the changeover with minimal disruption.",
    included: [
      "Inspection and condition assessment of existing boards",
      "Re-wiring of internal power and control circuits",
      "Replacement of isolators, contactors and protective devices",
      "Phase identification, labelling and schematic updates",
      "Busbar cleaning, torque checks and termination work",
      "Testing and verification before re-energisation",
    ],
    applications: [
      "Main and sub-distribution boards",
      "Motor control and pump control panels",
      "Older industrial boards with deteriorated insulation",
      "Boards affected by water, heat or pest damage",
      "Installations preparing for compliance verification",
    ],
    heroImage: "switchboard-rewiring",
    supportingImages: [
      "distribution-boards-industrial",
      "electrician-distribution-board",
      "lv-switchgear-team",
    ],
    faqs: [
      {
        q: "Can the board stay in service during refurbishment?",
        a: "Often, yes. We phase the work circuit by circuit and plan any full isolation around a shutdown window you approve. Critical supplies can be discussed during the assessment.",
      },
      {
        q: "Is refurbishment cheaper than replacement?",
        a: "Not always — it depends on the condition of the enclosure, busbars and protective devices. We assess both options and recommend the one that gives you the safest, most reliable result over the long term.",
      },
      {
        q: "Will the board be labelled and documented?",
        a: "Yes. Revised labelling and an updated board schedule are part of the work, so the next person to open the board can understand it.",
      },
    ],
    keywords: ["switchboard refurbishment", "distribution board rewiring Gauteng"],
    featured: true,
  },
  {
    slug: "standby-power-plants",
    title: "Standby Power Plants: Installation & Maintenance",
    navTitle: "Standby Power Plants",
    eyebrow: "Power that stays on",
    summary:
      "Generator sets, changeover panels and controllers installed and maintained so that a supply failure does not become a production failure.",
    intro:
      "We install and maintain standby generator systems for commercial and industrial sites, including the changeover or automatic transfer switching that makes the transition safe. The work covers the generator supply, acoustic canopy, ATS panel, control wiring and earthing, followed by load testing and commissioning. We also service existing standby plants that have been sitting idle or are not transferring reliably.",
    included: [
      "Generator set supply and positioning",
      "Automatic transfer switch (ATS) and changeover panels",
      "Generator controller configuration and protection settings",
      "Cable sizing, termination and earthing",
      "Fuel system coordination and ventilation checks",
      "Load testing, commissioning and maintenance schedules",
    ],
    applications: [
      "Factories and production facilities",
      "Commercial buildings and offices",
      "Retail and cold storage",
      "Farms and rural properties",
      "Sites with critical pumps, servers or security systems",
    ],
    heroImage: "standby-generator-canopy",
    supportingImages: [
      "generator-control-panel",
      "generator-compound",
      "silent-generator-commercial",
    ],
    faqs: [
      {
        q: "Do you maintain generators you did not install?",
        a: "Yes. We inspect the existing installation, test the changeover sequence and report on any defects before recommending a maintenance plan.",
      },
      {
        q: "How often should a standby generator be tested?",
        a: "A regular no-load or on-load exercise routine is important, with a fuller service at the interval recommended by the set manufacturer. The exact schedule depends on the equipment and how critical the load is.",
      },
      {
        q: "Can you make the changeover automatic?",
        a: "Yes. Where the installation supports it, we install or upgrade the ATS panel and controller so the generator starts and transfers automatically when the supply fails.",
      },
    ],
    keywords: ["standby generator installation Gauteng", "generator maintenance Springs"],
    featured: true,
  },
  {
    slug: "backup-systems",
    title: "Backup Systems: UPS, Inverter & Battery",
    navTitle: "Backup Systems",
    eyebrow: "Ride through the interruption",
    summary:
      "UPS, inverter and battery backup systems sized for the load that actually matters — installed cleanly, tested under load and documented.",
    intro:
      "Not every interruption needs a generator. For servers, security, communications, lighting and controls, a well-sized inverter or UPS system carries the load through the gap and shuts down cleanly if the outage continues. We assess the essential load, specify the battery capacity and install the system with proper isolation, protection and ventilation. Existing battery banks are inspected and, where necessary, rebuilt.",
    included: [
      "Essential-load assessment and system sizing",
      "UPS, inverter and battery installation",
      "Battery racks, fusing and DC protection",
      "Dedicated essential-load circuits and changeover",
      "Monitoring, labelling and commissioning",
      "Battery condition checks and replacement planning",
    ],
    applications: [
      "Server and communications rooms",
      "Security, access control and CCTV systems",
      "Offices, tills and point-of-sale equipment",
      "Pumps, controls and instrumentation",
      "Homes and outbuildings on commercial properties",
    ],
    heroImage: "battery-rack",
    supportingImages: [
      "hybrid-inverter-battery",
      "solar-inverter-wall",
      "inverter-display",
    ],
    faqs: [
      {
        q: "How long will the batteries last during an outage?",
        a: "That depends on the essential load and the battery capacity selected. We size the system around a run-time target agreed with you, and explain the trade-off between run-time, battery size and cost.",
      },
      {
        q: "Can you add backup to only part of the building?",
        a: "Yes. We separate the essential circuits into a dedicated backup board so the inverter or UPS carries only what you choose, rather than the whole installation.",
      },
      {
        q: "Do you service existing battery banks?",
        a: "Yes. We inspect connections, protection, ventilation and battery condition, and recommend replacement only where the tests show it is needed.",
      },
    ],
    keywords: ["backup power systems", "UPS installation Gauteng"],
    featured: true,
  },
  {
    slug: "verification-certification",
    title: "Verification & Certification",
    navTitle: "Verification & Certification",
    eyebrow: "Documented compliance",
    summary:
      "Electrical installations verified against SANS 10142-1, with the testing and documentation needed for insurance, sale, lease and legal compliance.",
    intro:
      "A Certificate of Compliance is more than a piece of paper. It records that the installation has been inspected and tested against the wiring code, and it matters when you insure a building, sell a property, lease a premises or need to prove that work was done properly. We carry out the inspection, testing and verification, record the results, and issue certification for installations that meet the standard. Where defects are found, you receive a clear report of what must be corrected.",
    included: [
      "Visual inspection of the installation",
      "Insulation resistance, continuity and earth tests",
      "Earth leakage and protective device testing",
      "Verification against SANS 10142-1",
      "Defect reporting with clear corrective actions",
      "Certification and test records for compliant work",
    ],
    applications: [
      "Property sales and leases",
      "Insurance requirements",
      "New and altered installations",
      "Handover of project work",
      "Periodic compliance checks",
    ],
    heroImage: "generator-control-panel",
    supportingImages: [
      "inverter-clamp-meter",
      "generator-control-panel-detail",
      "electrician-distribution-board",
    ],
    faqs: [
      {
        q: "What is a Certificate of Compliance?",
        a: "It is a certificate issued by a registered electrical contractor confirming that the installation, or the work covered by the certificate, has been inspected and tested and complies with the requirements of SANS 10142-1 at the time of testing.",
      },
      {
        q: "What happens if the installation fails?",
        a: "You receive a report identifying the defects. The certificate is issued once the defects have been corrected and the installation re-tested.",
      },
      {
        q: "Can you certify work done by someone else?",
        a: "Only where we can inspect and test the installation and satisfy ourselves that it complies. We do not issue certificates for work we cannot verify.",
      },
    ],
    keywords: ["certificate of compliance industrial", "electrical verification Gauteng"],
    featured: true,
  },
  {
    slug: "load-testing",
    title: "Load Testing",
    navTitle: "Load Testing",
    eyebrow: "Prove it under load",
    summary:
      "Generators, UPS systems, changeover panels and distribution infrastructure tested under controlled load before they are trusted with yours.",
    intro:
      "Equipment that has never been loaded is equipment you cannot rely on. We carry out controlled load tests on generators, backup systems and distribution infrastructure, measuring voltage, current, frequency and temperature behaviour under real demand. The results show whether the system performs as specified and give you a documented baseline for future maintenance.",
    included: [
      "Generator load testing with resistive load banks",
      "UPS and inverter run-time testing",
      "ATS and changeover sequence testing",
      "Voltage, current, frequency and temperature measurement",
      "Thermal checks on terminations and connections",
      "Test reports with measured results",
    ],
    applications: [
      "New generator commissioning",
      "Annual standby plant checks",
      "Backup system acceptance testing",
      "Investigating nuisance tripping",
      "Verifying capacity before adding load",
    ],
    heroImage: "inverter-clamp-meter",
    supportingImages: [
      "generator-control-panel",
      "inverter-display",
      "switchboard-rewiring",
    ],
    faqs: [
      {
        q: "Why test a generator under load?",
        a: "A generator can start and run with no load while still failing when demand is applied. Load testing confirms it can carry the actual load, that cooling and voltage regulation are stable, and that the changeover works under real conditions.",
      },
      {
        q: "How long does a load test take?",
        a: "It depends on the size and type of system and the test profile agreed. A commissioning test and a full load-bank test are different exercises; we confirm the scope and duration beforehand.",
      },
      {
        q: "Do I get a report?",
        a: "Yes. Measured results and observations are recorded and issued as a report you can keep with the installation documentation.",
      },
    ],
    keywords: ["load testing electrical", "generator load test Gauteng"],
    featured: false,
  },
  {
    slug: "lv-cable-jointing-termination",
    title: "LV Cable Jointing & Termination",
    navTitle: "LV Cable Jointing",
    eyebrow: "Connections that hold",
    summary:
      "Low-voltage cable joints and terminations made to specification, with correct materials, tools and testing — from small sub-mains to heavy feeder cables.",
    intro:
      "Most cable failures start at the joint or termination. We make LV joints and terminations using the correct kits, compression tools and cable preparation for the cable type and environment, then test the result. Work is carried out on new installations, repairs and upgrades, including switchgear connections and cable replacements.",
    included: [
      "Cable preparation and stripping",
      "Compression and mechanical lug terminations",
      "Resin, heat-shrink and cold-shrink joints",
      "Cable identification and phase marking",
      "Continuity, insulation and resistance testing",
      "Support, glanding and mechanical protection",
    ],
    applications: [
      "Sub-main and feeder cable connections",
      "Switchgear and transformer terminations",
      "Cable repairs and replacements",
      "New underground and overhead supplies",
      "Temporary and permanent site connections",
    ],
    heroImage: "lv-switchgear-team",
    supportingImages: [
      "switchboard-rewiring",
      "cable-trench-workers",
      "distribution-boards-industrial",
    ],
    faqs: [
      {
        q: "Can a damaged cable be repaired rather than replaced?",
        a: "Often, yes — if the damage is local and the cable is otherwise sound. We assess the cable, select the appropriate joint method for the environment, and test the repair.",
      },
      {
        q: "Do you work on heavy feeder cables?",
        a: "Yes. We handle LV feeder and sub-main cable work, including the cable handling, termination and testing that larger cables require.",
      },
      {
        q: "Are joints tested?",
        a: "Yes. Insulation and continuity tests are carried out before the circuit is returned to service.",
      },
    ],
    keywords: ["LV cable jointing and termination", "cable termination Gauteng"],
    featured: false,
  },
  {
    slug: "overhead-line-construction",
    title: "Overhead Line Construction",
    navTitle: "Overhead Lines",
    eyebrow: "Line work",
    summary:
      "Overhead line construction and maintenance carried out by an experienced line team, from pole setting to conductor stringing and connections.",
    intro:
      "Overhead lines are a specialist discipline. Our teams construct and maintain LV and MV overhead lines for farms, commercial premises, mining support and utility work, working from ladders, poles and elevated platforms. The work covers pole erection, cross-arms, insulators, conductor stringing, tensioning and connections, with safety planning appropriate to live and de-energised line work.",
    included: [
      "Pole setting and cross-arm installation",
      "Insulator and hardware assembly",
      "Conductor stringing, tensioning and sagging",
      "Line connections and service drops",
      "Earthing and bonding",
      "Inspection and maintenance of existing lines",
    ],
    applications: [
      "Farm and rural supplies",
      "Mining and industrial support lines",
      "Temporary site infrastructure",
      "Line extensions and upgrades",
      "Repair after storm or vehicle damage",
    ],
    heroImage: "overhead-line-linemen",
    supportingImages: [
      "overhead-line-ladder",
      "overhead-line-pole",
    ],
    faqs: [
      {
        q: "Do you work on energised lines?",
        a: "Line work is planned around the applicable safety rules and the status of the line. Where isolation is required, it is arranged and confirmed before work starts.",
      },
      {
        q: "Can you extend an existing overhead line?",
        a: "Yes. We inspect the existing line and poles, confirm the capacity and then design the extension to match.",
      },
      {
        q: "Do you handle storm damage repairs?",
        a: "Yes. We assess the damage, make the line safe, and carry out the repairs needed to restore supply.",
      },
    ],
    keywords: ["overhead line construction", "overhead power line contractor Gauteng"],
    featured: true,
  },
  {
    slug: "solar-installation",
    title: "Solar Installation",
    navTitle: "Solar Installation",
    eyebrow: "Generated on site",
    summary:
      "Grid-tied and hybrid solar systems designed around your daytime load, installed with proper protection, monitoring and documentation.",
    intro:
      "Solar only pays off when the system is designed around the way the building actually uses power. We assess the load profile, specify the array, inverter and battery combination, and install the system with the isolation, surge protection and labelling required for a safe grid connection. Monitoring is configured so you can see what the system is producing and what it is saving.",
    included: [
      "Load assessment and system design",
      "Roof or ground-mounted array installation",
      "Hybrid and grid-tied inverter installation",
      "Battery storage and essential-load circuits",
      "DC and AC protection, earthing and labelling",
      "Monitoring setup and commissioning",
    ],
    applications: [
      "Commercial and industrial premises",
      "Farms and agricultural operations",
      "Offices and retail buildings",
      "Sites with high daytime demand",
      "Hybrid systems with generator backup",
    ],
    heroImage: "solar-inverter-wall",
    supportingImages: [
      "hybrid-inverter-battery",
      "battery-rack",
      "inverter-display",
    ],
    faqs: [
      {
        q: "Will solar keep working during load shedding?",
        a: "Only if the system includes battery storage and is configured for backup operation. A grid-tied system without batteries shuts down when the grid is unavailable, for safety reasons.",
      },
      {
        q: "Can solar be added to an existing generator installation?",
        a: "Yes. Hybrid systems can coordinate solar, battery and generator sources. The control strategy needs to be designed carefully so the sources do not fight each other.",
      },
      {
        q: "Do you handle the compliance paperwork?",
        a: "The installation is carried out to the applicable standard and documented, including the certification for the electrical work we perform.",
      },
    ],
    keywords: ["solar installation Gauteng", "commercial solar Springs"],
    featured: true,
  },
  {
    slug: "underground-cabling-kiosks",
    title: "Underground Cabling, Trenching & Kiosks",
    navTitle: "Underground Cabling",
    eyebrow: "Below the surface",
    summary:
      "Underground cable routes trenched, laid, protected and terminated — including pillar-boxes and kiosks installed to survive their environment.",
    intro:
      "Underground work is only as good as its preparation. We plan cable routes, excavate and prepare trenches, lay and bed cables with the correct warning tape and protection, and install kiosks or pillar-boxes on properly prepared bases. The result is a supply route that is protected from damage and can be located and maintained later.",
    included: [
      "Route planning and trench excavation",
      "Cable laying, bedding and sand surround",
      "Warning tape, tiles and mechanical protection",
      "Pillar-box and kiosk installation",
      "Jointing, termination and connection",
      "Reinstatement and as-built records",
    ],
    applications: [
      "New underground supplies",
      "Cable replacements and diversions",
      "Pillar-box and kiosk installations",
      "Site distribution networks",
      "Cable routes for generators and solar",
    ],
    heroImage: "cable-trench",
    supportingImages: [
      "kiosk-installation",
      "cable-trench-workers",
    ],
    faqs: [
      {
        q: "Do you handle the excavation?",
        a: "Yes. Trenching and preparation are part of the scope, including the bedding and protection around the cable. Where other services are present, we plan the route around them.",
      },
      {
        q: "How deep should a cable trench be?",
        a: "The required depth depends on the cable, the ground conditions and whether the route is trafficked. We work to the depth required by the wiring code and the site conditions.",
      },
      {
        q: "Can you install a kiosk where one already exists?",
        a: "Yes. We can replace or relocate existing kiosks and pillar-boxes, including the cable work and reconnection.",
      },
    ],
    keywords: ["underground cabling contractor", "kiosk installation Gauteng"],
    featured: true,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

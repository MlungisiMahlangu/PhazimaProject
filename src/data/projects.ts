import manifest from "@/data/image-manifest.json";

export const projectCategories = [
  "All",
  "Standby Power",
  "Backup & Solar",
  "Switchboards & Installations",
  "Overhead Lines",
  "Cabling & Civils",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

type ManifestEntry = { src: string; width: number; height: number; blurDataURL: string };

export type Project = {
  id: string;
  image: ManifestEntry;
  alt: string;
  caption: string;
  category: Exclude<ProjectCategory, "All">;
  orientation: "portrait" | "landscape";
  featured?: boolean;
};

const images = manifest as Record<string, ManifestEntry>;

function project(
  id: string,
  category: Exclude<ProjectCategory, "All">,
  alt: string,
  caption: string,
  featured = false,
): Project {
  const image = images[id];
  if (!image) throw new Error(`Missing image manifest entry: ${id}`);
  return {
    id,
    image,
    alt,
    caption,
    category,
    orientation: image.height >= image.width ? "portrait" : "landscape",
    featured,
  };
}

export const projects: Project[] = [
  project(
    "standby-generator-canopy",
    "Standby Power",
    "Brown acoustic standby generator canopy with red supply cables and an orange isolator at a commercial site",
    "Standby generator with changeover supply",
    true,
  ),
  project(
    "standby-generator-open",
    "Standby Power",
    "Standby generator canopy with its door open showing internal wiring and control connections",
    "Generator internal wiring and controls",
  ),
  project(
    "generator-control-panel",
    "Standby Power",
    "Generator controller panel with contactor, metering and phase-coloured control wiring",
    "Generator controller and changeover panel",
  ),
  project(
    "generator-control-panel-detail",
    "Standby Power",
    "Close-up of a generator control panel showing terminal connections and phase-coloured cabling",
    "Control panel terminations",
  ),
  project(
    "generator-compound",
    "Standby Power",
    "Fenced standby generator compound with a canopy unit installed behind a security fence",
    "Fenced generator compound",
  ),
  project(
    "silent-generator-commercial",
    "Standby Power",
    "Large silent diesel standby generator installed on a paved area at a commercial building",
    "Silent standby generator at a commercial building",
  ),
  project(
    "silent-generator-forklift",
    "Standby Power",
    "Silent standby generator being positioned with a forklift at a commercial site",
    "Generator being positioned on site",
  ),
  project(
    "overhead-line-linemen",
    "Overhead Lines",
    "Linesman working on an overhead line from a red extension ladder against a clear blue sky",
    "Overhead line work from a ladder",
    true,
  ),
  project(
    "overhead-line-ladder",
    "Overhead Lines",
    "Lineman on a wooden pole working on overhead conductors with a red ladder secured below",
    "Pole-top overhead line work",
  ),
  project(
    "overhead-line-pole",
    "Overhead Lines",
    "Overhead line pole with conductors and a linesman working at height on a rural site",
    "Rural overhead line construction",
  ),
  project(
    "solar-inverter-wall",
    "Backup & Solar",
    "Wall of white hybrid solar inverters installed above trunking at a commercial premises",
    "Hybrid solar inverter bank",
    true,
  ),
  project(
    "hybrid-inverter-battery",
    "Backup & Solar",
    "Hybrid inverter mounted on a wall with a battery unit installed below it",
    "Hybrid inverter with battery backup",
  ),
  project(
    "battery-rack",
    "Backup & Solar",
    "Rack of lithium battery modules installed for a backup power system",
    "Lithium battery backup rack",
    true,
  ),
  project(
    "inverter-display",
    "Backup & Solar",
    "Inverter display screen showing a 233 volt output reading",
    "Inverter output verification",
  ),
  project(
    "inverter-clamp-meter",
    "Backup & Solar",
    "Clamp meter measuring current on an inverter supply during testing",
    "Load measurement during testing",
  ),
  project(
    "technician-battery-rack",
    "Backup & Solar",
    "Technician working inside a battery and inverter enclosure on site",
    "Technician working on a battery enclosure",
  ),
  project(
    "distribution-boards-industrial",
    "Switchboards & Installations",
    "Two orange distribution boards installed on a wall in an industrial building",
    "Distribution boards in an industrial building",
  ),
  project(
    "electrician-distribution-board",
    "Switchboards & Installations",
    "Electrician on a ladder working at an orange distribution board with a battery bank nearby",
    "Electrician at a distribution board",
  ),
  project(
    "industrial-workshop-installation",
    "Switchboards & Installations",
    "Large workshop interior being wired with new electrical distribution and lighting",
    "Workshop installation in progress",
    true,
  ),
  project(
    "switchboard-rewiring",
    "Switchboards & Installations",
    "Open orange distribution board with neatly re-wired, labelled circuits",
    "Distribution board re-wiring",
    true,
  ),
  project(
    "lv-switchgear-team",
    "Switchboards & Installations",
    "Electrical team in PPE working on a large low-voltage switchgear panel",
    "LV switchgear work",
  ),
  project(
    "cable-trench",
    "Cabling & Civils",
    "Open cable trench prepared for underground cabling on a site",
    "Trench prepared for underground cabling",
  ),
  project(
    "cable-trench-workers",
    "Cabling & Civils",
    "Workers in PPE installing cable in an open trench",
    "Cable installation in trench",
  ),
  project(
    "kiosk-installation",
    "Cabling & Civils",
    "Orange pillar-box kiosk installed over a cable trench",
    "Pillar-box kiosk installation",
    true,
  ),
];

export const featuredProjects = projects.filter((item) => item.featured);

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function getProjectsByCategory(category: ProjectCategory) {
  return category === "All"
    ? projects
    : projects.filter((item) => item.category === category);
}

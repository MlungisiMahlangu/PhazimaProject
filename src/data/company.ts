import type { LucideIcon } from "lucide-react";
import {
  Factory,
  Building2,
  Mountain,
  Wrench,
  Tractor,
  Landmark,
  GraduationCap,
} from "lucide-react";

export type Sector = { title: string; description: string; icon: LucideIcon };

export const sectors: Sector[] = [
  {
    title: "Industrial & manufacturing",
    description:
      "Production lines, machine supplies, motor control and heavy-duty distribution.",
    icon: Factory,
  },
  {
    title: "Commercial & retail",
    description:
      "Offices, shops, showrooms and mixed-use buildings with critical circuits to protect.",
    icon: Building2,
  },
  {
    title: "Mining & heavy industry support",
    description:
      "Support infrastructure, standby power and cable work for demanding environments.",
    icon: Mountain,
  },
  {
    title: "Property & facilities",
    description:
      "Maintenance, upgrades and compliance work for managing agents and landlords.",
    icon: Wrench,
  },
  {
    title: "Agriculture & farms",
    description:
      "Pump supplies, overhead lines, solar and backup systems for rural operations.",
    icon: Tractor,
  },
  {
    title: "Municipal & utility contractors",
    description:
      "Overhead line, cabling and jointing work as a specialist subcontractor.",
    icon: Landmark,
  },
  {
    title: "Schools & institutions",
    description:
      "Distribution, lighting and maintenance work planned around term time.",
    icon: GraduationCap,
  },
];

export const processSteps = [
  {
    title: "Consult",
    description:
      "We discuss the requirement, the site and the constraints. You deal directly with the person accountable for the work.",
    phase: "red" as const,
  },
  {
    title: "Assess & design",
    description:
      "We inspect the existing installation, confirm capacities and design a scope that is safe, practical and clearly costed.",
    phase: "yellow" as const,
  },
  {
    title: "Install",
    description:
      "Experienced teams carry out the work to SANS 10142-1, with planned shutdowns coordinated around your operation.",
    phase: "blue" as const,
  },
  {
    title: "Test & certify",
    description:
      "Every installation is tested, verified and documented before handover — not left for someone else to prove.",
    phase: "red" as const,
  },
  {
    title: "Support",
    description:
      "Maintenance, load testing and standby plant servicing keep the installation reliable after commissioning.",
    phase: "yellow" as const,
  },
];

export const whyPhazima = [
  {
    title: "Safety and compliance first",
    description:
      "Work is planned around the OHS Act and carried out to SANS 10142-1. Safety is designed into the installation, not added afterwards.",
  },
  {
    title: "Verified and documented",
    description:
      "Installations are tested and certified, with test records and board schedules handed over so the work can be maintained and audited.",
  },
  {
    title: "Standby and backup specialists",
    description:
      "Generators, ATS panels, UPS and battery systems are core work for us — including the changeover and control logic that makes them useful.",
  },
  {
    title: "Full scope, one accountable team",
    description:
      "Design, installation, jointing, testing and commissioning are handled by the same team, so responsibility never falls between contractors.",
  },
  {
    title: "Maintenance after handover",
    description:
      "We service standby plants and backup systems after commissioning, because equipment that is never tested is equipment you cannot trust.",
  },
  {
    title: "Direct access to the owner",
    description:
      "You speak to the person responsible for the project, not a call centre. Decisions are made quickly and clearly.",
  },
];

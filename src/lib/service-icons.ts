import type { LucideIcon } from "lucide-react";
import {
  Factory,
  CircuitBoard,
  Power,
  BatteryCharging,
  BadgeCheck,
  Gauge,
  Cable,
  UtilityPole,
  Sun,
  Route,
} from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  "industrial-commercial-electrical-installation": Factory,
  "switchboard-refurbishment-rewiring": CircuitBoard,
  "standby-power-plants": Power,
  "backup-systems": BatteryCharging,
  "verification-certification": BadgeCheck,
  "load-testing": Gauge,
  "lv-cable-jointing-termination": Cable,
  "overhead-line-construction": UtilityPole,
  "solar-installation": Sun,
  "underground-cabling-kiosks": Route,
};

export const serviceCardImages: Record<string, string> = {
  "industrial-commercial-electrical-installation": "industrial-workshop-installation",
  "switchboard-refurbishment-rewiring": "switchboard-rewiring",
  "standby-power-plants": "standby-generator-canopy",
  "backup-systems": "battery-rack",
  "verification-certification": "generator-control-panel",
  "load-testing": "inverter-clamp-meter",
  "lv-cable-jointing-termination": "lv-switchgear-team",
  "overhead-line-construction": "overhead-line-linemen",
  "solar-installation": "solar-inverter-wall",
  "underground-cabling-kiosks": "kiosk-installation",
};

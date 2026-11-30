import type { Block } from "@/schema/article";

type Device = { id: string; title: string; facts: string[]; source: string; image?: { src: string; alt: string } };

export const biopsyDevices: Device[] = [
  { id: "bard-mission", title: "BD (Bard) Mission", facts: [
    "Gauge: 14 / 16 / 18 / 20G.",
    "Length: commonly 10-25 cm; gauge-dependent.",
    "Mechanism: semi-automatic; side trough.",
    "Setting: 10 / 20 mm.",
    "Coaxial: optional matched TruGuide.",
    "Key point: manually position the trough, then fire the cutter."
], source: "https://www.bd.com/en-us/products-and-solutions/products/product-families/mission-disposable-core-biopsy-instrument" },
  { id: "biopince-ultra", title: "Argon BioPince Ultra", facts: [
    "Gauge / length: 16G - 10 / 15 cm; 18G - 10 / 15 / 20 cm.",
    "Mechanism: full-core; no trough.",
    "Throw → core: 13 → 9 mm; 23 → 19 mm; 33 → 29 mm.",
    "Coaxial: optional; 18G device uses matched 17G introducer.",
    "Key point: clear the full forward throw; usable with US or CT."
], source: "https://www.argonmedical.com/wp-content/uploads/2023/06/BioPince-Ultra-IFU-Jan-2023.pdf" },
  { id: "supercore-advantage", title: "Argon SuperCore Advantage", facts: [
    "Gauge: 14 / 16 / 18 / 20G.",
    "Length: 6 / 10 / 16 / 20 cm; selected 18G models 25 cm.",
    "Mechanism: semi-automatic; side trough.",
    "Trough: 10 / 20 mm.",
    "Coaxial: optional; no matched Argon option for 6 cm model.",
    "Key point: stylet travel reaches 27 mm at the 20 mm setting."
], source: "https://www.argonmedical.com/wp-content/uploads/2024/03/SuperCore-Advantage-IFU-2024.pdf" },
  { id: "temno-evolution", title: "TEMNO Evolution", facts: [
    "Gauge: 14 / 16 / 18 / 20G.",
    "Length: commonly 11 / 15 / 20 cm; gauge-dependent.",
    "Mechanism: semi-automatic; side trough.",
    "Trough: 10 / 20 mm.",
    "Coaxial: device-only or matched bundle.",
    "Key point: position trough manually; check full tip travel."
], source: "https://www.merit.com/product/temno-evolution-biopsy-device/" },
  { id: "bone-drill", title: "Bone drill", facts: [
    "Example: Arrow OnControl bone-lesion system.",
    "Gauge: common tray - 11G access / 13G biopsy.",
    "Mechanism: powered cortical access and sampling.",
    "Key point: plan depth and far-cortex clearance; tray sizes differ."
], source: "https://www.teleflex.com/usa/en/product-areas/interventional/interventional-oncology/arrow-oncontrol-powered-bone-access-system/BLB_IFU.pdf" },
  { id: "bard-max-core", title: "BD (Bard) Max-Core", facts: [
    "Gauge: 14 / 16 / 18 / 20G.",
    "Length: commonly 10 / 16 cm; selected 20 / 25 cm models.",
    "Mechanism: automatic; side trough.",
    "Penetration: 22 mm.",
    "Coaxial: optional matched TruGuide.",
    "Key point: stylet advances before cutter; clear the full firing path."
], source: "https://www.bd.com/en-us/products-and-solutions/products/product-families/max-core-disposable-core-biopsy-instrument" },
  { id: "temno-act", title: "TEMNO ACT", facts: [
    "Gauge: 14-22G; model-dependent.",
    "Length: commonly 11 / 15 / 20 cm.",
    "Mechanism: semi-automatic; side trough.",
    "Trough: adjustable 9-19 mm.",
    "Coaxial: matched Universal introducer for adjustable bolt.",
    "Key point: trough length is not total tip travel."
], source: "https://cloud.merit.com/catalog/Brochures/404927001.pdf" },
  { id: "tru-core-ii", title: "Argon Tru-Core II", facts: [
    "Gauge: 14 / 16 / 18 / 20G.",
    "Length: 10-25 cm; model-dependent.",
    "Mechanism: automatic; side trough.",
    "Throw / trough: 22 / 19 mm.",
    "Coaxial: optional matched introducer.",
    "Key point: soft tissue, not bone."
], source: "https://www.argonmedical.com/wp-content/uploads/2022/09/Tru-Core-II-and-Tru-Core-II-URO-IFU.pdf" },
  { id: "original-temno", title: "Original TEMNO", facts: [
    "Gauge: 14 / 16 / 18 / 20G; selected 22G models.",
    "Length: model-dependent.",
    "Mechanism: side trough.",
    "Trough: 20 mm.",
    "Coaxial: device-only or matched bundle.",
    "Key point: not interchangeable with Evolution/ACT settings."
], source: "https://www.merit.com/wp-content/uploads/2018/02/403982001_001.Temno_TriFold_WEB.pdf" },
];

export const coreGaugeTable: Block = {
  type: "table", caption: "Core biopsy gauges", header: ["Gauge", "Practical use"], rows: [
    ["14G", "Larger cores when target and access path permit."],
    ["16G", "Intermediate-to-large cores; selected soft-tissue/organ targets."],
    ["18G", "Common general-purpose core size."],
    ["20G", "Smaller cores for selected targets; tissue adequacy may limit use."],
    ["21-22G", "Usually FNA/aspiration; some core devices have 22G models."],
  ],
};

export function biopsyDeviceBlocks(id: string): Block[] {
  const device = biopsyDevices.find(item => item.id === id);
  if (!device) return [];
  return [
    ...(device.image ? [{ type: "image" as const, ...device.image }] : []),
    { type: "table", header: ["Spec", "Details"], rows: device.facts.map(fact => {
      const colon = fact.indexOf(":");
      return [fact.slice(0, colon), fact.slice(colon + 1).trim()];
    }) },
    { type: "list", items: [[{ link: { text: "Manufacturer specifications / instructions", href: device.source } }]] },
  ];
}

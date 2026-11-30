import type { Block } from "@/schema/article";

export const sheathBlocks: Block[] = [
  { type: "paragraph", text: "Sheath French size usually describes inner diameter, not circumference. 3 Fr = 1 mm. Outer diameter is larger and determines the puncture size." },
  { type: "table", header: ["Sheath", "Nominal inner diameter", "Common lengths"], rows: [
    ["4 Fr", "1.33 mm", "10 / 25 cm"],
    ["5 Fr", "1.67 mm", "10 / 25 cm"],
    ["6 Fr", "2.00 mm", "10 / 25 cm"],
    ["7 Fr", "2.33 mm", "10 / 25 cm"],
    ["8 Fr", "2.67 mm", "10 / 25 cm"],
    ["9 Fr", "3.00 mm", "10 / 25 cm"],
  ] },
  { type: "heading", text: "What matters" },
  { type: "list", items: [
    "Size: choose for the largest device crossing the sheath, not just the guidewire.",
    "Length: short for access; long for support/reach. Keep enough catheter length beyond the tip.",
    "Dilator: advances over the wire with the sheath for insertion; remove it before device passage. Do not advance an unsupported sheath through tissue.",
    "Valve / sidearm: limits blood loss and permits flushing. Aspirate and flush after placement; exclude air before injection.",
  ] },
  { type: "table", header: ["Type", "Use"], rows: [
    ["Short vascular introducer", "Routine arterial/venous access; common 4-9 Fr sizes."],
    ["Long / guiding sheath", "More support, selective access, or crossing to the opposite limb."],
    ["Thin-wall / radial", "Smaller outer profile for a given device lumen; check labeled inner and outer sizes."],
    ["Peel-away", "Splits around the placed catheter; used for ports, tunneled lines, and selected tubes."],
  ] },
  { type: "list", items: [[{ link: { text: "Terumo Pinnacle sizes and lengths", href: "https://www.terumois.com/products/product-type/access/pinnacle.html" } }]] },
];

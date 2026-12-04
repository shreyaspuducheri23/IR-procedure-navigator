import type { Block } from "@/schema/article";

export const drainFolders = [
  { id: "mpd", title: "Standard MPD" },
  { id: "small-pigtail", title: "Small-pigtail MPD" },
  { id: "biliary", title: "Biliary drain" },
];

export const drainOverview: Block[] = [
  { type: "paragraph", text: "French size = shaft diameter. Pigtail size = loop diameter. A smaller loop does not necessarily mean a thinner tube." },
  { type: "table", header: ["Drain", "Main distinction", "Use"], rows: [
    ["Standard MPD", "Distal pigtail and drainage holes", "Abscess, nephrostomy, cholecystostomy"],
    ["Small-pigtail MPD", "Tighter loop", "Small renal pelvis or collection"],
    ["Biliary drain", "Longer side-hole distribution", "Drain ducts and bridge obstruction into bowel"],
  ] },
];

export function drainBlocks(id: string): Block[] {
  const specs: Record<string, { rows: string[][]; point: string; source: string }> = {
    mpd: {
      rows: [["Common sizes", "8.5 / 10.2 / 12 / 14 Fr"], ["Common length", "25 cm"], ["Loop", "Locking pigtail"], ["Use", "Abscess, nephrostomy, gallbladder"]],
      point: "Keep the entire drainage-hole segment inside the target, not just the tip.",
      source: "https://www.cookmedical.com/products/ir_clmnt_webds/",
    },
    "small-pigtail": {
      rows: [["Example", "Dawson-Mueller; ReSolve Mini"], ["Common sizes", "8.5 / 10.2 / 12 Fr Dawson-Mueller"], ["Lengths", "15 / 25 / 35 cm Dawson-Mueller"], ["Loop", "Tighter than a standard MPD"], ["Use", "Small/nondilated renal pelvis, small collection, gallbladder"]],
      point: "Dawson-Mueller pocket example: about 3 x 1 cm, if the loop and all side holes fit. Confirm on imaging; not a minimum size cutoff.",
      source: "https://www.cookmedical.com/products/ir_ultchc_webds/",
    },
    biliary: {
      rows: [["Common sizes", "8.5 / 10.2 / 12 Fr"], ["Length", "40 cm common configuration"], ["Side holes", "Distributed along a longer distal segment"], ["Use", "Internal-external biliary drainage across obstruction"]],
      point: "Proximal holes stay in bile ducts above the obstruction; distal holes/loop sit in bowel. No side holes in the liver tract or peritoneum.",
      source: "https://www.cookmedical.com/products/ir_ultclb_webds/",
    },
  };
  const d = specs[id];
  return d ? [
    { type: "table", header: ["Spec", "Details"], rows: d.rows },
    { type: "paragraph", text: d.point },
    { type: "list", items: [[{ link: { text: "Specifications", href: d.source } }]] },
  ] : [];
}

import { Link, useParams } from "react-router-dom";
import { NotFound } from "@/components/NotFound";
import styles from "@/components/faq/GeneralFAQ.module.css";
import { Blocks } from "@/components/article/BlockRenderer";
import { biopsyDevices, biopsyDeviceBlocks, coreGaugeTable } from "./BiopsyDevices";
import { CatheterLibrary, catheterGroups } from "./Catheters";
import { WireLibrary } from "./Wires";
import { sheathBlocks } from "./Sheaths";
import { drainFolders, drainOverview, drainBlocks } from "./Drains";

export const toolFolders = [
  { id: "sheaths", title: "Sheaths" },
  { id: "wires", title: "Wires" },
  { id: "catheters", title: "Catheters" },
  { id: "biopsy-devices", title: "Biopsy devices" },
  { id: "needles", title: "Needles" },
  { id: "systems", title: "Systems" },
  { id: "embolics", title: "Embolics" },
  { id: "closure-devices", title: "Closure devices" },
  { id: "tube", title: "Drains and Tubes" },
  { id: "miscellaneous", title: "Miscellaneous" },
];

export const wireFolders = [
  { id: "working-wires", title: "Working wires" },
  { id: "microwires", title: "Microwires" },
];

export const embolicFolders = [
  { id: "liquid-embolics", title: "Liquid embolics" },
  { id: "coils", title: "Coils" },
  { id: "glue", title: "Glue" },
  { id: "gel-foam", title: "Gel foam" },
  { id: "plugs", title: "Plugs" },
];

export const nestedToolFolders: Record<string, typeof wireFolders> = {
  wires: wireFolders,
  embolics: embolicFolders,
  "biopsy-devices": biopsyDevices.map(({ id, title }) => ({ id, title })),
  catheters: catheterGroups,
  tube: drainFolders,
};

export function ToolsAndSystems() {
  const { category, subcategory } = useParams();
  if (category === "catheters") return <CatheterLibrary />;
  if (category === "wires") return <WireLibrary />;
  const folder = toolFolders.find(item => item.id === category);
  const nested = category ? nestedToolFolders[category] ?? [] : [];
  const child = nested.find(item => item.id === subcategory);
  if ((category && !folder) || (subcategory && !child)) return <NotFound />;
  const children = !category ? toolFolders : !subcategory ? nested : [];
  return <section className={styles.page}>
    {category && <nav aria-label="Breadcrumb">
      <Link to="/tools">Tools and Systems</Link>
      {subcategory && <> / <Link to={`/tools/${category}`}>{folder?.title}</Link></>}
    </nav>}
    <h1 className={category ? styles.guideTitle : undefined}>{child?.title ?? folder?.title ?? "Tools and Systems"}</h1>
    {category === "sheaths" && !subcategory && <Blocks articleId="arteriogram" blocks={sheathBlocks} />}
    {category === "tube" && <Blocks articleId="drainage-catheter-placement-exchange" blocks={subcategory ? drainBlocks(subcategory) : drainOverview} />}
    {category === "biopsy-devices" && <Blocks articleId="soft-tissue-mass-biopsy" blocks={subcategory ? biopsyDeviceBlocks(subcategory) : [
      coreGaugeTable,
      { type: "list", items: [
        "Throw = forward travel. Trough = sampling recess. They are not the same length.",
        "Match coaxial gauge and length; an 18G device commonly pairs with a 17G introducer.",
      ] },
    ]} />}
    {category === "needles" && !subcategory && <Blocks articleId="joint-soft-tissue-collection-aspiration" blocks={[
      { type: "heading", text: "Aspiration needles" },
      { type: "table", caption: "Aspiration needle selection", header: ["Gauge", "Common use"], rows: [
        ["16-18G", "Thick/viscous fluid or pus; larger accessible collections."],
        ["18-20G", "Common joint-aspiration range; routine effusions."],
        ["21-22G", "Small joints or small thin-fluid collections."],
        ["23-25G", "Selected tiny joints/superficial thin-fluid targets; not large effusions or pus."],
      ] },
      { type: "list", items: ["Yueh: 5 Fr catheter over 19G needle; common lengths 7 or 10 cm."] },
      { type: "list", items: [[{ link: { text: "Joint/Soft Tissue Collection Aspiration", articleId: "joint-soft-tissue-collection-aspiration", sectionId: "intra/procedural-steps" } }]] },
    ]} />}
    {children.map(item => <Link key={item.id} className={styles.guideLink}
      to={category ? `/tools/${category}/${item.id}` : `/tools/${item.id}`}>{item.title}</Link>)}
  </section>;
}

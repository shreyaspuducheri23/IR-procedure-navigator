import type { Block } from "@/schema/article";
import { Link, Navigate, useParams } from "react-router-dom";
import { Blocks } from "@/components/article/BlockRenderer";
import { NotFound } from "@/components/NotFound";
import styles from "@/components/faq/GeneralFAQ.module.css";

type Catheter = {
  id: string; title: string; size: string; length: string;
  use: string; point: string; source: string;
  image?: { src: string; alt: string };
};
const merit = "https://cloud.merit.com/catalog/Brochures/400348001-C.pdf";
export const catheters: Catheter[] = [
  { id: "cobra", title: "Cobra (C1/C2)", size: "4-5 Fr", length: "65 / 100 cm", use: "Visceral selection; selected adrenal venous access.", point: "C1/C2 describe curve shape, not French size.", source: merit },
  { id: "simmons", title: "Simmons (Sim1/Sim2)", size: "4-5 Fr", length: "65 / 100 cm", use: "Reverse-curve selection; visceral and left adrenal approaches.", point: "Form the reverse curve before selection; avoid forceful rotation against resistance.", source: merit },
  { id: "kumpe", title: "Kumpe", size: "4-5 Fr", length: "40 / 65 / 100 cm", use: "Directional access, crossing, and wire exchange.", point: "Advance catheter beyond the lesion before exchanging to a support wire.", source: "https://www.cookmedical.com/products/" },
  { id: "berenstein", title: "Berenstein", size: "4-5 Fr", length: "65 / 100 cm", use: "Angled selective catheter; branch selection and wire support.", point: "Keep wire leading during advancement.", source: merit },
  { id: "sos-omni", title: "SOS Omni", size: "4-5 Fr", length: "65 / 80 cm", use: "Reverse-curve visceral selection.", point: "Choose curve and length for ostium and access route.", source: "https://accessgudid.nlm.nih.gov/devices/search?query=Soft-Vu%20Sos%20Omni" },
  { id: "pigtail", title: "Pigtail / flush catheter", size: "4-5 Fr", length: "65 / 100 cm", use: "Aortography/cavography; calibrated models for measurement.", point: "Keep all injection side holes intraluminal; confirm power-injection rating.", source: "https://www.merit.com/wp-content/uploads/2015/02/400460005-F.pdf" },
  { id: "progreat", title: "Progreat", size: "2.0 / 2.4 / 2.7 Fr distal profiles", length: "110 / 130 / 150 cm", use: "Superselective catheterization and embolic delivery.", point: "2.4 Fr commonly accepts up to 0.018-inch wire. Check exact model lumen, wire, embolic, and injection limits.", source: "https://www.terumois.com/products/product-type/catheters/progreat.html" },
  { id: "multipurpose", title: "Multipurpose (MPA/MPB)", size: "4-5 Fr", length: "65 / 80 / 100 cm", use: "General vessel selection, venography, and wire exchange.", point: "MPA/MPB are different tip curves; distinguish end-hole from side-hole models.", source: "https://www.terumois.com/products/product-type/catheters/glidecath.html" },
  { id: "vertebral", title: "Vertebral", size: "4-5 Fr", length: "65 / 100 / 125 cm", use: "Angled branch selection and catheter support.", point: "Choose length for femoral versus upper-extremity access.", source: "https://www.terumois.com/products/product-type/catheters/glidecath.html" },
  { id: "mikaelsson", title: "Mikaelsson", size: "5 Fr", length: "65 / 80 cm", use: "Reverse-curve visceral or adrenal venous selection.", point: "Form the curve before engaging the ostium.", source: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/catheter-angiographic/Imager-II-Angiographic-Catheter-Brochure.pdf" },
  { id: "rim", title: "Renal double curve (RIM)", size: "5 Fr", length: "65 / 100 cm", use: "Renal artery selection.", point: "Match the curve to the renal ostium; avoid a wedged injection.", source: "https://www.cookmedical.com/products/" },
  { id: "bern", title: "Bern", size: "4-5 Fr", length: "40 / 65 / 100 cm", use: "Angled selection and wire-directed catheterization.", point: "The short 40 cm option is useful when a long diagnostic catheter is unnecessary.", source: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/catheter-angiographic/Imager-II-Angiographic-Catheter-Brochure.pdf" },
  { id: "maestro", title: "Maestro", size: "2.1 / 2.4 / 2.8 / 2.9 Fr distal profiles", length: "110 / 130 / 150 / 165 / 175 cm", use: "Superselective embolic delivery.", point: "Distal profile differs from proximal shaft size; match lumen to the intended embolic.", source: "https://www.merit.com/wp-content/uploads/2025/03/SSCP0143EN.pdf" },
  { id: "direxion", title: "Direxion / Direxion HI-FLO", size: "2.4 / 2.8 Fr distal profiles", length: "130 / 150 cm", use: "Torque-directed superselective catheterization.", point: "Select standard versus HI-FLO by lumen and embolic requirements.", source: "https://www.bostonscientific.com/en-US/products/embolization/Direxion_and_Direxion_HI-FLO_Microcatheters.html" },
  { id: "renegade-hi-flo", title: "Renegade HI-FLO", size: "2.8 Fr distal / 3.0 Fr proximal", length: "105 / 115 / 135 / 150 cm", use: "Selective embolization and contrast delivery.", point: "0.027-inch lumen; verify the embolic delivery system fits.", source: "https://www.bostonscientific.com/us/en/healthcare-professionals/products/embolization-devices/microcatheters/renegade-hi-flo-microcatheter-kits-and-systems/fp90000162.html" },
];

export const catheterOverview: Block[] = [
  { type: "table", header: ["Catheter", "French", "Length"], rows: catheters.map(c => [c.title, c.size, c.length]) },
];

export function catheterBlocks(id: string): Block[] {
  const c = catheters.find(c => c.id === id);
  if (!c) return [];
  return [
    ...(c.image ? [{ type: "image" as const, ...c.image }] : []),
    { type: "table", header: ["Spec", "Details"], rows: [["French size", c.size], ["Length", c.length], ["Use", c.use], ["Key point", c.point]] },
    { type: "list", items: [[{ link: { text: "Specifications", href: c.source } }]] },
  ];
}

export const catheterGroups = [
  { id: "standard", title: "Standard Catheters" },
  { id: "microcatheters", title: "Microcatheters" },
];
const microcatheterIds = new Set(["progreat", "maestro", "direxion", "renegade-hi-flo"]);
const groupFor = (id: string) => microcatheterIds.has(id) ? "microcatheters" : "standard";

export function CatheterLibrary() {
  const { subcategory, item } = useParams();
  const legacy = catheters.find(c => c.id === subcategory);
  if (legacy && !item) return <Navigate replace to={`/tools/catheters/${groupFor(legacy.id)}/${legacy.id}`} />;
  const group = catheterGroups.find(g => g.id === subcategory);
  const device = catheters.find(c => c.id === item && groupFor(c.id) === subcategory);
  if ((subcategory && !group) || (item && !device)) return <NotFound />;
  const devices = catheters.filter(c => groupFor(c.id) === subcategory);
  return <section className={styles.page}>
    <nav aria-label="Breadcrumb"><Link to="/tools">Tools and Systems</Link> / <Link to="/tools/catheters">Catheters</Link>
      {group && item && <> / <Link to={`/tools/catheters/${group.id}`}>{group.title}</Link></>}
    </nav>
    <h1 className={styles.guideTitle}>{device?.title ?? group?.title ?? "Catheters"}</h1>
    {!group && <p>Catheter French size describes outer diameter. 3 Fr = 1 mm; a 5 Fr catheter is about 1.67 mm across. Inner lumen size determines wire and device compatibility.</p>}
    {!group ? catheterGroups.map(g => <Link key={g.id} className={styles.guideLink} to={`/tools/catheters/${g.id}`}>{g.title}</Link>) : device ?
      <Blocks articleId="arteriogram" blocks={catheterBlocks(device.id)} /> : <>
        <Blocks articleId="arteriogram" blocks={[{ type: "table", header: ["Catheter", "French", "Common lengths"], rows: devices.map(c => [c.title, c.size, c.length]) }]} />
        {devices.map(c => <Link key={c.id} className={styles.guideLink} to={`/tools/catheters/${group.id}/${c.id}`}>{c.title}</Link>)}
      </>}
  </section>;
}

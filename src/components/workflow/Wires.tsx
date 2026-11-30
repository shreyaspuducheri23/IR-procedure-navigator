import { Link, useParams } from "react-router-dom";
import { Blocks } from "@/components/article/BlockRenderer";
import { NotFound } from "@/components/NotFound";
import styles from "@/components/faq/GeneralFAQ.module.css";

type Wire = { id: string; title: string; group: string; diameter: string; length: string; design: string; use: string; point: string; source: string; image?: { src: string; alt: string } };
export const wireDevices: Wire[] = [
  { id: "bentson", title: "Bentson", group: "working-wires", diameter: "0.035 inch", length: "145 / 180 / 260 cm", design: "PTFE-coated; very floppy distal tip.", use: "Routine access and catheter exchange.", point: "Floppy tip favors navigation, not high-support device delivery.", source: "https://www.cookmedical.com/products/di_tsfb_webds/" },
  { id: "glidewire", title: "Glidewire", group: "working-wires", diameter: "0.035 inch", length: "150 / 180 / 260 cm", design: "Hydrophilic; angled or straight tip; standard or stiff shaft.", use: "Cross stenoses and select branches.", point: "Keep hydrated; track the tip to avoid subintimal passage or perforation.", source: "https://www.terumois.com/products/product-type/guidewires/glidewire.html" },
  { id: "rosen", title: "Rosen", group: "working-wires", diameter: "0.035 inch", length: "145 / 260 cm", design: "Supportive shaft; curved atraumatic tip.", use: "Balloon and catheter delivery.", point: "Seat the soft tip safely before advancing devices.", source: "https://www.cookmedical.eu/products/c3a54d20-23ce-468a-aeee-578b9d52cffd/" },
  { id: "amplatz", title: "Amplatz support", group: "working-wires", diameter: "0.035 inch", length: "145 / 180 / 260 cm", design: "Stiff shaft with flexible distal tip; stiffness variants.", use: "Drain, sheath, and device delivery.", point: "Keep the stiff segment out of small branches and against no organ wall.", source: "https://www.cookmedical.com/products/6bdfd1b8-480e-496c-89da-a4a760439bb7/" },
  { id: "glidewire-advantage", title: "Glidewire Advantage", group: "working-wires", diameter: "0.035 inch", length: "180 / 260 cm", design: "Hydrophilic distal segment; stiffer proximal support shaft.", use: "Crossing plus device delivery support.", point: "The slippery tip still needs continuous position checks during exchanges.", source: "https://www.terumois.com/products/product-type/guidewires/glidewire-advantage.html" },
  { id: "cope", title: "Cope / access microwire", group: "microwires", diameter: "0.018 inch", length: "60 / 100 / 125 cm", design: "Soft angled platinum tip; stainless-steel or nitinol mandril.", use: "Micropuncture access and transitional-introducer placement.", point: "Do not withdraw against a sharp needle bevel; remove needle/wire together if caught.", source: "https://mobileportfolio.cookmedical.com/public/15494/15494" },
  { id: "fathom-16", title: "Fathom-16", group: "microwires", diameter: "0.016 inch", length: "140 / 180 / 200 / 215 cm", design: "Shapeable, steerable distal segment.", use: "Superselective microcatheter navigation.", point: "Choose enough length for the base catheter and microcatheter, especially radial access.", source: "https://www.bostonscientific.com/en-EU/products/catheter-guidewires/fathom-steerable-guidewires.html" },
  { id: "v18", title: "V-18 ControlWire", group: "microwires", diameter: "0.018 inch", length: "110 / 150 / 200 / 300 cm", design: "Hydrophilic distal polymer sleeve; supportive shaft.", use: "Peripheral lesion crossing and low-profile device support.", point: "More support does not make the tip safe to push against resistance.", source: "https://www.bostonscientific.com/en-US/products/guidewires/v18-v14-controlwire-guidewire.html" },
  { id: "v14", title: "V-14 ControlWire", group: "microwires", diameter: "0.014 inch", length: "182 / 300 cm", design: "Shapeable tip; hydrophilic distal sleeve.", use: "Small-vessel peripheral selection and crossing.", point: "Match device lumen and tip load to the target vessel.", source: "https://www.bostonscientific.com/en-US/products/guidewires/v18-v14-controlwire-guidewire.html" },
  { id: "synchro", title: "Synchro SELECT", group: "microwires", diameter: "0.014 inch", length: "200 / 300 cm", design: "Shapeable tip; soft and standard variants.", use: "Selective microcatheter navigation.", point: "Maintain tip visualization and avoid excessive torque.", source: "https://www.stryker.com/us/en/neurovascular/products/synchro-select-guidewires.html" },
];

export function WireLibrary() {
  const { subcategory, item } = useParams();
  const group = subcategory === "working-wires" ? "Working Wires" : subcategory === "microwires" ? "Microwires" : undefined;
  const device = wireDevices.find(w => w.group === subcategory && w.id === item);
  if ((subcategory && !group) || (item && !device)) return <NotFound />;
  const devices = wireDevices.filter(w => w.group === subcategory);
  return <section className={styles.page}>
    <nav aria-label="Breadcrumb"><Link to="/tools">Tools and Systems</Link> / <Link to="/tools/wires">Wires</Link>
      {item && <> / <Link to={`/tools/wires/${subcategory}`}>{group}</Link></>}
    </nav>
    <h1 className={styles.guideTitle}>{device?.title ?? group ?? "Wires"}</h1>
    {!group ? <>
      <Link className={styles.guideLink} to="/tools/wires/working-wires">Working Wires</Link>
      <Link className={styles.guideLink} to="/tools/wires/microwires">Microwires</Link>
    </> : device ? <Blocks articleId="arteriogram" blocks={[
      ...(device.image ? [{ type: "image" as const, ...device.image }] : []),
      { type: "table", header: ["Spec", "Details"], rows: [["Diameter", device.diameter], ["Common lengths", device.length], ["Tip / support", device.design], ["Use", device.use], ["Key point", device.point]] },
      { type: "list", items: [[{ link: { text: "Specifications", href: device.source } }]] },
    ]} /> : <>
      <Blocks articleId="arteriogram" blocks={[{ type: "table", header: ["Wire", "Diameter", "Common lengths"], rows: devices.map(w => [w.title, w.diameter, w.length]) }]} />
      {devices.map(w => <Link key={w.id} className={styles.guideLink} to={`/tools/wires/${subcategory}/${w.id}`}>{w.title}</Link>)}
    </>}
  </section>;
}

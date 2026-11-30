import { Link } from "react-router-dom";
import styles from "./GeneralFAQ.module.css";
import guide from "./ProcedureDocumentation.module.css";

function Screenshot({ file, alt, menu = false }: { file: string; alt: string; menu?: boolean }) {
  const ratio = file === "orders" ? "7.2 / 1" : file === "continue-all" ? "11 / 1" : file === "med-reconciliation" ? "0.14" : file === "postprocedure-note" ? "0.225" : menu ? "0.2" : undefined;
  return <a className={guide.imageLink} href={`${import.meta.env.BASE_URL}images/procedure-documentation/${file}.png`} target="_blank" rel="noopener noreferrer">
    <img className={menu ? guide.menuImage : guide.wideImage}
      style={{ aspectRatio: ratio, objectFit: "cover", objectPosition: file === "continue-all" ? "top" : file === "postprocedure-note" ? "left" : "center" }}
      src={`${import.meta.env.BASE_URL}images/procedure-documentation/${file}.png`} alt={alt} loading="lazy" />
  </a>;
}

export function ProcedureDocumentation() {
  return <section className={styles.page}>
    <Link to="/faq">General FAQ</Link>
    <h1 className={styles.guideTitle}>Documentation following Procedure</h1>
    <h2 className={guide.sectionTitle}>Every procedure</h2>
    <p>To access the post-procedure tabs, open the patient's chart from <strong>Snapboard</strong>.</p>
    <ol className={styles.steps}>
      <li><h2>Postprocedure note</h2>
        <p>Select <strong>Postprocedure Note</strong> and complete the procedure note.</p>
        <Screenshot file="postprocedure-note" menu alt="Postprocedure Note menu item outlined in gold." />
      </li>
      <li><h2>Postprocedure orders</h2>
        <p>Select <strong>Orders</strong>. Use the post-procedure orders in the selected procedure guide.</p>
        <Screenshot file="orders" alt="Orders tab outlined in gold." />
      </li>
    </ol>
    <h2 className={guide.sectionTitle}>Outpatient procedures</h2>
    <ol className={styles.steps} start={3}>
      <li><h2>Medication reconciliation</h2>
        <p>Select <strong>Med Reconciliation</strong>. Review the medication list; use the <strong>Continue all</strong> arrow only after confirming the medications should continue.</p>
        <p>If a medication is taken differently or is no longer taken, select <strong>Defer to prescriber</strong>.</p>
        <Screenshot file="med-reconciliation" menu alt="Med Reconciliation menu item outlined in gold." />
        <Screenshot file="continue-all" alt="Continue all right-facing arrow in the Home Medications toolbar outlined in gold; patient medication details omitted." />
      </li>
      <li><h2>Patient instructions</h2>
        <p>Select <strong>Patient Instructions</strong>. Enter <strong>.IRAVS</strong> and select the procedure-specific instructions; use the exact phrase listed in that procedure guide.</p>
        <p>Example: <strong>.IRAVSRENALBX</strong> for renal biopsy. Confirm the selected instructions match the procedure before completing.</p>
        <Screenshot file="patient-instructions" menu alt="Patient Instructions menu item outlined in gold." />
        <Screenshot file="avs-selection" alt="IRAVS procedure-specific patient instruction choices in Epic." />
      </li>
    </ol>
    <Link to="/faq">Back to General FAQ</Link>
  </section>;
}

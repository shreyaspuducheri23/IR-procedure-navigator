import { useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./GeneralFAQ.module.css";

export function ClinicalFAQ({ topic }: { topic: "anesthesia" | "drain-flushing" | "moderate-sedation" }) {
  useEffect(() => { window.scrollTo(0, 0); }, [topic]);
  const anesthesia = topic === "anesthesia";
  if (topic === "moderate-sedation") return <section className={styles.page}>
    <Link to="/faq">Back to General FAQ</Link>
    <h1 className={styles.guideTitle}>Typical moderate sedation dosing</h1>
    <div className={styles.instructions}>
      <p>IV doses. Reassess after 5 minutes; repeat only if needed.</p>
      <ul>
        <li><strong>Standard adult, under 65:</strong> midazolam (Versed) 1 mg; fentanyl 50 mcg.</li>
        <li><strong>Older adult, 65 or older:</strong> midazolam 0.5 mg; fentanyl 25 mcg.</li>
      </ul>
      <p>Give midazolam over at least 2 minutes. Use lower doses for frail or high-risk patients, including ages 60-64.</p>
      <p>Monitored sedation only. Stop dosing for excessive sleepiness, slow breathing, or low blood pressure.</p>
      <p><a href="https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90f7b7f6-d0fd-40af-bbfa-70b152e3e27c" target="_blank" rel="noreferrer">Midazolam prescribing information</a></p>
    </div>
  </section>;
  return <section className={styles.page}>
    <Link to="/faq">Back to General FAQ</Link>
    <h1 className={styles.guideTitle}>{anesthesia ? "Coordinating Anesthesia" : "General drain flushing instructions"}</h1>
    <div className={styles.instructions}>
      {anesthesia ? <>
        <h2>More emergent procedures</h2>
        <p>Call the anesthesia floor leader at <a href="tel:+16172395845">+1 (617) 239-5845</a> <strong>or</strong> page the anesthesia on-call resident.</p>
        <p>Provide case details, timing, and urgency.</p>
        <p>Moderate sedation note is not required when anesthesia is providing care.</p>
      </> : <ul>
        <li><strong>Nephrostomy:</strong> Flush with 10 mL sterile saline twice daily until output is urine-colored.</li>
        <li><strong>Cholecystostomy:</strong> Flush with 10 mL sterile saline once daily.</li>
        <li><strong>Biliary drain:</strong> Flush with 10 mL sterile saline once daily.</li>
        <li><strong>Abscess drain:</strong> Flush with 10 mL sterile saline twice daily while admitted; once daily after discharge.</li>
      </ul>}
    </div>
  </section>;
}

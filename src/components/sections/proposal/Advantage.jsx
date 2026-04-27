import styles from "./Advantage.module.css";

export default function Advantage() {
  return (
    <section className={styles.section} id="advantage">
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeader}>
          <div className={styles.accentBar}></div>
          <h2>The Agency Advantage</h2>
          <p className={styles.sectionSub}>Same budget. Radically different outcome. Here&apos;s why hiring Rubynex Tech beats hiring one temporary employee.</p>
        </div>

        <div className={styles.advGrid}>
          <div className={`${styles.advCard} ${styles.advCardLight}`}>
            <div className={styles.advCardHeader}>
              <div className={styles.advAvatar} style={{ background: "#f5f5f5" }}>👤</div>
              <div>
                <div className={styles.advTitle} style={{ color: "#1a1a2e" }}>A Temporary Individual</div>
                <div className={styles.advSub} style={{ color: "#aaa" }}>One person. One skill set.</div>
              </div>
            </div>
            <ul className={styles.advList}>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#ccc" }}>✗</span><div><div className={styles.advItemTitle} style={{ color: "#444" }}>One person&apos;s bandwidth</div><div className={styles.advItemSub} style={{ color: "#bbb" }}>Writing, design, strategy — juggled alone</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#ccc" }}>✗</span><div><div className={styles.advItemTitle} style={{ color: "#444" }}>Personal device & software costs</div><div className={styles.advItemSub} style={{ color: "#bbb" }}>May need equipment or tool reimbursement</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#ccc" }}>✗</span><div><div className={styles.advItemTitle} style={{ color: "#444" }}>HR overhead & onboarding time</div><div className={styles.advItemSub} style={{ color: "#bbb" }}>Payroll, T4, training — all on your plate</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#ccc" }}>✗</span><div><div className={styles.advItemTitle} style={{ color: "#444" }}>Limited by human speed</div><div className={styles.advItemSub} style={{ color: "#bbb" }}>Content creation slow without AI tooling</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#ccc" }}>✗</span><div><div className={styles.advItemTitle} style={{ color: "#444" }}>Single point of failure</div><div className={styles.advItemSub} style={{ color: "#bbb" }}>Sick days & drop-offs stall your campaigns</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#ccc" }}>✗</span><div><div className={styles.advItemTitle} style={{ color: "#444" }}>Hours billed, not outcomes</div><div className={styles.advItemSub} style={{ color: "#bbb" }}>No deliverables framework or KPIs</div></div></li>
            </ul>
            <div className={styles.advFooter} style={{ background: "#f7f6f3" }}>
              <div className={styles.advFooterLabel} style={{ color: "#aaa" }}>Total Effective Output</div>
              <div className={styles.advFooterVal} style={{ color: "#999" }}>1× capacity</div>
            </div>
          </div>

          <div className={`${styles.advCard} ${styles.advCardDark}`}>
            <div className={styles.advCardHeader}>
              <div className={styles.advAvatar} style={{ background: "rgba(255,199,44,0.15)" }}>🚀</div>
              <div>
                <div className={styles.advTitle} style={{ color: "#fff" }}>Rubynex Tech Startup Team</div>
                <div className={styles.advSub} style={{ color: "rgba(255,255,255,0.35)" }}>Multiple experts. One invoice.</div>
              </div>
            </div>
            <ul className={styles.advList}>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#FFC72C" }}>✓</span><div><div className={styles.advItemTitle} style={{ color: "#fff" }}>Copywriter + Designer + Strategist</div><div className={styles.advItemSub} style={{ color: "rgba(255,255,255,0.35)" }}>Specialized expertise for every deliverable</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#FFC72C" }}>✓</span><div><div className={styles.advItemTitle} style={{ color: "#fff" }}>Professional tools, zero overhead</div><div className={styles.advItemSub} style={{ color: "rgba(255,255,255,0.35)" }}>We bring Adobe, Canva Pro, HubSpot & AI suites</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#FFC72C" }}>✓</span><div><div className={styles.advItemTitle} style={{ color: "#fff" }}>No HR, no payroll, no T4</div><div className={styles.advItemSub} style={{ color: "rgba(255,255,255,0.35)" }}>Simple contract. One fixed invoice.</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#FFC72C" }}>✓</span><div><div className={styles.advItemTitle} style={{ color: "#fff" }}>AI-accelerated content production</div><div className={styles.advItemSub} style={{ color: "rgba(255,255,255,0.35)" }}>Produce 3–5× the content in the same hours</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#FFC72C" }}>✓</span><div><div className={styles.advItemTitle} style={{ color: "#fff" }}>Redundant team — no single point of failure</div><div className={styles.advItemSub} style={{ color: "rgba(255,255,255,0.35)" }}>Work continues regardless of individual availability</div></div></li>
              <li className={styles.advItem}><span className={styles.advIcon} style={{ color: "#FFC72C" }}>✓</span><div><div className={styles.advItemTitle} style={{ color: "#fff" }}>Deliverables-based accountability</div><div className={styles.advItemSub} style={{ color: "rgba(255,255,255,0.35)" }}>Weekly reports, milestones & measurable KPIs</div></div></li>
            </ul>
            <div className={styles.advFooter} style={{ background: "rgba(255,199,44,0.10)", border: "1px solid rgba(255,199,44,0.25)" }}>
              <div className={styles.advFooterLabel} style={{ color: "rgba(255,255,255,0.35)" }}>Total Effective Output</div>
              <div className={styles.advFooterVal} style={{ color: "#FFC72C" }}>5× capacity</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
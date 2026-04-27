import styles from "./Budget.module.css";

export default function Budget() {
  return (
    <section className={styles.section} id="budget">
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeader}>
          <div className={styles.accentBar}></div>
          <h2>Total Transparency</h2>
          <p className={styles.sectionSub}>We respect your budget. Here&apos;s exactly how every dollar is allocated.</p>
        </div>

        <div className={styles.budgetBox}>
          <div className={styles.budgetTop}>
            <div>
              <div className={styles.budgetLabel}>Fixed Rate</div>
              <div className={styles.budgetBig}>$16.35<span>/hr</span></div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className={styles.budgetLabel}>Total Contract Value</div>
              <div className={styles.budgetBig}>$4,578</div>
            </div>
          </div>
          <div className={styles.budgetLine}>
            <div className={styles.budgetLineLeft}>
              <div className={styles.budgetLineIcon} style={{ background: "rgba(218,41,28,0.08)" }}>📱</div>
              <div>
                <div className={styles.budgetLineName}>Phase 1 — Social Media Management</div>
                <div className={styles.budgetLineSub}>100 hrs × $16.35</div>
              </div>
            </div>
            <div className={styles.budgetLineAmount}>$1,635.00</div>
          </div>
          <div className={styles.budgetLine}>
            <div className={styles.budgetLineLeft}>
              <div className={styles.budgetLineIcon} style={{ background: "rgba(255,199,44,0.15)" }}>🎯</div>
              <div>
                <div className={styles.budgetLineName}>Phase 2 — Fundraising Promotion</div>
                <div className={styles.budgetLineSub}>100 hrs × $16.35</div>
              </div>
            </div>
            <div className={styles.budgetLineAmount}>$1,635.00</div>
          </div>
          <div className={styles.budgetLine}>
            <div className={styles.budgetLineLeft}>
              <div className={styles.budgetLineIcon} style={{ background: "rgba(26,26,46,0.07)" }}>✉️</div>
              <div>
                <div className={styles.budgetLineName}>Phase 3 — Donor Correspondence</div>
                <div className={styles.budgetLineSub}>80 hrs × $16.35</div>
              </div>
            </div>
            <div className={styles.budgetLineAmount}>$1,308.00</div>
          </div>
          <div className={styles.budgetTotalBar}>
            <div>
              <div className={styles.budgetTotalLabel}>Total Contract — 280 Hours</div>
              <div className={styles.budgetTotalAmount}>$4,578.00</div>
            </div>
            <div className={styles.budgetGuarantees}>
              <div className={styles.budgetG}><span className={styles.budgetGDot}></span>Hidden fees — <em>None. Ever.</em></div>
              <div className={styles.budgetG}><span className={styles.budgetGDot}></span>Scope creep — <em>Discussed first.</em></div>
              <div className={styles.budgetG}><span className={styles.budgetGDot}></span>All creative assets — <em>Yours. Always.</em></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
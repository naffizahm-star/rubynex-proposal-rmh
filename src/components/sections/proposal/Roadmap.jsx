import styles from "./Roadmap.module.css";

export default function Roadmap() {
  return (
    <section className={styles.section} id="roadmap">
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeader}>
          <div className={styles.accentBar}></div>
          <h2>The 280-Hour Roadmap</h2>
          <p className={styles.sectionSub}>Every hour is accounted for. Here&apos;s how we transform your budget into real, measurable impact for RMH NL.</p>
        </div>

        <div className={styles.phaseGrid}>
          <div className={`${styles.phaseCard} ${styles.phaseCardLight}`}>
            <div className={styles.phaseNum} style={{ background: "#DA291C", color: "#fff" }}>01</div>
            <div className={styles.phaseTag} style={{ color: "#DA291C" }}>Phase One</div>
            <h3 className={styles.phaseH} style={{ color: "#1a1a2e" }}>Social Media<br />Management</h3>
            <div className={styles.phaseBadge} style={{ background: "rgba(255,199,44,0.15)", border: "1px solid rgba(255,199,44,0.3)", color: "#555" }}>100 Hours</div>
            <ul className={styles.phaseList}>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#DA291C", color: "#fff" }}>→</span>Monthly content calendars</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#DA291C", color: "#fff" }}>→</span>Graphic design</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#DA291C", color: "#fff" }}>→</span>Community engagement</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#DA291C", color: "#fff" }}>→</span>Analytics reports</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#DA291C", color: "#fff" }}>→</span>Story & reel creation</li>
            </ul>
            <div className={styles.phaseFoot} style={{ background: "#fff5f5" }}>
              <div className={styles.phaseFootLabel}>Est. Deliverables</div>
              <div className={styles.phaseFootVal} style={{ color: "#1a1a2e" }}>40–60 posts / month</div>
            </div>
          </div>

          <div className={`${styles.phaseCard} ${styles.phaseCardDark}`}>
            <div className={styles.phaseNum} style={{ background: "#FFC72C", color: "#1a1a2e" }}>02</div>
            <div className={styles.phaseTag} style={{ color: "#FFC72C" }}>Phase Two</div>
            <h3 className={styles.phaseH} style={{ color: "#fff" }}>Fundraising<br />Promotion</h3>
            <div className={styles.phaseBadge} style={{ background: "rgba(255,199,44,0.15)", border: "1px solid rgba(255,199,44,0.3)", color: "#FFC72C" }}>100 Hours</div>
            <ul className={styles.phaseList}>
              <li className={styles.phaseItem} style={{ color: "rgba(255,255,255,0.6)" }}><span className={styles.phaseArrow} style={{ background: "#FFC72C", color: "#1a1a2e" }}>→</span>Campaign landing pages</li>
              <li className={styles.phaseItem} style={{ color: "rgba(255,255,255,0.6)" }}><span className={styles.phaseArrow} style={{ background: "#FFC72C", color: "#1a1a2e" }}>→</span>Promotional graphics</li>
              <li className={styles.phaseItem} style={{ color: "rgba(255,255,255,0.6)" }}><span className={styles.phaseArrow} style={{ background: "#FFC72C", color: "#1a1a2e" }}>→</span>Email campaigns</li>
              <li className={styles.phaseItem} style={{ color: "rgba(255,255,255,0.6)" }}><span className={styles.phaseArrow} style={{ background: "#FFC72C", color: "#1a1a2e" }}>→</span>Paid social ads</li>
              <li className={styles.phaseItem} style={{ color: "rgba(255,255,255,0.6)" }}><span className={styles.phaseArrow} style={{ background: "#FFC72C", color: "#1a1a2e" }}>→</span>Press releases</li>
            </ul>
            <div className={styles.phaseFoot} style={{ background: "rgba(255,199,44,0.10)", border: "1px solid rgba(255,199,44,0.2)" }}>
              <div className={styles.phaseFootLabel}>Goal</div>
              <div className={styles.phaseFootVal} style={{ color: "#fff" }}>Maximize campaign reach</div>
            </div>
          </div>

          <div className={`${styles.phaseCard} ${styles.phaseCardLight}`}>
            <div className={styles.phaseNum} style={{ background: "#1a1a2e", color: "#fff" }}>03</div>
            <div className={styles.phaseTag} style={{ color: "#888" }}>Phase Three</div>
            <h3 className={styles.phaseH} style={{ color: "#1a1a2e" }}>Donor<br />Correspondence</h3>
            <div className={styles.phaseBadge} style={{ background: "rgba(26,26,46,0.07)", border: "1px solid rgba(26,26,46,0.15)", color: "#555" }}>80 Hours</div>
            <ul className={styles.phaseList}>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#1a1a2e", color: "#fff" }}>→</span>Monthly newsletters</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#1a1a2e", color: "#fff" }}>→</span>Thank-you letters</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#1a1a2e", color: "#fff" }}>→</span>Impact reports</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#1a1a2e", color: "#fff" }}>→</span>Sponsorship decks</li>
              <li className={styles.phaseItem} style={{ color: "#666" }}><span className={styles.phaseArrow} style={{ background: "#1a1a2e", color: "#fff" }}>→</span>Grant support</li>
            </ul>
            <div className={styles.phaseFoot} style={{ background: "#f7f6f3" }}>
              <div className={styles.phaseFootLabel}>Our Commitment</div>
              <div className={styles.phaseFootVal} style={{ color: "#1a1a2e" }}>Warmth + Professionalism</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
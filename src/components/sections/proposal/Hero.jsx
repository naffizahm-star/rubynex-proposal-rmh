import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroContent}>
          <div className={`${styles.heroBadge} fade-up`}>
            <span className={styles.heroDot}></span>
            Proposal — Development Assistant Contract 2026
          </div>
          <h1 className={`fade-up d1`}>
            Elevating the
            <br />
            <span className={styles.red}>Mission</span> of
            <br />
            RMH NL through
            <br />
            Expert Marketing.
          </h1>
          <p className={`fade-up d2`}>
            We&apos;re a local St. John&apos;s startup offering a{" "}
            <strong style={{ color: "#333" }}>
              fully managed marketing service
            </strong>{" "}
            — multiple specialists, professional tools, and AI-powered speed —
            for the exact price of a single temporary hire.
          </p>
          <div className={`fade-up d3 ${styles.heroBtns}`}>
            <Link href="#contact" className={styles.btnRed}>
              ☕ Schedule a Coffee Chat
            </Link>
            <Link href="#roadmap" className={styles.btnOutline}>
              See Our Roadmap →
            </Link>
          </div>
          <div className={`fade-up d4 ${styles.heroStats}`}>
            <div className={styles.stat}>
              <div className={styles.statNum}>
                280<span className={styles.red}>h</span>
              </div>
              <div className={styles.statLabel}>Contracted Hours</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>$4,578</div>
              <div className={styles.statLabel}>Fixed. No Surprises.</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>
                3<span className={styles.red}>+</span>
              </div>
              <div className={styles.statLabel}>Experts on Your File</div>
            </div>
          </div>
        </div>

        <div className={styles.heroCardWrap}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardHeader}>
              <div>
                <div className={styles.hcTo}>Submitted to</div>
                <div className={styles.hcName}>RMH Newfoundland</div>
                <div className={styles.hcRole}>Director of Development</div>
              </div>
              <div className={styles.hcIcon}>🏠</div>
            </div>
            <div className={styles.hcLine}>
              <div
                className={styles.hcLineIcon}
                style={{ background: "rgba(255,199,44,0.15)" }}
              >
                📱
              </div>
              <div>
                <div className={styles.hcLineTitle}>
                  Social Media Management
                </div>
                <div className={styles.hcLineSub}>
                  Strategy, design & scheduling
                </div>
              </div>
              <div className={styles.hcLineHrs}>100h</div>
            </div>
            <div className={styles.hcLine}>
              <div
                className={styles.hcLineIcon}
                style={{ background: "rgba(218,41,28,0.10)" }}
              >
                🎯
              </div>
              <div>
                <div className={styles.hcLineTitle}>Fundraising Promotion</div>
                <div className={styles.hcLineSub}>
                  Campaigns & event support
                </div>
              </div>
              <div className={styles.hcLineHrs}>100h</div>
            </div>
            <div className={styles.hcLine}>
              <div
                className={styles.hcLineIcon}
                style={{ background: "rgba(26,26,46,0.07)" }}
              >
                ✉️
              </div>
              <div>
                <div className={styles.hcLineTitle}>Donor Correspondence</div>
                <div className={styles.hcLineSub}>
                  Newsletters & outreach copy
                </div>
              </div>
              <div className={styles.hcLineHrs}>80h</div>
            </div>
            <div className={styles.hcTotal}>
              <div>
                <div className={styles.hcTotalLabel}>Total Investment</div>
                <div className={styles.hcTotalAmount}>$4,578.00</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className={styles.hcTotalLabel}>Rate</div>
                <div className={styles.hcRate}>$16.35 / hr</div>
              </div>
            </div>
          </div>
          <div className={styles.hcBadge1}>
            <div className={styles.hcBadge1Label}>Your Benefit</div>
            <div className={styles.hcBadge1Val}>5× the capacity</div>
          </div>
          <div className={styles.hcBadge2}>
            <div className={styles.hcBadge2Label}>Local St. John&apos;s</div>
            <div className={styles.hcBadge2Val}>🏔️ Minutes Away</div>
          </div>
        </div>
      </div>
    </section>
  );
}

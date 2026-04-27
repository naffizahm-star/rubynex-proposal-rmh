import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerLogo}>
          <div className={styles.footerLogoMark}>R</div>
          <div>
            <div className={styles.footerBrand}>Rubynex Tech</div>
            <div className={styles.footerLoc}>
              St. John&apos;s, Newfoundland & Labrador
            </div>
          </div>
        </div>
        <div className={styles.footerCopy}>
          This proposal is prepared exclusively for Ronald McDonald House NL.
          <br />
          Prepared with care and local pride. © 2026 Rubynex Tech.
        </div>
        <div className={styles.footerDots}>
          <div
            className={styles.footerDot}
            style={{ background: "#DA291C" }}
          ></div>
          <div
            className={styles.footerDot}
            style={{ background: "#FFC72C" }}
          ></div>
          <div className={styles.footerConf}>Confidential Proposal</div>
        </div>
      </div>
    </footer>
  );
}

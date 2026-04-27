import Link from "next/link";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.navLogo}>
        <div className={styles.navLogoMark}>R</div>
        <div className={styles.navTitle}>
          Rubynex <span style={{ color: "#aaa", fontWeight: 300 }}>×</span> RMH NL
        </div>
      </div>
      <div className={styles.navLinks}>
        <Link href="#advantage">Advantage</Link>
        <Link href="#roadmap">Roadmap</Link>
        <Link href="#budget">Budget</Link>
        <Link href="#contact" className={styles.navCta}>
          Let&apos;s Talk
        </Link>
      </div>
      <Link href="#contact" className={`${styles.navCta} ${styles.navMobileCta}`}>
        Let&apos;s Talk
      </Link>
    </nav>
  );
}
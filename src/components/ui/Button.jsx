import Link from "next/link";
import styles from "./Button.module.css";

export function PrimaryButton({ href, children, onClick, type = "button" }) {
  const className = `${styles.btn} ${styles.btnPrimary}`;
  
  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  
  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export function SecondaryButton({ href, children, onClick, type = "button" }) {
  const className = `${styles.btn} ${styles.btnSecondary}`;
  
  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  
  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}
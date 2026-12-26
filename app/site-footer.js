import Image from "next/image";
import Link from "next/link";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.identity}>
          <Link href="/" className="brand">
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`} width={46} height={46} alt="" />
            Live Like Ali
          </Link>
          <p>Stories from the life of Imam Ali and small ways to follow his example today.</p>
        </div>
        <nav aria-label="Explore">
          <h2>Explore</h2>
          <Link href="/who-is-ali">Who Is Ali?</Link>
          <Link href="/sayings">Sayings</Link>
          <Link href="/movement">The Movement</Link>
        </nav>
        <nav aria-label="Highlights">
          <h2>Highlights</h2>
          <Link href="/#faces">The Many Faces of Ali</Link>
          <Link href="/#timeline">A Life in Time</Link>
          <Link href="/#today">Live Like Ali, Today</Link>
        </nav>
      </div>
      <div className={styles.base}>
        <small>© Live Like Ali</small>
        <a href="#top">
          Back to top
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V3m-7 7 7-7 7 7" /></svg>
        </a>
      </div>
    </footer>
  );
}

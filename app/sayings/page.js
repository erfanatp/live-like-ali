import Image from "next/image";
import Sayings from "./collection";
import styles from "./collection.module.css";

export const metadata = {
  title: "Sayings | Live Like Ali",
  description: "Explore Imam Ali’s sermons, letters and words of wisdom from Nahj al-Balagha in English.",
};

export default function SayingsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.cover}>
        <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/wisdom.webp`} alt="" fill sizes="(max-width: 700px) 100vw, 60vw" preload />
        <div className="eyebrow">Nahj al-Balagha</div>
        <h1>Sayings</h1>
        <p>Selected words of Imam Ali<br />Translated by Sayed Ali Reza</p>
      </div>
      <Sayings />
    </main>
  );
}

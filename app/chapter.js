import Image from "next/image";
import styles from "./story.module.css";

export function Artwork({ name, hero = name === "cover" }) {
  const wide = hero || name === "legacy";
  return (
    <div className={styles.art}>
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/${name}.webp`}
        alt=""
        fill
        preload={hero}
        sizes={wide ? "100vw" : "(max-width: 800px) 100vw, 48vw"}
      />
    </div>
  );
}

export function Chapter({ id, label, title, children }) {
  return (
    <section id={id} className={styles.chapter}>
      <Artwork name={id} />
      <div className={styles.copy}>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

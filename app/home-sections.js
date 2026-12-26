"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { stories } from "./reflection-stories";
import Faces from "./faces";
import Words from "./words";
import Timeline from "./timeline";
import Today from "./today";
import styles from "./home-sections.module.css";

export default function HomeSections() {
  const [selected, setSelected] = useState(stories[0]);
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <section id="intro" className={styles.intro} aria-labelledby="intro-title">
        <div className={styles.arch}>
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/home.webp`} alt="" fill sizes="(max-width: 760px) 78vw, 35vw" />
        </div>
        <div>
          <div className="eyebrow">His life</div>
          <h2 id="intro-title">Who is <em>Ali?</em></h2>
          <p>Ali ibn Abi Talib grew up in the home of his cousin, the Prophet Muhammad. He was among the first to embrace Islam and later led the Muslim community.</p>
          <p>Fourteen centuries later, people still tell stories about the way he lived. One begins with a man walking through the streets at night, carrying bread for families in need.</p>
          <Link className={styles.link} href="/who-is-ali">
            Discover his life <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className={styles.choices} aria-labelledby="choices-title">
        <div className={styles.painting}>
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/${selected.image}.webp`} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className={styles.content}>
          <div className="eyebrow">Everyday choices</div>
          <h2 id="choices-title">What would <em>Ali do?</em></h2>
          <div className={styles.topics} role="group" aria-label="Choose a situation">
            {stories.map(item => (
              <button key={item.topic} aria-pressed={item === selected}
                onClick={() => {
                  setSelected(item);
                  setRevealed(false);
                }}>
                {item.topic}
              </button>
            ))}
          </div>
          <div id="situation" className={styles.situation} aria-live="polite" aria-atomic="true">
            {revealed ? (
              <>
                <h3>{selected.heading}</h3>
                <p>{selected.story}</p>
                <a className="source" href={selected.url}>Nahj al-Balagha, {selected.source}</a>
              </>
            ) : <p>{selected.scenario}</p>}
          </div>
          <button className="explore" aria-controls="situation" aria-expanded={revealed}
            onClick={() => setRevealed(!revealed)}>
            {revealed ? "Back to the question" : "See Ali’s choice"}
            <span aria-hidden="true">{revealed ? "←" : "→"}</span>
          </button>
        </div>
      </section>
      <Faces />
      <Words />
      <Timeline />
      <Today />
    </>
  );
}

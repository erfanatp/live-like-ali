"use client";

import { useState } from "react";
import { Artwork } from "../chapter";
import styles from "../story.module.css";
import movement from "./page.module.css";
import { stories } from "../reflection-stories";

export default function Reflections() {
  const [selected, setSelected] = useState(stories[0]);
  return (
    <section className={movement.reflections}>
      <Artwork name={selected.image} />
      <div className={styles.copy}>
        <div className="eyebrow">Ali’s choices, and ours</div>
        <div role="group" aria-label="Choose a story" className={movement.choices}>
          {stories.map(item => (
            <button key={item.topic} aria-pressed={selected === item} onClick={() => setSelected(item)}>
              {item.topic}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2>{selected.heading}</h2>
          <p>{selected.story}</p>
          <a className={movement.link} href={selected.url}>Nahj al-Balagha, {selected.source} ↗</a>
          <p className={movement.prompt}>{selected.question}</p>
        </div>
      </div>
    </section>
  );
}

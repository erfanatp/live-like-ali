"use client";

import { useState } from "react";
import { wisdom } from "./sayings/wisdom";
import styles from "./words.module.css";

const featured = [366, 57, 62, 172, 444, 81, 167, 67, 21, 461]
  .map(id => wisdom.find(([number]) => number === id));

export default function Words() {
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const [number, , quote] = featured[index];
  const source = `Nahj al-Balagha, Saying ${number}`;
  const url = `https://nahjulbalagha.app/Saying/${number}`;
  const text = `“${quote}”\n— Imam Ali, ${source}`;

  async function copy(includeLink = false) {
    try {
      await navigator.clipboard.writeText(includeLink ? `${text}\n${url}` : text);
      setNotice(includeLink ? "Saying and link copied" : "Saying copied");
    } catch {
      setNotice("Select the saying to copy it manually.");
    }
  }

  async function share() {
    setNotice("");
    if (!navigator.share) return copy(true);
    try {
      await navigator.share({ title: source, text, url });
    } catch (error) {
      if (error.name !== "AbortError") setNotice("Sharing unavailable. Try Copy instead.");
    }
  }

  return (
    <section id="words" className={styles.words} aria-labelledby="words-title">
      <h2 id="words-title">Words That Endure</h2>
      <figure aria-live="polite" aria-atomic="true">
        <blockquote key={number}>“{quote}”</blockquote>
        <figcaption>
          <a href={url} target="_blank" rel="noopener noreferrer">{source} <span aria-hidden="true">↗</span></a>
        </figcaption>
      </figure>
      <div className={styles.actions}>
        <button onClick={() => copy()}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></svg>
          Copy
        </button>
        <button onClick={() => { setNotice(""); setIndex((index + 1) % featured.length); }}>
          Next saying
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12h20m-7-7 7 7-7 7"/></svg>
        </button>
        <button onClick={share}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 15V2m-5 5 5-5 5 5M6 10H3v11h18V10h-3"/></svg>
          Share
        </button>
      </div>
      <div role="status" className={styles.status} key={index}>{notice}</div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { wisdom } from "./wisdom";
import styles from "./collection.module.css";

const topics = [...new Set(wisdom.map(([, topic]) => topic))].sort();
const readings = {
  Sermons: [
    ["Sermon", 33, "A worn sandal and the purpose of power"],
  ],
  Letters: [
    ["Letter", 53, "To Malik al-Ashtar on governing justly"],
    ["Letter", 45, "To the governor of Basra on living simply"],
  ],
};

export default function Sayings() {
  const [category, setCategory] = useState("Wisdom");
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);
  const term = query.trim().toLowerCase().replace(/^#/, "");
  const selected = wisdom.filter(([number, name, quote]) =>
    (!topic || name === topic) &&
    (String(number) === term || quote.toLowerCase().includes(term) || name.toLowerCase().includes(term))
  );

  function filter(text, topicName) {
    setQuery(text);
    setTopic(topicName);
    setLimit(12);
  }

  return (
    <div className={styles.collection}>
      <div className={styles.categories} role="group" aria-label="Nahj al-Balagha">
        {["Sermons", "Letters", "Wisdom"].map(name => (
          <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>
      {category === "Wisdom" ? (
        <>
          <div className={styles.filters}>
            <input type="search" aria-label="Search by word or saying number" placeholder="Search by word or number"
              value={query} onChange={event => filter(event.target.value, topic)} />
            <select aria-label="Filter by topic" value={topic} onChange={event => filter(query, event.target.value)}>
              <option value="">All topics</option>
              {topics.map(name => <option key={name}>{name}</option>)}
            </select>
            <span role="status">{selected.length} {selected.length === 1 ? "excerpt" : "excerpts"}</span>
            {(query || topic) && <button onClick={() => filter("", "")}>Clear filters</button>}
          </div>
          {!selected.length && <p>Try another word, number or topic.</p>}
          <div className={styles.list}>
            {selected.slice(0, limit).map(([number, name, quote]) => (
              <figure key={number}>
                <small>{name}</small>
                <blockquote>“{quote}”</blockquote>
                <figcaption>
                  <a href={`https://nahjulbalagha.app/Saying/${number}`} target="_blank" rel="noopener noreferrer">
                    Saying {number} ↗
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          {selected.length > limit && (
            <button className={styles.more} onClick={() => setLimit(limit + 12)}>Show more ↓</button>
          )}
        </>
      ) : (
        readings[category].map(([type, number, title]) => (
          <a className={styles.reading} key={number} href={`https://nahjulbalagha.app/${type}/${number}`} target="_blank" rel="noopener noreferrer">
            <small>{type} {number} ↗</small>
            {title}
          </a>
        ))
      )}
    </div>
  );
}

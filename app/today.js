"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./today.module.css";

const acts = [
  "Help someone today without letting them know it was you.",
  "Call someone who lives alone and give them time to talk.",
  "Take a chore off someone’s hands before they have to ask.",
  "Invite someone who often eats alone to join you for lunch.",
  "Give credit to someone whose work usually goes unnoticed.",
  "Let someone finish telling their story before you offer advice.",
  "Leave a note thanking someone for a kindness you still remember.",
  "Make an extra portion of dinner and offer it to a neighbor.",
  "Reach out to a friend who’s been quiet lately and ask how they are.",
  "If someone is left out of a conversation, make room for their voice.",
  "Return something you borrowed with a small note of thanks.",
  "Offer to run an errand for someone who’s had a difficult week.",
  "Share a skill with someone who’s just starting to learn it.",
  "Give someone your full attention over a cup of tea. Put your phone away.",
  "Speak up for someone whose idea was overlooked today.",
];

const storageKey = "live-like-ali:pledge";

export default function Today() {
  const [day, setDay] = useState(null);
  const [pledge, setPledge] = useState(null);

  useEffect(() => {
    let timer;
    function refresh() {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      const date = now.getDate();
      // Count local calendar days without daylight saving offsets.
      setDay(Date.UTC(year, month, date) / 86400000);
      try {
        setPledge(localStorage.getItem(storageKey));
      } catch {
        // Keep the in-memory selection when storage is disabled.
      }
      clearTimeout(timer);
      timer = setTimeout(refresh, new Date(year, month, date + 1) - now);
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const pledged = day !== null && pledge === String(day);
  function toggle() {
    const next = pledged ? null : String(day);
    setPledge(next);
    try {
      if (next === null) localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, next);
    } catch {
      // The button still works for this visit.
    }
  }

  return (
    <section id="today" className={styles.today} aria-labelledby="today-title">
      <div className={styles.art}>
        <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/giving.webp`} alt="" fill sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
      <div className={styles.copy}>
        <div className="eyebrow">Today’s act of kindness</div>
        <h2 id="today-title">Live Like Ali,<br /><em>Today</em></h2>
        <p aria-live="polite">{day !== null && acts[day % acts.length]}</p>
        <div className={styles.actions}>
          <button className="explore" disabled={day === null} aria-pressed={pledged} onClick={toggle}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              {pledged && <path d="m7 12 3 3 7-7" />}
            </svg>
            I’ll do it today
          </button>
          <Link href="/movement">About the movement <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}

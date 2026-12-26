"use client";

import { useEffect, useRef } from "react";
import styles from "./story.module.css";

export default function Story({ children }) {
  const root = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.entered);
        observer.unobserve(entry.target);
      }
    });
    root.current.querySelectorAll("section:not(:first-child) > div").forEach(element => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return <main className={styles.story} ref={root}>{children}</main>;
}

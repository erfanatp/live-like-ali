"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import heroDesertBackground from "../public/img/hero-desert-background.webp";
import heroHorseRider from "../public/img/hero-horse-rider.webp";
import alley from "../public/img/hero-moonlit-alley-background.webp";
import carrier from "../public/img/hero-bread-carrier.webp";
import courtroom from "../public/img/hero-courtroom-background.webp";
import judge from "../public/img/hero-seated-judge.webp";
import treasury from "../public/img/hero-treasury-background.webp";
import sandalMending from "../public/img/hero-sandal-mending.webp";

const slides = [
  {
    theme: "desert",
    background: heroDesertBackground,
    subject: heroHorseRider,
    title: "The Lion of God",
    heading: <>The Lion<br/><em>of</em> God</>,
    summary: "His courage went beyond the battlefield. He stood against injustice and gave shelter to the vulnerable.",
    body: "The name “Lion of God” evokes Ali’s courage in battle. Yet one of the earliest stories of his bravery takes place in a quiet house in Mecca. On the night the Prophet left for Medina, Ali slept in his bed, risking his own life to help him escape.",
  },
  {
    theme: "night",
    background: alley,
    subject: carrier,
    title: "A Quiet Gift",
    heading: <>A Quiet<br/><em>Gift</em></>,
    summary: "Under cover of night, Ali carried bread to people in need, giving quietly to protect their dignity.",
    body: "Stories of Ali’s generosity describe him walking the streets at night with food on his shoulders. A family could wake to find bread at their door without ever having to ask for it. In this quiet act, Ali cared for their dignity as much as their hunger.",
  },
  {
    theme: "justice",
    background: courtroom,
    subject: judge,
    title: "A Fair Hearing",
    heading: <>A Fair<br/><em>Hearing</em></>,
    summary: "For Ali, justice began with a judge willing to hear both sides and reconsider a first impression.",
    body: (
      <>
        <p>When Ali wrote to Malik al-Ashtar about choosing a judge, he asked him to look for someone who could stay patient through a heated dispute. If a point remained unclear, the judge should pause and investigate. If the evidence revealed a mistake, the judge should have the courage to change course.</p>
        <a className="source" href="https://al-islam.org/sw/node/20881">Nahj al-Balagha, Letter 53</a>
      </>
    ),
  },
  {
    theme: "simplicity",
    background: treasury,
    subject: sandalMending,
    title: "A Simple Life",
    heading: <>A Simple<br/><em>Life</em></>,
    summary: "As caliph, Ali was entrusted with the wealth of the public treasury. He still mended his own sandals.",
    body: (
      <>
        <p>Ibn Abbas once found Ali stitching a worn sandal. When Ali asked what it was worth, Ibn Abbas said it had no value. Ali explained that even this sandal meant more to him than ruling, except for the chance to uphold justice and prevent wrongdoing.</p>
        <p>In a letter to the governor of Basra, Ali described his own modest life. He wore threadbare clothes, ate plain bread and had set aside no gold for himself.</p>
        <a className="source" href="https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-33-verily-god-sent-muhammad">Nahj al-Balagha, Sermon 33</a>
        <a className="source" href="https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-45-uthman-ibn-hunayf-al-ansari">Nahj al-Balagha, Letter 45</a>
      </>
    ),
  },
];

const navigation = [
  {
    title: "Who Is Ali?",
    body: "Ali ibn Abi Talib was the cousin and son-in-law of the Prophet Muhammad. Among the first to embrace Islam, he became the fourth caliph and is revered by Shia Muslims as the first Imam.",
  },
  {
    title: "About the Live Like Ali Movement",
    body: "Live Like Ali invites people of every background to explore Imam Ali’s life through choices we all face. When someone needs protection, what are we willing to risk? When we hold power, how do we treat those who have less?",
  },
  {
    title: "Encyclopedia",
    body: (
      <dl>
        <dt>Caliph</dt>
        <dd>A leader of the Muslim community. Ali was the fourth caliph.</dd>
        <dt>Imam</dt>
        <dd>A guide or leader. In Shia Islam, Ali is recognized as the first Imam.</dd>
        <dt>Nahj al-Balagha</dt>
        <dd>A collection of sermons, letters and sayings attributed to Ali.</dd>
      </dl>
    ),
  },
  {
    title: "Facets of His Character",
    body: (
      <dl>
        <dt>Courage</dt>
        <dd>Ali risked his life to protect the Prophet on the night of his departure from Mecca.</dd>
        <dt>Humility</dt>
        <dd>Ali encouraged people to admit when they did not know an answer.</dd>
        <dt>Patience</dt>
        <dd>He compared the role of patience in faith to that of the head in the body.</dd>
      </dl>
    ),
  },
  {
    title: "Sayings",
    body: (
      <figure>
        <blockquote>“The worth of every man is in his attainments.”</blockquote>
        <figcaption>
          <a href="https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/selections-sayings-and-preaching-amir-al-muminin-ali">
            Nahj al-Balagha, Saying 81
          </a>
        </figcaption>
      </figure>
    ),
  },
];

export default function Home() {
  const scene = useRef(null);
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const touch = useRef(null);
  const [story, setStory] = useState(null);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  function changeSlide(step) {
    setIndex(current => (current + step + slides.length) % slides.length);
  }

  useEffect(() => {
    function onKey(event) {
      if (dialog.current.open || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowRight") changeSlide(1);
      if (event.key === "ArrowLeft") changeSlide(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const layer = scene.current;
    const modal = dialog.current;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let frame = 0, last = 0;
    let previous = null;
    let paused = false;

    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      paused = true;
      previous = null;
      targetX = x;
      targetY = y;
    }

    function update(time) {
      if (modal.open) return pause();
      const elapsed = Math.max(0, Math.min(time - last, 32));
      last = time;
      const ease = 1 - Math.exp(-elapsed / 160);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      layer.style.setProperty("--x", x);
      layer.style.setProperty("--y", y);
      frame = Math.hypot(targetX - x, targetY - y) > 0.0005
        ? requestAnimationFrame(update) : 0;
    }

    function move(event) {
      if (event.pointerType !== "mouse" || event.buttons || modal.open) return;
      const { clientX, clientY } = event;
      const { innerWidth: width, innerHeight: height } = window;
      if (clientX < 0 || clientY < 0 || clientX >= width || clientY >= height) return pause();

      // Re-anchor after a click or exit. Travel outside the scene must not move it.
      if (paused) {
        paused = false;
        previous = { clientX, clientY };
        return;
      }
      const pointerX = clientX / width - 0.5;
      const pointerY = clientY / height - 0.5;
      if (previous) {
        const dx = (clientX - previous.clientX) / width;
        const dy = (clientY - previous.clientY) / height;
        const blend = 1 - Math.exp(-3 * Math.hypot(dx, dy));
        targetX += dx + (pointerX - targetX - dx) * blend;
        targetY += dy + (pointerY - targetY - dy) * blend;
        targetX = Math.max(-0.5, Math.min(0.5, targetX));
        targetY = Math.max(-0.5, Math.min(0.5, targetY));
        previous = { clientX, clientY };
      } else {
        targetX = pointerX;
        targetY = pointerY;
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(update);
      }
    }

    if (!motion) {
      layer.style.removeProperty("--x");
      layer.style.removeProperty("--y");
      return;
    }
    const root = document.documentElement;
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", pause);
    window.addEventListener("blur", pause);
    root.addEventListener("pointerleave", pause);
    modal.addEventListener("close", pause);
    return () => {
      pause();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", pause);
      window.removeEventListener("blur", pause);
      root.removeEventListener("pointerleave", pause);
      modal.removeEventListener("close", pause);
    };
  }, [motion]);

  function open(item) {
    setStory(item);
    dialog.current.showModal();
  }

  return (
    <main
      onTouchStart={event => {
        touch.current = !dialog.current.open && event.touches.length === 1 ? event.touches[0] : null;
      }}
      onTouchEnd={event => {
        if (!touch.current || dialog.current.open) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - touch.current.clientX;
        const dy = end.clientY - touch.current.clientY;
        touch.current = null;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy))) changeSlide(dx < 0 ? 1 : -1);
      }}
    >
      <div className="scene" ref={scene} aria-hidden="true">
        {slides.map(item => (
          <div key={item.theme} className={`frame ${item.theme}`} data-active={item === slide}>
            <Image className="backdrop" src={item.background} alt="" unoptimized preload />
            <div className="subject">
              <Image src={item.subject} alt="" unoptimized preload />
            </div>
          </div>
        ))}
      </div>
      <header>
        <div className="brand"><Image src="/icon.svg" width={46} height={46} alt="" />Live Like Ali</div>
        <nav aria-label="Main">
          {navigation.map(item => (
            <button key={item.title} onClick={() => open(item)} aria-haspopup="dialog">
              {item.title}
            </button>
          ))}
          <button className="menu-toggle" onClick={() => open(null)} aria-label="Menu" aria-haspopup="dialog">
            <svg className="menu" viewBox="0 0 32 24"><path d="M0 8h32M8 16h24"/></svg>
          </button>
        </nav>
      </header>
      <article data-theme={slide.theme}>
        <div className="eyebrow">Imam Ali ibn Abi Talib</div>
        <div aria-live="polite" aria-atomic="true">
          <h1>{slide.heading}</h1>
          <p>{slide.summary}</p>
        </div>
        <button className="explore" onClick={() => open(slide)}>
          Explore the story
          <svg viewBox="0 0 24 24"><path d="M1 12h21m-7-7 7 7-7 7"/></svg>
        </button>
      </article>
      <footer>
        <span className="hint"><svg viewBox="0 0 20 28"><rect x="2" y="1" width="16" height="26" rx="8"/><path d="M10 6v6"/></svg>Move your mouse</span>
        <div className="controls" role="group" aria-label="Slides">
          <button aria-label="Previous slide" onClick={() => changeSlide(-1)}>
            <svg viewBox="0 0 24 24"><path d="M22 12H2m7-7-7 7 7 7"/></svg>
          </button>
          <span>0{index + 1}</span><i/>0{slides.length}
          <button aria-label="Next slide" onClick={() => changeSlide(1)}>
            <svg viewBox="0 0 24 24"><path d="M2 12h20m-7-7 7 7-7 7"/></svg>
          </button>
        </div>
        <button className="motion" aria-pressed={motion} onClick={() => setMotion(!motion)}>
          {motion ? "Motion on" : "Motion off"}
          <span><svg viewBox="0 0 20 20"><path d={motion ? "M7 4v12M13 4v12" : "M6 4l10 6-10 6Z"}/></svg></span>
        </button>
      </footer>
      <dialog ref={dialog} aria-labelledby="heading" onClick={e => {if (e.target === dialog.current) dialog.current.close();}}>
        <section>
          <button className="close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
          <h2 id="heading">{story?.title ?? "Live Like Ali"}</h2>
          {story === null ? navigation.map(item => (
            <button key={item.title} onClick={() => setStory(item)}>{item.title}</button>
          )) : typeof story.body === "string" ? <p>{story.body}</p> : story.body}
        </section>
      </dialog>
    </main>
  );
}

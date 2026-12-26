"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const navigation = [
  { href: "/who-is-ali", title: "Who Is Ali?" },
  { href: "/movement", title: "About the Live Like Ali Movement" },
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
  { href: "/sayings", title: "Sayings" },
];

const DialogContext = createContext(null);

export function useStoryDialog() {
  return useContext(DialogContext);
}

export default function SiteShell({ children }) {
  const header = useRef(null);
  const dialog = useRef(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [story, setStory] = useState(null);

  useEffect(() => {
    const element = header.current;
    function update() {
      element.classList.toggle("scrolled", window.scrollY > 24);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function open(item) {
    setDialogOpen(true);
    setStory(item);
    dialog.current.showModal();
  }

  return (
    <DialogContext.Provider value={{ dialog, dialogOpen, open }}>
      <header className="site-header" ref={header}>
        <Link href="/" className="brand"><Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`} width={46} height={46} alt="" />Live Like Ali</Link>
        <nav aria-label="Main">
          {navigation.map(item => item.href ? (
            <Link key={item.href} href={item.href}>{item.title}</Link>
          ) : (
            <button key={item.title} onClick={() => open(item)} aria-haspopup="dialog">
              {item.title}
            </button>
          ))}
          <button className="menu-toggle" onClick={() => open(null)} aria-label="Menu" aria-haspopup="dialog">
            <svg className="menu" viewBox="0 0 32 24"><path d="M0 8h32M8 16h24"/></svg>
          </button>
        </nav>
      </header>
      {children}
      <dialog ref={dialog} onClose={() => setDialogOpen(false)} aria-labelledby="heading" onClick={e => {if (e.target === dialog.current) dialog.current.close();}}>
        <section>
          <button className="close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
          <h2 id="heading">{story?.title ?? "Live Like Ali"}</h2>
          {story === null ? (
            <>
              {navigation.map(item => item.href ? (
                <Link key={item.href} className="menu-link" href={item.href} onNavigate={() => dialog.current.close()}>
                  {item.title}
                </Link>
              ) : (
                <button key={item.title} onClick={() => setStory(item)}>{item.title}</button>
              ))}
            </>
          ) : typeof story.body === "string" ? <p>{story.body}</p> : story.body}
        </section>
      </dialog>
    </DialogContext.Provider>
  );
}

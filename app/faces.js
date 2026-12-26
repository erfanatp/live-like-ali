import Image from "next/image";
import { useStoryDialog } from "./site-shell";
import styles from "./faces.module.css";

const faces = [
  {
    title: "The Warrior",
    image: "cover-zulfiqar-v3",
    glimpse: "One night in Mecca, courage meant staying behind.",
    body: "Ali was known for his courage in battle. But one of the most dangerous nights of his life took place in a quiet house. Men were waiting to kill the Prophet Muhammad. As Muhammad slipped away to Medina, Ali took his place in bed, knowing the men might kill him instead.",
  },
  {
    title: "The Father",
    image: "justice",
    glimpse: "His daughter wanted to borrow a necklace.",
    body: "Ali’s daughter borrowed a pearl necklace from the public treasury. She planned to return it. When Ali learned what had happened, he questioned both her and the keeper of the treasury. What right did his daughter have to borrow something that other families could never take home?",
  },
  {
    title: "The Leader",
    image: "ghadir",
    glimpse: "Who would a new governor serve?",
    body: (
      <>
        <p>When Ali appointed Malik al-Ashtar to govern Egypt, he wrote to him about the people he would meet. Some shared Malik’s faith. Others did not. Ali asked him to care for them all, reminding him of the humanity they shared.</p>
        <a className="source" href="https://al-islam.org/sw/node/20881">Nahj al-Balagha, Letter 53</a>
      </>
    ),
  },
  {
    title: "The Scholar",
    image: "wisdom",
    glimpse: "What grows larger as you fill it?",
    body: "Among the sayings passed down from Ali is a puzzle about learning. Fill a vessel with water and there’s less room for the next drop. Knowledge works differently. Each thing we learn gives us room to understand more. Centuries later, this image found a place in Nahj al-Balagha, Saying 205.",
  },
  {
    title: "The Judge",
    image: "scribe",
    glimpse: "A judge must be willing to change his mind.",
    body: (
      <>
        <p>In a letter to Malik al-Ashtar, Ali described the judge he would trust. Even in a heated dispute, that person would listen patiently, pause when the evidence was unclear and keep asking questions. And if the judge discovered a mistake, he would have the courage to correct it.</p>
        <a className="source" href="https://al-islam.org/sw/node/20881">Nahj al-Balagha, Letter 53</a>
      </>
    ),
  },
  {
    title: "The Protector",
    image: "legacy",
    glimpse: "A family found bread at their door.",
    body: "Stories of Ali’s generosity tell of him carrying food through the streets at night. He would leave bread for a family in need while the neighborhood slept. By morning, there was food to put on the table, and no one in the house had needed to ask for it.",
  },
];

export default function Faces() {
  const { open } = useStoryDialog();
  return (
    <section id="faces" className={styles.faces} aria-labelledby="faces-title">
      <div className="eyebrow">His character</div>
      <h2 id="faces-title">The Many Faces <em>of Ali</em></h2>
      <div className={styles.gallery}>
        {faces.map((face, index) => {
          const wide = index === 0 || index === faces.length - 1;
          return (
            <button key={face.title} className={wide ? styles.wide : undefined}
              aria-haspopup="dialog" onClick={() => open(face)}>
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/${face.image}.webp`} alt="" fill
                sizes={wide ? "(max-width: 760px) 90vw, 58vw" : "(max-width: 760px) 45vw, 29vw"} />
              <span className={styles.caption}>
                <span className={styles.title}>{face.title}</span>
                <span className={styles.glimpse}><span>{face.glimpse}</span></span>
              </span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

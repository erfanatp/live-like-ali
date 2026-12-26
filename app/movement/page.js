import Link from "next/link";
import { Artwork, Chapter } from "../chapter";
import Story from "../story";
import styles from "../story.module.css";
import movement from "./page.module.css";
import Reflections from "./reflections";

export const metadata = {
  title: "The #LiveLikeAli Movement | Live Like Ali",
  description: "Discover the story behind #LiveLikeAli, its roots in Eid al-Ghadir and the stories of Imam Ali that people share in their own languages.",
};

const posts = [
  {
    author: "a_raefipour1",
    id: "1291803783706693633",
    archive: "37307",
    title: "A single grain",
    summary: "How far does fairness go? This post recalls Ali’s refusal to take even a grain of barley from an ant in exchange for all the wealth in the world.",
  },
  {
    author: "Mmahdaviat",
    id: "1291426447802990592",
    archive: "37310",
    title: "Standing up to injustice",
    summary: "The writer looks back at Ali’s time as a leader and asks us to think about the need to resist oppression today.",
  },
  {
    author: "a_raefipour1",
    id: "1291788170766553088",
    archive: "37296",
    title: "A moment to wake up",
    summary: "A post about the scholar Annemarie Schimmel’s gravestone shares a saying attributed to Ali about how easily we can sleepwalk through life.",
  },
];

export default function Movement() {
  return (
    <Story>
      <section className={`${styles.cover} ${movement.hero}`}>
        <Artwork name="ghadir" hero />
        <div className={styles.copy}>
          <div className="eyebrow">The movement</div>
          <h1>#LiveLike<em>Ali</em></h1>
          <p>Why do people around the world still share stories about Imam Ali, fourteen centuries after his lifetime?</p>
          <p>It’s a way to introduce him to someone new. One story about a leader mending his own sandal can change how we think about power.</p>
          <div className={movement.actions}>
            <a className="explore" href="#origins">Behind the hashtag ↓</a>
            <Link className={movement.link} href="/who-is-ali">Who is Ali? →</Link>
          </div>
        </div>
      </section>

      <section id="origins" className={movement.origins}>
        <div className={styles.copy}>
          <div className="eyebrow">Eid al-Ghadir · 632 CE</div>
          <h2>A gathering on the road <em>home</em></h2>
          <p>On his way back from his final pilgrimage to Mecca, the Prophet Muhammad stopped at a place called Ghadir Khumm. There, he spoke to the travelers about Ali, his cousin and close companion.</p>
          <p>Shia Muslims believe Muhammad chose Ali that day to lead the community after him. Every year, they celebrate it on a holiday called Eid al-Ghadir.</p>
          <a className={movement.link} href="https://www.iranicaonline.org/articles/gadir-komm-/">Read about Ghadir in Encyclopaedia Iranica ↗</a>
        </div>
        <div className={styles.copy}>
          <div className="eyebrow">The campaign · August 2020</div>
          <h2>One hashtag, <em>many languages</em></h2>
          <p>For Eid al-Ghadir in 2020, campaigners invited people to introduce Ali to the world on Twitter. They asked people to write in different languages and use one hashtag, <strong>#LiveLikeAli</strong>.</p>
          <p>Some people shared a line from a letter. Others told a story about how Ali used his power. The same hashtag brought those different voices together.</p>
          <a className={movement.link} href="https://t.me/s/masaf?before=37035">See the campaign invitation in Persian ↗</a>
        </div>
      </section>

      <section className={movement.reach}>
        <div className={styles.copy}>
          <span>1.2 million+</span>
          <p>tweets used #LiveLikeAli around Eid al-Ghadir in 2020. Lifeweb ranked it first among hashtags on Persian Twitter that month.</p>
          <a className={movement.link} href="https://t.me/s/LifewebIR/4303?q=%23هشتگ_ماهانه">Lifeweb’s monthly report ↗</a>
        </div>
      </section>

      <Reflections />

      <section className={movement.voices}>
        <div className={styles.copy}>
          <div className="eyebrow">Selected posts · August 2020</div>
          <h2>Voices from <em>#LiveLikeAli</em></h2>
          <p>Three posts from the campaign, summarized in English.</p>
          <ul>
            {posts.map(post => (
              <li key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <div>
                  <a href={`https://x.com/${post.author}/status/${post.id}`}>@{post.author} on X ↗</a>
                  <a href={`https://t.me/masaf/${post.archive}`} aria-label={`Archive of ${post.title}`}>Archive ↗</a>
                </div>
              </li>
            ))}
          </ul>
          <a className={movement.link} href="https://x.com/search?q=%23LiveLikeAli&f=top">Explore top posts on X ↗</a>
        </div>
      </section>

      <Chapter id="scribe" label="Join the movement" title="Which story will you pass on?">
        <p>Think of one person who’s never heard of Ali. What would you want them to know about him?</p>
        <p>Choose a story above, read the source and tell it in your own language. Add a line about a choice it inspired you to make. Include the source so someone else can follow the story back to Ali.</p>
        <p>You can share it over dinner, send it to a friend or join the conversation with <strong>#LiveLikeAli</strong>.</p>
        <a className="explore" href="https://twitter.com/intent/tweet?hashtags=LiveLikeAli">Write a post on X ↗</a>
      </Chapter>
    </Story>
  );
}

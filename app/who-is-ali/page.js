import { Artwork, Chapter } from "../chapter";
import Link from "next/link";
import Story from "../story";
import styles from "../story.module.css";

export const metadata = {
  title: "Who Is Ali? | Live Like Ali",
  description: "Meet Imam Ali ibn Abi Talib through stories of courage, faith and fairness, from his childhood in Mecca to his years leading the Muslim community.",
};

const timeline = [
  ["Around 600", "Ali is born in Mecca, in present-day Saudi Arabia."],
  ["610", "Still a boy, he becomes one of the first Muslims."],
  ["622", "He leaves Mecca for Medina, following Muhammad."],
  ["632", "Muhammad dies in Medina."],
  ["656", "Ali becomes caliph, the leader of the Muslim community."],
  ["661", "Ali dies in Kufa, in present-day Iraq."],
];

export default function WhoIsAli() {
  return (
    <Story>
      <section className={styles.cover}>
        <Artwork name="cover-zulfiqar-v3" hero />
        <div className={styles.copy}>
          <div className="eyebrow">Imam Ali ibn Abi Talib</div>
          <h1>Who is <em>Ali?</em></h1>
          <p>Picture a man with the wealth of a nation in his care. Now picture him sitting down to mend his own sandals.</p>
          <p>That was Ali. Fourteen centuries later, the choices he made still invite us to think about our own.</p>
          <a className="explore" href="#life">Meet Ali ↓</a>
        </div>
      </section>

      <Chapter id="life" label="His life" title="Growing up in Mecca">
        <p>Ali grew up in the home of his older cousin Muhammad, the prophet of Islam. He was still young when Muhammad began teaching people to worship one God. Ali believed in him from the start.</p>
        <p>He became one of Muhammad’s closest companions and later married his daughter, Fatima. Years later, Ali would lead the Muslim community through a time of deep division and civil war.</p>
        <p>Muslims around the world hold Ali dear. Shia Muslims look to him as their first Imam, a spiritual guide chosen by God. Sunni Muslims honor him as the fourth caliph to lead the community after Muhammad.</p>
        <ol className={styles.timeline} aria-label="Ali’s life in dates, Common Era">
          {timeline.map(([date, event]) => <li key={date}><strong>{date}</strong>{event}</li>)}
        </ol>
      </Chapter>

      <Chapter id="courage" label="Courage" title="The night Ali stayed behind">
        <p>One night in Mecca, a group of men planned to kill Muhammad in his home. He needed time to slip away to Medina without anyone realizing he was gone.</p>
        <p>Ali offered to sleep in Muhammad’s bed. He knew the men coming for his cousin might kill him instead.</p>
        <p>He was barely twenty. That night, the bravest thing he could do was stay right where he was.</p>
      </Chapter>

      <Chapter id="justice" label="Justice" title="A borrowed necklace">
        <p>When Ali was caliph, his daughter borrowed a pearl necklace from the public treasury. She meant to give it back.</p>
        <p>When Ali found out, he called both his daughter and the keeper of the treasury to account. Being his daughter gave her no special claim to something that belonged to everyone.</p>
        <p>He applied the same principle when sharing public funds. He gave Muslims equal shares, whatever their family background or ethnic origin.</p>
      </Chapter>

      <Chapter id="leadership" label="Leadership" title="What’s an old sandal worth?">
        <p>One day, a friend named Ibn Abbas found Ali stitching a worn sandal. Ali asked him how much he thought it was worth.</p>
        <p>Nothing, his friend replied.</p>
        <p>Ali told him he’d gladly take that worthless sandal over the chance to rule, unless being in power meant he could stand up for someone’s rights or put a stop to injustice.</p>
      </Chapter>

      <Chapter id="humanity" label="Humanity" title="A letter to a governor">
        <p>When Ali chose Malik al-Ashtar to govern Egypt, he wrote him a letter. People of many faiths would be in Malik’s care. Ali asked him to make room in his heart for every one of them.</p>
        <blockquote>“People are of two kinds. They are either your brothers in faith or your equals in humanity.”</blockquote>
        <cite>Nahj al-Balagha, Letter 53</cite>
      </Chapter>

      <Chapter id="home" label="At home" title="The life Ali shared with Fatima">
        <p>Ali worked the soil, planted date palms and watered them himself. He supported his family with his earnings and used some of what he earned to free people from slavery.</p>
        <p>At home, he and Fatima shared the chores. In one tender memory, Ali described how simply looking at her made him forget his worries.</p>
      </Chapter>

      <Chapter id="faith" label="Faith" title="When no one is watching">
        <p>As a boy, Ali prayed beside Muhammad. Prayer stayed at the heart of his life, even when the demands of leadership left him little time to himself.</p>
        <p>For Ali, God knew the reasons behind every choice. It’s a thought that brings a simple question to mind. Would I still do this kindness if no one ever knew?</p>
      </Chapter>

      <Chapter id="wisdom" label="Wisdom" title="Questions we still ask">
        <p>People remembered Ali’s words and passed them on. Centuries later, a scholar named al-Sharif al-Radi gathered many of the sermons, letters and sayings attributed to Ali into a book called <i>Nahj al-Balagha</i>, or <i>The Path of Eloquence</i>.</p>
        <p>Open it today and you’ll find questions that feel familiar.</p>
        <ul className={styles.questions}>
          <li>How do I use power without hurting others?</li>
          <li>How can I see my own faults more clearly?</li>
          <li>What do leaders owe the people they serve?</li>
          <li>What makes a life meaningful?</li>
        </ul>
      </Chapter>

      <Chapter id="kufa" label="His final days" title="At dawn in Kufa">
        <p>In 661, Ali was attacked during morning prayers at the mosque in Kufa. He died of his wounds two days later. He was in his early sixties and had led the Muslim community for less than five years.</p>
        <p>He was buried in Najaf, in what is now Iraq. Today, his shrine is one of the most sacred places Shia Muslims visit on pilgrimage.</p>
      </Chapter>

      <section className={styles.end}>
        <Artwork name="legacy" />
        <div className={styles.copy}>
          <div className="eyebrow">His legacy</div>
          <h2>What would it mean to live like Ali today?</h2>
          <p>Maybe it starts at work, when a friend asks you to bend the rules. Maybe it’s at the dinner table, when someone says something you disagree with and you give them time to explain.</p>
          <p>Or maybe you’ve noticed a neighbor who’s struggling. What’s one thing you could do for them today?</p>
          <Link className="explore" href="/">Explore more stories →</Link>
        </div>
      </section>
    </Story>
  );
}

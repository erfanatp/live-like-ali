import Image from "next/image";
import Link from "next/link";
import styles from "./timeline.module.css";

const events = [
  {
    date: "c. 600", title: "Birth in Mecca", image: "life",
    text: "Ali ibn Abi Talib was born in Mecca. As a child, he went to live with his older cousin Muhammad, the future prophet of Islam.",
  },
  {
    date: "610", title: "First steps in faith", image: "faith",
    text: "When Muhammad began teaching people to worship one God, Ali was still a boy. He was among the first to believe, praying beside his cousin.",
  },
  {
    date: "622", title: "The night of migration", image: "courage",
    text: "As Muhammad slipped away from Mecca, Ali slept in his bed to give him time to escape. Soon afterward, Ali joined him in Medina.",
  },
  {
    date: "632", title: "Ghadir Khumm", image: "ghadir",
    text: "Returning from his final pilgrimage, Muhammad stopped at Ghadir Khumm to speak to the travelers about Ali. Shia Muslims commemorate this as the day he named Ali his successor.",
  },
  {
    date: "656", title: "The caliphate", image: "leadership",
    text: "Ali became the fourth caliph at a time of deep division. Even with the public treasury in his care, he lived simply and mended his own sandals.",
  },
  {
    date: "661", title: "His final days in Kufa", image: "kufa",
    text: "Ali was attacked during morning prayers in Kufa. He died two days later and was buried in Najaf, in present-day Iraq.",
  },
  {
    date: "Today", title: "A living legacy", image: "movement",
    text: "Across languages and generations, people share stories of Ali’s kindness. Some carry those stories forward by quietly bringing food to a neighbor in need.",
  },
];

export default function Timeline() {
  return (
    <section className={styles.timeline} id="timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title">A Life <em>in Time</em></h2>
      <div className={styles.years} role="group" aria-label="Jump to a milestone">
        {events.map(event => (
          <a key={event.image} href={`#time-${event.image}`} aria-label={`${event.date}, ${event.title}`}>
            {event.date}
          </a>
        ))}
      </div>
      <ol aria-label="Ali’s life and legacy, Common Era">
        {events.map(event => (
          <li key={event.image} id={`time-${event.image}`} tabIndex={-1}>
            <div className={styles.art}>
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/img/ali/${event.image}.webp`} alt="" fill
                sizes="(max-width: 760px) 82vw, (max-width: 1500px) 36vw, 540px" />
            </div>
            <div className={styles.copy}>
              <div className={styles.date}>{event.date}</div>
              <h3>{event.title}</h3>
              <p>{event.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/who-is-ali" className={styles.more}>Explore Ali’s life <span aria-hidden="true">→</span></Link>
    </section>
  );
}

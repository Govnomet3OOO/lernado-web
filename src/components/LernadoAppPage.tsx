import Image from "next/image";

import { products } from "../lib/products";
import { ShotCarousel } from "./ShotCarousel";

const practice = [
  {
    value: "A1–C2",
    title: "Words for your level",
    detail: "Explore dictionaries for everyday English, work and exam prep, or collect your own words in a personal list.",
  },
  {
    value: "8",
    title: "Translation languages",
    detail: "Get translations, hints and explanations in your language while you practise writing in English.",
  },
  {
    value: "1–50",
    title: "Words per day",
    detail: "Choose a daily goal that fits your schedule. Spaced repetition brings words back when they’re due for review.",
  },
];

function PlayBadge() {
  return (
    <a href={products.lernado.googlePlayHref} className="play-badge">
      <Image src="/brand/google-play-badge.png" alt="Get Lernado on Google Play" width={646} height={250} />
    </a>
  );
}

export function LernadoAppPage() {
  return (
    <div className="release-page">
      <section className="site-width release-hero" aria-labelledby="release-title">
        <div className="hero-copy">
          <p className="release-kicker">English vocabulary for Android</p>
          <h1 id="release-title">From flashcards<br />to <em>conversation.</em></h1>
          <p className="hero-intro">
            Learn a new English word, hear how it sounds, then try it in a sentence of your own.
            Lernado gives you feedback and a short dialogue to practise with.
          </p>
          <PlayBadge />
        </div>
        <ShotCarousel />
      </section>

      <section id="inside" className="practice-section" aria-labelledby="practice-title">
        <div className="site-width">
          <h2 id="practice-title">Inside Lernado</h2>
          <dl className="practice-grid">
            {practice.map(({ value, title, detail }) => (
              <div key={title} className="practice-item">
                <dt><span className="practice-value">{value}</span>{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="site-width download-section" aria-labelledby="download-title">
        <Image src="/lernado-icon.png" alt="" width={64} height={64} className="size-16 rounded-2xl" />
        <div className="download-copy">
          <h2 id="download-title">Get Lernado for Android</h2>
          <p>Choose your first word and put it to use today.</p>
        </div>
        <PlayBadge />
      </section>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const shots = [
  {
    src: "/lernado/word-card.png",
    title: "Word cards",
    alt: "The word cover with its pronunciation, verb forms, definition and an example.",
  },
  {
    src: "/lernado/sentence.png",
    title: "Sentence feedback",
    alt: "Feedback on a learner’s sentence using cover, with a suggested correction.",
  },
  {
    src: "/lernado/dialogue.png",
    title: "Mini-dialogues",
    alt: "A short conversation asking the learner to use notify in a reply.",
  },
  {
    src: "/lernado/dictionaries.png",
    title: "Dictionaries",
    alt: "Personal dictionaries alongside the Essential Verbs and Everyday Action Verbs lists.",
  },
  {
    src: "/lernado/learning-modes.png",
    title: "Daily practice",
    alt: "New words, due reviews and mixed practice for the Small Talk dictionary.",
  },
] as const;

export function ShotCarousel() {
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const shot = shots[index];
  const next = shots[(index + 1) % shots.length];

  function move(direction: number) {
    setIndex((current) => (current + direction + shots.length) % shots.length);
  }

  return (
    <section className="screen-gallery" aria-label="App screenshots" aria-roledescription="carousel">
      <div
        className="screen-stage"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          pointerStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (!event.isPrimary || pointerStart.current === null) return;
          const distance = event.clientX - pointerStart.current;
          pointerStart.current = null;
          if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
        }}
        onPointerCancel={() => { pointerStart.current = null; }}
      >
        <Image src={next.src} alt="" width={545} height={1024} draggable={false} className="screen-back" />
        <Image src={shot.src} alt={shot.alt} width={545} height={1024} loading="eager" draggable={false} className="screen-front" />
      </div>
      <div className="screen-caption">
        <p aria-live="polite" aria-atomic="true">
          <span className="screen-count">{index + 1} / {shots.length}</span>
          {shot.title}
        </p>
        <div className="flex gap-1">
          <ScreenButton previous onClick={() => move(-1)} />
          <ScreenButton onClick={() => move(1)} />
        </div>
      </div>
    </section>
  );
}

function ScreenButton({ previous = false, onClick }: { previous?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={previous ? "Previous screenshot" : "Next screenshot"} onClick={onClick} className="screen-button">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d={previous ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

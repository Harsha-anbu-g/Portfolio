import { useEffect, useState } from "react";
import profile from "../data/profile";
import { newTab } from "../lib/links";
import { prefersReducedMotion } from "../lib/motion";
import ContactLinks from "./ui/ContactLinks";

const GREETINGS = [
  { text: "Hello!", lang: "en" },
  { text: "Bonjour!", lang: "fr" },
  { text: "வணக்கம்!", lang: "ta" },
];
const GREETING_MS = 1600;

const [firstName, ...otherNames] = profile.name.split(" ");

/* Says hello in three languages, once, and comes to rest on the first. */
function Greeting() {
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (turn >= GREETINGS.length || prefersReducedMotion()) return undefined;
    const timer = setTimeout(() => setTurn(turn + 1), GREETING_MS);
    return () => clearTimeout(timer);
  }, [turn]);

  const { text, lang } = GREETINGS[turn % GREETINGS.length];
  return (
    <p className="hero-greeting">
      <span key={turn} lang={lang}>{text}</span>
    </p>
  );
}

const HeroPhoto = () => (
  <picture className="hero-photo">
    <source media="(max-width: 53.6875em)" srcSet="/harsha-photo-900.webp" width={900} height={600} />
    <img src={profile.photo} alt={profile.name} width={1536} height={1024} fetchPriority="high" />
  </picture>
);

export default function Hero() {
  return (
    <section id="home" className="hero on-dark">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Greeting />
          <h1>
            I'm <em>{firstName}</em>
            <br />
            {otherNames.join(" ")}
          </h1>
          <p className="hero-role">
            {profile.title} · Founder of{" "}
            <a href={profile.founderOf.url} {...newTab}>{profile.founderOf.name}</a>
          </p>
          <p className="hero-degree">{profile.degree}</p>
          <p className="hero-status">Open to opportunities</p>

          <div className="btn-row hero-actions">
            <a href="#featured" className="btn btn-cream">View Projects</a>
            <a href="#contact" className="btn btn-line">Contact Me</a>
          </div>

          <ContactLinks className="hero-links" />
        </div>
      </div>
      <HeroPhoto />
    </section>
  );
}

import profile from "../data/profile";
import { phoneHref } from "../lib/contact";
import { handleOf, newTab } from "../lib/links";
import { markTerms } from "../lib/text";
import Fold from "./ui/Fold";
import SectionHead from "./ui/SectionHead";

const [opening, ...story] = profile.about;
const employers = profile.experience.map((job) => job.company);
const { email, phone, linkedin } = profile.contact;

/* Phones start with the opening and this much of the story. */
const SHOWN_ON_PHONES = 1;

/* The company names stand out, so a skim still finds who, where and what. */
const StoryParagraph = ({ text, isExtra }) => (
  <p className={isExtra ? "fold-extra" : undefined}>
    {markTerms(text, employers).map((part, index) =>
      part.strong ? <strong key={index}>{part.text}</strong> : part.text
    )}
  </p>
);

/* If the address has to break, it breaks before the @. */
const [mailbox, mailHost] = email.split("@");
const FACTS = [
  { label: "Location", value: "Canada" },
  { label: "Status", value: "Open to work" },
  { label: "Email", value: <>{mailbox}<wbr />@{mailHost}</>, href: `mailto:${email}` },
  { label: "Phone", value: phone, href: phoneHref(phone) },
  { label: "LinkedIn", value: handleOf(linkedin), href: linkedin, isExternal: true },
];

const Facts = () => (
  <dl className="about-facts">
    {FACTS.map(({ label, value, href, isExternal }) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{href ? <a href={href} {...(isExternal ? newTab : {})}>{value}</a> : value}</dd>
      </div>
    ))}
  </dl>
);

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead title="About Me" />
        <p className="about-opening">{opening}</p>
        <div className="rail about">
          <div className="about-side">
            <img
              src="/photo.webp"
              alt={profile.name}
              width={900}
              height={1006}
              loading="lazy"
              decoding="async"
            />
            <Facts />
          </div>
          <div className="about-text">
            <Fold moreLabel="Read more" subject="about Harsha">
              {story.map((paragraph, index) => (
                <StoryParagraph key={paragraph} text={paragraph} isExtra={index >= SHOWN_ON_PHONES} />
              ))}
            </Fold>
            <img
              className="about-banner"
              src="/profile-banner.webp"
              alt="Harshavardhan Anbuchezhian Gowri's profile banner"
              width={1400}
              height={467}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import profile from "../data/profile";
import { newTab } from "../lib/links";
import BookStack from "./beyond/BookStack";
import JournalPhoto from "./beyond/JournalPhoto";
import Icon from "./ui/Icon";
import SectionHead from "./ui/SectionHead";

const { reading, travel, fitness, sports, journaling, languages, funDetail, contentCreation } =
  profile.beyondCode;

/* "Fluent" once with its languages, instead of a coloured badge on every one. */
const LEVELS = ["Fluent", "Moderate", "Learning"];
const languagesByLevel = LEVELS.map((level) => [
  level,
  languages.filter((language) => language.level === level).map((language) => language.name),
]);

const Topic = ({ title, children }) => (
  <div className="topic">
    <h3>{title}</h3>
    {children}
  </div>
);

/* Named groups of short words: countries and places, levels and languages. */
const Groups = ({ entries }) => (
  <dl>
    {entries.map(([name, items]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>{items.join(", ")}</dd>
      </div>
    ))}
  </dl>
);

const Travel = () => (
  <Topic title="Travel">
    <p>{travel.intro}</p>
    <Groups entries={Object.entries(travel.places)} />
    <a href={profile.contact.instagram} className="text-link" {...newTab}>
      <Icon name="instagram" size={15} /> Travel moments on Instagram
    </a>
  </Topic>
);

const Sports = () => (
  <Topic title="Sports & Strategy">
    <p>{sports.items.join(" and ")}</p>
    <a href={sports.chessLink} className="text-link" {...newTab}>
      <Icon name="external" size={15} /> Chess.com Profile
    </a>
  </Topic>
);

const Closing = () => (
  <div className="beyond-closing">
    <p className="beyond-coffee">{funDetail}</p>
    <p>{contentCreation}</p>
    <a href={profile.contact.instagram} className="btn btn-line" {...newTab}>
      <Icon name="instagram" size={16} /> Connect on Instagram
    </a>
  </div>
);

export default function BeyondCode() {
  return (
    <section id="beyond-code" className="section on-alt">
      <div className="wrap">
        <SectionHead title="Beyond Code">
          The habits, interests and values that shape how I think and work.
        </SectionHead>
        <div className="beyond-lead">
          <Topic title="Reading">
            <p>{reading.intro}</p>
            <BookStack books={reading.books} />
            <p>{reading.note}</p>
          </Topic>
          <Topic title="Journaling & Habits">
            <p>{journaling.note}</p>
            {journaling.images.map((src) => (
              <JournalPhoto key={src} src={src} />
            ))}
          </Topic>
        </div>
        <div className="beyond-rest">
          <Travel />
          <Topic title="Fitness & Lifestyle">
            <p>{fitness.intro}</p>
            <p>{fitness.activities.join(", ")}</p>
            <p>{fitness.note}</p>
          </Topic>
          <Topic title="Languages">
            <Groups entries={languagesByLevel} />
          </Topic>
          <Sports />
        </div>
        <Closing />
      </div>
    </section>
  );
}

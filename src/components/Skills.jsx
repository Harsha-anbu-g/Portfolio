import profile from "../data/profile";
import SectionHead from "./ui/SectionHead";

const { coreSkills, skills } = profile;

/* Programming languages are what a recruiter looks for first, so that row leads. */
const isLanguages = (group) => group.category === "Languages";
const groups = [...skills.filter(isLanguages), ...skills.filter((group) => !isLanguages(group))];

const SkillRow = ({ title, items, isCoreRow = false }) => (
  <div className="rail skill-row">
    <h3>{title}</h3>
    <ul className={isCoreRow ? "skill-list skill-list-core" : "skill-list"}>
      {items.map((item) => (
        <li key={item} className={!isCoreRow && coreSkills.includes(item) ? "is-core" : undefined}>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className="section on-dark">
      <div className="wrap">
        <SectionHead title="My Skills" />
        <SkillRow title="Core skills" items={coreSkills} isCoreRow />
        {groups.map((group) => (
          <SkillRow key={group.category} title={group.category} items={group.items} />
        ))}
      </div>
    </section>
  );
}

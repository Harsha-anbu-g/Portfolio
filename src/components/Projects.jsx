import profile from "../data/profile";
import { newTab } from "../lib/links";
import BenchmarkChart from "./projects/BenchmarkChart";
import ProjectEntry from "./projects/ProjectEntry";
import Icon from "./ui/Icon";
import Phone from "./ui/Phone";
import SectionHead from "./ui/SectionHead";

const [towinly, quiz, face, reviews] = profile.projects;
/* Narrow frames show the first two. */
const TOWINLY_SCREENS = ["elder-checkin", "elder-ask-ai", "family-home"];

const TowinlyScreens = () => (
  <div className="project-phones">
    {TOWINLY_SCREENS.map((screen) => (
      <Phone key={screen} screen={screen} />
    ))}
  </div>
);

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead title="More Projects" />
        <div className="project-pair">
          <ProjectEntry project={towinly} media={<TowinlyScreens />} isFeatured isWide />
          <ProjectEntry project={quiz} />
        </div>
        <div className="project-pair">
          <ProjectEntry project={face} />
          <ProjectEntry project={reviews} media={<BenchmarkChart benchmark={reviews.benchmark} />} isWide />
        </div>
        <a href={profile.contact.github} className="btn btn-line" {...newTab}>
          View All on GitHub <Icon name="external" size={16} />
        </a>
      </div>
    </section>
  );
}

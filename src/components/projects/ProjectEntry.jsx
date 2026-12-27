import { Fragment } from "react";
import { hostOf, newTab } from "../../lib/links";
import { joinWithDots } from "../../lib/text";
import Icon from "../ui/Icon";

/* Browsers may end a line at a hyphen. A name like "Role-Based" reads better whole. */
const Title = ({ text }) => (
  <h3>
    {text.split(" ").map((word, index) => (
      <Fragment key={index}>
        {index > 0 && " "}
        {word.includes("-") ? <span className="nowrap">{word}</span> : word}
      </Fragment>
    ))}
  </h3>
);

const ProjectImage = ({ project }) => (
  <a className="project-image" href={project.live ?? project.github} {...newTab}>
    <img
      src={project.image.src}
      alt={project.image.alt}
      width={project.image.width}
      height={project.image.height}
      loading="lazy"
      decoding="async"
    />
    <span className="visually-hidden">Opens {project.live ? hostOf(project.live) : "GitHub"}</span>
  </a>
);

/* A live project shows its own address, which says more than the words "live website". */
const ProjectLinks = ({ project }) => (
  <div className="link-row">
    {project.live && (
      <a href={project.live} className="text-link" {...newTab}>
        <Icon name="globe" size={15} /> {hostOf(project.live)}
      </a>
    )}
    <a href={project.github} className="text-link" {...newTab}>
      <Icon name="github" size={16} /> GitHub
      <span className="visually-hidden"> code for {project.title}</span>
    </a>
    {project.instagram && (
      <a href={project.instagram} className="text-link" {...newTab}>
        <Icon name="instagram" size={15} /> Instagram
      </a>
    )}
    {project.linkedin && (
      <a href={project.linkedin} className="text-link" {...newTab}>
        <Icon name="linkedin" size={15} /> LinkedIn
      </a>
    )}
  </div>
);

const ProjectDetails = ({ title, details }) => (
  <details className="project-details">
    <summary>
      <Icon name="plus" size={16} />
      How it was built<span className="visually-hidden">: {title}</span>
    </summary>
    <ul>
      {details.map((detail) => (
        <li key={detail}>{detail}</li>
      ))}
    </ul>
  </details>
);

/* One project: a real picture of it, what it is, and the detail for whoever wants it.
   `media` replaces the picture, for projects better shown another way. */
export default function ProjectEntry({ project, media, isFeatured = false, isWide = false }) {
  const [summary, ...details] = project.bullets;

  return (
    <article className={isWide ? "project is-wide" : "project"}>
      <div className="project-media">{media ?? <ProjectImage project={project} />}</div>
      <div>
        {isFeatured && (
          <p className="chip">
            <span aria-hidden="true">★</span> Featured above
          </p>
        )}
        <Title text={project.title} />
        <p className="project-summary">{summary}</p>
        <p className="project-tech">
          <span className="visually-hidden">Built with </span>
          {joinWithDots(project.tech)}
        </p>
        <ProjectLinks project={project} />
        {details.length > 0 && <ProjectDetails title={project.title} details={details} />}
      </div>
    </article>
  );
}

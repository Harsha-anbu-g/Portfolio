import profile from "../data/profile";
import { newTab } from "../lib/links";
import { splitLead } from "../lib/text";
import Fold from "./ui/Fold";
import SectionHead from "./ui/SectionHead";
import SiteLinks from "./ui/SiteLinks";

/* Phones start with this many bullets per job. Wider screens and print show them all. */
const SHOWN_ON_PHONES = 2;

/* Resume bullets, word for word: the first half of each sentence is set darker. */
const BulletList = ({ bullets }) => (
  <ul className="job-bullets">
    {bullets.map((bullet, index) => {
      const { lead, rest } = splitLead(bullet);
      return (
        <li key={bullet} className={index < SHOWN_ON_PHONES ? undefined : "fold-extra"}>
          <span className="job-lead">{lead}</span>
          {rest}
        </li>
      );
    })}
  </ul>
);

function JobBullets({ company, bullets }) {
  const hiddenCount = bullets.length - SHOWN_ON_PHONES;
  if (hiddenCount <= 0) return <BulletList bullets={bullets} />;

  return (
    <Fold moreLabel={`Show ${hiddenCount} more`} subject={`about ${company}`}>
      <BulletList bullets={bullets} />
    </Fold>
  );
}

/* A name links to its website, except where the entry has its own row of links. */
const OrgName = ({ name, website }) =>
  website ? (
    <a href={website} className="org-link" {...newTab}>
      {name}
    </a>
  ) : (
    name
  );

/* Short facts: one dotted line on phones, stacked where they have a column. */
const Facts = ({ facts }) => (
  <p className="entry-facts">
    {facts.filter(Boolean).map((fact) => (
      <span key={fact}>{fact}</span>
    ))}
  </p>
);

const Job = ({ job }) => (
  <article className="rail entry">
    <header>
      {job.ownVenture && (
        <p className="chip">
          <span aria-hidden="true">★</span> Own product
        </p>
      )}
      <h4>{job.role}</h4>
      <p className="entry-org">
        <OrgName name={job.company} website={job.ownVenture ? null : job.website} />
      </p>
      <Facts facts={[job.period, job.location]} />
      {job.ownVenture && (
        <SiteLinks site={job.website} instagram={job.instagram} linkedin={job.linkedin} />
      )}
    </header>
    <JobBullets company={job.company} bullets={job.bullets} />
  </article>
);

const Education = () => (
  <div className="rail entry">
    <h3>Education</h3>
    <ul className="schools">
      {profile.education.map((item) => (
        <li key={item.degree}>
          <div>
            <h4>{item.degree}</h4>
            <p>
              <OrgName name={item.school} website={item.website} />, {item.location}
            </p>
          </div>
          <Facts facts={[item.period, ...item.detail.split(" · ")]} />
        </li>
      ))}
    </ul>
  </div>
);

const Certifications = () => (
  <div className="rail entry">
    <h3>Certifications</h3>
    <ul className="certificates">
      {profile.certifications.map((certificate) => (
        <li key={certificate.name}>
          <h4>{certificate.name}</h4>
          {certificate.badge && (
            <img src={certificate.badge} alt="" width={48} height={48} loading="lazy" decoding="async" />
          )}
        </li>
      ))}
    </ul>
  </div>
);

export default function Experience() {
  return (
    <section id="experience" className="section section-follows">
      <div className="wrap">
        <SectionHead title="Experience & Education" />
        <h3 className="visually-hidden">Work Experience</h3>
        {profile.experience.map((job) => (
          <Job key={job.company} job={job} />
        ))}
        <Education />
        <Certifications />
      </div>
    </section>
  );
}

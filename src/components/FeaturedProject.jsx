import profile from "../data/profile";
import { newTab } from "../lib/links";
import { joinWithDots } from "../lib/text";
import ProductStage from "./featured/ProductStage";
import TrustLadder from "./featured/TrustLadder";
import Icon from "./ui/Icon";
import SiteLinks from "./ui/SiteLinks";

const towinly = profile.projects[0];

/* Three ways to look deeper. The AI case study is part of this site, so it opens in place. */
const deeperLinks = [
  {
    icon: "diagram",
    title: "System Architecture",
    sub: "Interactive diagrams: request flow, database, trust engine and module maps",
    href: "/architecture.html",
    isExternal: true,
  },
  {
    icon: "play",
    title: "Watch the Walkthrough",
    sub: "12-minute demo on LinkedIn: the trust ladder, messaging and SOS flow in action",
    href: towinly.video,
    isExternal: true,
  },
  { icon: "sparkle", ...towinly.aiCaseStudy },
];

const FeaturedHead = () => (
  <header className="featured-head">
    <div>
      <p className="chip">
        <span aria-hidden="true">★</span> Featured Project
      </p>
      <h2>
        <img src="/towin-logo.png" alt="" width={64} height={64} />
        Towinly
      </h2>
      <p className="featured-tagline">Connecting Older People With Younger Helpers Nearby</p>
    </div>
    <div>
      <p className="featured-overview">{towinly.bullets[0]}</p>
      <div className="btn-row">
        <a href={towinly.live} className="btn btn-ink" {...newTab}>
          Open Live Website <Icon name="external" size={16} />
        </a>
        <a href={towinly.github} className="btn btn-line" {...newTab}>
          <Icon name="github" /> Web Source
        </a>
        <a href={towinly.appGithub} className="btn btn-line" {...newTab}>
          <Icon name="github" /> iOS App Source
        </a>
      </div>
      <SiteLinks site={towinly.live} instagram={towinly.instagram} linkedin={towinly.linkedin} />
    </div>
  </header>
);

const Numbers = () => (
  <div className="numbers">
    <dl>
      {towinly.metrics.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
        </div>
      ))}
    </dl>
    <p>{towinly.metricsNote}</p>
    <p className="tech-line">
      <span className="visually-hidden">Built with </span>
      {joinWithDots(towinly.tech)}
    </p>
  </div>
);

/* Owner's rule: this card sits under the numbers and is the ink-filled one. */
const WhyTowinly = () => (
  <a href={towinly.whyTowinly.href} className="why">
    <Icon name="book" size={30} />
    <span>
      <strong>{towinly.whyTowinly.title}</strong>
      <span>{towinly.whyTowinly.sub}</span>
    </span>
    <Icon name="arrowRight" size={24} className="why-arrow" />
  </a>
);

export default function FeaturedProject() {
  return (
    <section id="featured" className="section on-alt">
      <div className="wrap">
        <FeaturedHead />
        <ProductStage project={towinly} />
        <TrustLadder />
        <Numbers />
        <WhyTowinly />
        <ul className="deeper">
          {deeperLinks.map(({ icon, title, sub, href, isExternal }) => (
            <li key={title}>
              <a href={href} {...(isExternal ? newTab : {})}>
                <Icon name={icon} size={24} />
                <strong>{title}</strong>
                <span>{sub}</span>
                <Icon name={isExternal ? "external" : "arrowRight"} size={18} className="deeper-arrow" />
              </a>
            </li>
          ))}
        </ul>
        <p className="featured-more">
          <a href="#projects" className="text-link">
            More Projects <Icon name="arrowDown" size={16} />
          </a>
        </p>
      </div>
    </section>
  );
}

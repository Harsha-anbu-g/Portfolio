import profile from "../data/profile";
import { phoneHref } from "../lib/contact";
import { handleOf, newTab } from "../lib/links";
import ContactForm from "./contact/ContactForm";
import CopyButton from "./ui/CopyButton";
import Icon from "./ui/Icon";
import SectionHead from "./ui/SectionHead";

const { email, phone, linkedin, github, instagram } = profile.contact;

const CHANNELS = [
  { icon: "phone", label: "Phone", text: phone, href: phoneHref(phone) },
  { icon: "linkedin", label: "LinkedIn", text: handleOf(linkedin), href: linkedin, isExternal: true },
  { icon: "github", label: "GitHub", text: handleOf(github), href: github, isExternal: true },
  { icon: "instagram", label: "Instagram", text: handleOf(instagram), href: instagram, isExternal: true },
];

const Channels = () => (
  <dl className="channels">
    {CHANNELS.map(({ icon, label, text, href, isExternal }) => (
      <div key={label}>
        <dt>
          <Icon name={icon} size={17} /> {label}
        </dt>
        <dd>
          <a href={href} {...(isExternal ? newTab : {})}>{text}</a>
        </dd>
      </div>
    ))}
    <div>
      <dt>
        <Icon name="pin" size={17} /> Location
      </dt>
      <dd>Canada</dd>
    </div>
  </dl>
);

export default function Contact() {
  return (
    <section id="contact" className="section on-dark">
      <div className="wrap">
        <SectionHead title="Get In Touch">
          I'm open to full-time and part-time opportunities in software engineering. Whether it's a quick
          question or a project idea, feel free to reach out.
        </SectionHead>
        <div className="contact-grid">
          <div>
            <h3 className="visually-hidden">Contact details</h3>
            <div className="contact-email">
              <a href={`mailto:${email}`}>{email}</a>
              <CopyButton text={email} label="Copy email" />
            </div>
            <Channels />
          </div>
          <ContactForm to={email} />
        </div>
      </div>
    </section>
  );
}

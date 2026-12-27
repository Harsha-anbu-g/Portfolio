import profile from "../../data/profile";
import { phoneHref } from "../../lib/contact";
import { newTab } from "../../lib/links";
import Icon from "./Icon";

const { email, phone, linkedin, github, instagram } = profile.contact;

const LINKS = [
  { icon: "linkedin", label: "LinkedIn", href: linkedin, isExternal: true },
  { icon: "github", label: "GitHub", href: github, isExternal: true },
  { icon: "mail", label: "Email", href: `mailto:${email}` },
  { icon: "instagram", label: "Instagram", href: instagram, isExternal: true },
  { icon: "phone", label: "Phone", href: phoneHref(phone) },
];

/* The five ways to reach Harsha, as a row of icons. The hero and the footer share it. */
export default function ContactLinks({ className = "" }) {
  return (
    <ul className={`icon-links ${className}`.trim()}>
      {LINKS.map(({ icon, label, href, isExternal }) => (
        <li key={label}>
          <a href={href} aria-label={label} {...(isExternal ? newTab : {})}>
            <Icon name={icon} size={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}

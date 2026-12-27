import { hostOf, newTab } from "../../lib/links";
import Icon from "./Icon";

/* A product's own address with its accounts beside it, all as readable text. Where the
   three do not fit on one line, the address takes the first and the accounts the next. */
export default function SiteLinks({ site, instagram, linkedin }) {
  return (
    <div className="site-links">
      <div>
        <a href={site} className="text-link" {...newTab}>
          <Icon name="globe" size={15} /> {hostOf(site)}
        </a>
        <a href={instagram} className="text-link" {...newTab}>
          <Icon name="instagram" size={15} /> Instagram
        </a>
        <a href={linkedin} className="text-link" {...newTab}>
          <Icon name="linkedin" size={15} /> LinkedIn
        </a>
      </div>
    </div>
  );
}

import { hostOf, newTab } from "../../lib/links";
import Icon from "./Icon";

/* A project's own address, as readable text. */
export default function SiteLinks({ site }) {
  return (
    <p className="site-links">
      <a href={site} className="text-link" {...newTab}>
        <Icon name="globe" size={15} /> {hostOf(site)}
      </a>
    </p>
  );
}

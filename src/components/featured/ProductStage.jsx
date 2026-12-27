import { hostOf, newTab } from "../../lib/links";
import Phone from "../ui/Phone";

const PHONE_SCREENS = ["elder-trust", "helper-ladder-open"];

/* The product itself: the live website beside the iPhone app. The website picture loads
   with the page, after everything above it, so its frame is never empty on arrival. */
export default function ProductStage({ project }) {
  const { live, image } = project;
  const domain = hostOf(live);

  return (
    <div className="stage">
      <figure>
        <a className="browser" href={live} aria-label={`Open ${domain}`} {...newTab}>
          <span className="browser-bar" aria-hidden="true">
            <span className="browser-address">{domain}</span>
          </span>
          <picture>
            <source
              media="(max-width: 38.6875em)"
              srcSet={image.phone.src}
              width={image.phone.width}
              height={image.phone.height}
            />
            <img
              src={image.src}
              alt="The Towinly home page: Grandparents and Young Helpers, connected by trust."
              width={image.width}
              height={image.height}
              fetchPriority="low"
              decoding="async"
            />
          </picture>
        </a>
        <figcaption>The website opens on laptops and phones, in English, French and Tamil.</figcaption>
      </figure>

      <figure>
        <div className="stage-phones">
          {PHONE_SCREENS.map((screen) => (
            <Phone key={screen} screen={screen} />
          ))}
        </div>
        <figcaption>The iPhone app, in TestFlight and in Apple's review.</figcaption>
      </figure>
    </div>
  );
}

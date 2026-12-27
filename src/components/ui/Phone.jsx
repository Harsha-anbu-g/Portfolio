import { shot } from "../../data/towinly/screenshots";

/* One iPhone screen from the Towinly app, with the alt text the Towinly page uses. */
export default function Phone({ screen }) {
  const { file, w, h, alt } = shot(screen);
  return (
    <span className="phone">
      <img src={`/towinly/shots/${file}.webp`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </span>
  );
}

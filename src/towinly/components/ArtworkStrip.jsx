import { ONLINE_ROW } from "../../data/towinly/artworks";

/* The story artworks in a grid. */
export default function ArtworkStrip() {
  return (
    <ul className="online-row">
      {ONLINE_ROW.map((art, i) => (
        <li key={art.post} style={{ "--i": i }}>
          <img src={`/towinly/social/${art.file}.webp`} width={art.w} height={art.h} alt={art.title} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}

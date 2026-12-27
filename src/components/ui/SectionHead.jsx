/* The heading every section shares, with an optional line under it. */
export default function SectionHead({ title, children }) {
  return (
    <header className="section-head">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
}

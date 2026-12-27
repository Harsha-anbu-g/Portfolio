import ContactLinks from "./ui/ContactLinks";

export default function Footer() {
  return (
    <footer className="on-dark">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">
            Harsha<span aria-hidden="true">.</span>
          </p>
          <p className="footer-about">
            Software Engineer based in Canada. Building reliable and scalable web applications with Java,
            Python, and React.
          </p>
        </div>
        <ContactLinks />
        <p className="footer-rights">
          &copy; {new Date().getFullYear()} Harshavardhan Anbuchezhian Gowri. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

const LINKS = [
  { href: "#timeline", label: "Timeline" },
  { href: "#pipeline-story", label: "How it's built" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#now", label: "Now" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  return (
    <nav className="nav">
      <a href="#" className="nav-brand">
        MR
      </a>
      <div className="nav-links">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <span className="nav-kbd" title="Open command palette">
          <kbd>&#8984;K</kbd>
        </span>
      </div>
    </nav>
  );
}

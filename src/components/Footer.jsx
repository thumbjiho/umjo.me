const footerLinks = [
  { href: "https://github.com/thumbjiho", label: "GitHub" },
  { href: "https://x.com/umgiorgio", label: "X (Twitter)" },
  { href: "https://youtube.com/@엄조조", label: "YouTube" },
  {
    href: "https://www.linkedin.com/in/jiho-um-301a7b1b3/",
    label: "LinkedIn",
  },
  { href: "mailto:thumbjiho@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="mt-16 pt-6 border-t border-rule">
      <div className="flex gap-1 flex-wrap -ml-4">
      {footerLinks.map(({ href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="sd-btn is-ghost is-s no-underline"
        >
          {label}
        </a>
      ))}
      </div>
    </footer>
  );
}

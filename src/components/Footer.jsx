import { DownArrow, OutArrow } from "./Arrow";

const footerLinks = [
  // CV 는 강조색(썸네일이 타오를 때의 주홍)으로 눈에 띄게 둔다. 내려받는 파일이라 아래 화살표, 나머지는 바깥 링크라 오른쪽 위 화살표
  { href: "/cv.pdf", label: "CV", accent: true, download: true },
  { href: "https://github.com/thumbjiho", label: "GitHub" },
  { href: "https://x.com/umgiorgio", label: "X (Twitter)" },
  { href: "https://youtube.com/@엄조조", label: "YouTube" },
  {
    href: "https://www.linkedin.com/in/jiho-um-301a7b1b3/",
    label: "LinkedIn",
  },
  { href: "mailto:thumbjiho@gmail.com", label: "Email" },
];

// 밑줄과 화살표는 평소엔 숨기고, 올려놓거나 키보드로 고를 때만 보인다
const arrowHidden = "!opacity-0 group-hover:!opacity-100 group-focus-visible:!opacity-100";

export default function Footer() {
  return (
    <footer className="mt-16 pt-6 border-t border-rule">
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem]">
        {footerLinks.map(({ href, label, accent, download }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group underline decoration-1 underline-offset-[5px] transition-colors ${
              accent
                ? "text-[#ff4f1f] decoration-transparent hover:decoration-[#ff4f1f]"
                : "text-fg-dim decoration-transparent hover:text-fg hover:decoration-fg"
            }`}
          >
            {label}
            {download ? (
              <DownArrow className={`${arrowHidden} ${accent ? "!text-current" : ""}`} />
            ) : (
              <OutArrow className={`${arrowHidden} ${accent ? "!text-current" : ""}`} />
            )}
          </a>
        ))}
      </div>
    </footer>
  );
}

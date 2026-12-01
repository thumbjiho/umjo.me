import { Link } from "react-router-dom";
import { Icon } from "sourdonut/react";

export default function PostLayout({ title, date, children }) {
  return (
    <article>
      <header className="mb-10">
        <h1 className="site-title mb-3">
          {title}
        </h1>
        <time className="text-[length:var(--text-2)] text-fg-faint tabular-nums">{date}</time>
      </header>

      <div className="blog-content">
        {children}
      </div>

      <Link
        to="/writing"
        className="sd-btn is-ghost is-s mt-12 -ml-4 no-underline"
      >
        <Icon name="back" />
        블로그
      </Link>
    </article>
  );
}

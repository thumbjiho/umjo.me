import { Link } from "react-router-dom";

// more: { to, label } 를 주면 제목 줄 오른쪽에 "전체보기" 같은 링크를 단다
export default function Section({ title, more, children }) {
  return (
    <section className="mb-14">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="site-label">{title}</h2>
        {more && (
          <Link to={more.to} className="site-label no-underline transition-colors hover:text-fg">
            {more.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

import { Link, useParams } from "react-router-dom";
import PostLayout from "../../components/PostLayout";
import { findPost } from "../../data/posts";
import { projects } from "../../data/projects";

// 본문(body)을 데이터로 가진 글을 그리는 공통 페이지. 따로 만든 글 페이지는 App.jsx 에서 먼저 잡힌다
export default function PostPage() {
  const { slug } = useParams();
  const post = findPost(slug);

  if (!post?.body) {
    return (
      <>
        <h1 className="site-title mb-5">글을 찾을 수 없습니다</h1>
        <Link to="/writing" className="sd-link">블로그 전체 보기</Link>
      </>
    );
  }

  // 이 글을 관련 글로 둔 프로젝트
  const related = projects.filter((p) => p.posts?.includes(slug));

  return (
    <PostLayout title={post.title} date={post.date}>
      {post.body.map((block, i) =>
        block.startsWith("## ") ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>
      )}
      {related.length > 0 && (
        <p className="!mt-10 text-[length:var(--text-3)] text-fg-dim">
          관련 프로젝트{" "}
          {related.map((p, i) => (
            <span key={p.slug}>
              {i > 0 && ", "}
              <Link to={`/projects/${p.slug}`} className="text-fg underline decoration-fg-faint underline-offset-[5px] hover:decoration-fg">
                {p.title}
              </Link>
            </span>
          ))}
        </p>
      )}
    </PostLayout>
  );
}

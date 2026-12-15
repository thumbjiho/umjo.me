import { Link, useNavigate, useParams } from "react-router-dom";
import { VT_MEDIA, VT_TITLE, closeProject, isPlainClick } from "../lib/projectTransition";
import { Icon } from "sourdonut/react";
import Section from "../components/Section";
import { OutArrow, DownArrow } from "../components/Arrow";
import ItemList from "../components/ItemList";
import { projects } from "../data/projects";
import { projectBodies } from "../data/projectBodies";
import { postItems, postsBySlugs } from "../data/posts";

// 링크 종류별 기본 이름. 내려받는 링크는 아래 화살표, 나머지는 바깥으로 나가는 화살표
const LINK_TYPES = {
  web: { label: "웹사이트" },
  appstore: { label: "App Store" },
  mac: { label: "Mac 앱 다운로드", download: true },
  github: { label: "GitHub" },
};

// 링크 종류로 플랫폼 이름을 정한다 (정보 표의 "플랫폼" 줄)
const PLATFORM = { web: "웹", appstore: "iOS", mac: "macOS" };

function InfoRow({ label, children }) {
  return (
    // 줄 사이에만 구분선. 맨 위와 맨 아래에는 선이 없다
    <div className="flex items-baseline justify-between gap-6 border-b border-rule py-3.5 first:pt-0 last:border-b-0">
      <dt className="site-label">{label}</dt>
      <dd className="text-right text-fg">{children}</dd>
    </div>
  );
}

function ProjectLinks({ links = [] }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map(({ type, href, label }) => {
        const t = LINK_TYPES[type] || { label: type };
        const download = !!t.download;
        return (
          <a
            key={href}
            href={href}
            {...(download ? { download: "" } : { target: "_blank", rel: "noopener noreferrer" })}
            className="group text-fg underline decoration-fg-faint decoration-1 underline-offset-[5px] transition-colors hover:decoration-fg"
          >
            {label || t.label}
            {download ? <DownArrow /> : <OutArrow />}
          </a>
        );
      })}
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <>
        <h1 className="site-title mb-5">프로젝트를 찾을 수 없습니다</h1>
        <Link to="/projects" className="sd-link">프로젝트 전체 보기</Link>
      </>
    );
  }

  const related = postsBySlugs(project.posts);
  const body = projectBodies[project.slug] || [];
  const platforms = [...new Set((project.links || []).map((l) => PLATFORM[l.type]).filter(Boolean))];

  return (
    <article>
      {/* 히어로: 사이트 폭을 벗어나 화면 가로를 꽉 채운다. 아래쪽을 어둡게 깔고 그 위에 제목 */}
      <header className="relative left-1/2 -mt-6 mb-14 w-screen -translate-x-1/2 overflow-hidden bg-black max-sm:-mt-4 max-sm:mb-10">
        <div style={{ viewTransitionName: VT_MEDIA }} className="relative h-[min(72vh,760px)] min-h-[380px] max-sm:h-[56vh] max-sm:min-h-[320px]">
          <img
            src={project.hero || project.image}
            alt={`${project.title} 미리보기`}
            className={`absolute inset-0 h-full w-full object-cover ${project.imagePosition || "object-center"}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,.78) 0%, rgba(0,0,0,.35) 38%, rgba(0,0,0,0) 65%)" }}
          />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-site px-6 pb-12 lg:max-w-site-wide max-sm:px-5 max-sm:pb-8">
              {/* 프로젝트 목록으로 돌아가기. 제목 위, 이미지 위에 얹혀 흰 글자로.
                  평소엔 바탕이 투명하지만 누르는 영역은 알약 크기 그대로이고, 호버하면 알약 바탕이 드러난다.
                  글자는 음수 여백으로 제목 왼쪽 끝과 맞춘다 */}
              <Link
                to="/projects"
                onClick={(e) => {
                  if (!isPlainClick(e)) return;
                  e.preventDefault();
                  closeProject(navigate, "/projects", project.slug);
                }}
                className="-ml-3.5 mb-4 flex min-h-[40px] w-fit items-center gap-1.5 rounded-full px-3.5 text-[length:var(--text-3)] text-white/70 no-underline transition-colors hover:bg-white/15 hover:text-white hover:backdrop-blur-md focus-visible:bg-white/15 focus-visible:text-white"
              >
                <Icon name="back" />
                프로젝트
              </Link>
              <h1 style={{ viewTransitionName: VT_TITLE }} className="mb-4 w-fit text-[clamp(2.2rem,1.2rem+3.6vw,4.6rem)] font-medium leading-[1.05] tracking-[-0.025em] text-white [word-break:keep-all]">
                {project.title}
              </h1>
              <p className="max-w-[48ch] text-[length:var(--text-3)] text-white/75">{project.description}</p>
            </div>
          </div>
        </div>
      </header>

      {/* 본문 왼쪽, 링크와 정보 표 오른쪽 */}
      <div className="mb-14 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="max-w-prose">
          {/* 한 줄 설명은 히어로에 있고, 여기에는 긴 설명 글(projectBodies.js)을 쓴다 */}
          {body.length > 0 && (
            <div className="blog-content">
              {body.map((block, i) =>
                block.startsWith("## ") ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>
              )}
            </div>
          )}
        </div>
        <aside className="self-start lg:sticky lg:top-28">
          <ProjectLinks links={project.links} />
          <dl className="mt-8 text-[length:var(--text-2)]">
            <InfoRow label="연도">{project.date}</InfoRow>
            {platforms.length > 0 && <InfoRow label="플랫폼">{platforms.join(" · ")}</InfoRow>}
            {project.role && <InfoRow label="역할">{project.role}</InfoRow>}
          </dl>
        </aside>
      </div>

      <Section title="관련 글">
        {related.length ? (
          <ItemList items={postItems(related)} />
        ) : (
          <p className="text-[length:var(--text-3)] text-fg-faint">아직 이 프로젝트에 대해 쓴 글이 없습니다.</p>
        )}
      </Section>

    </article>
  );
}

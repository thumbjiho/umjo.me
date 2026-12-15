import { samplePosts } from "./samplePosts";
import { projects } from "./projects";

// 블로그 글 목록. 홈·블로그·프로젝트 상세(관련 글)가 함께 쓴다
//   draft  작성 중인 글. 홈 목록에서는 제목 앞에 [작성 중] 을 붙인다
//   excerpt 목록에 제목과 함께 보이는 본문 앞부분. 없으면 body 의 첫 문단을 쓴다
//   image  (선택) 목록 썸네일. 없으면 이 글을 관련 글로 둔 프로젝트의 이미지를 빌려 쓰고, 그것도 없으면 빈 자리
//   category 목록 제목 위에 칩으로 보이는 분류 (디자인, 개발, 회고 …)
//   sample 가상의 예시 글 (samplePosts.js). 본문은 body 에 있고 공통 글 페이지가 그린다
const written = [
  {
    slug: "markdown-benchmark", category: "개발", date: "2026년 8월", title: "마크다운 렌더링 벤치마크", image: "/markdown-benchmark.svg",
    excerpt: "블로그에서 자주 사용하는 마크다운 요소가 화면 크기와 테마에 따라 자연스럽게 보이는지 확인하기 위한 벤치마크 포스팅입니다.",
  },
  {
    slug: "first-post", category: "일상", date: "2026년 3월", title: "첫 번째 블로그 글", draft: true,
    excerpt: "무엇을 먼저 써야 할지 고민하다가, 일단 이 공간을 만든 이유부터 기록해 보기로 했습니다. 완벽한 글을 준비하기보다 생각이 생길 때마다 짧게 남기는 장소가 필요했습니다.",
  },
  {
    slug: "on-building", category: "에세이", date: "2026년 2월", title: "오래가는 것을 만드는 일", draft: true,
    excerpt: "무언가를 빠르게 만드는 일과 오래 사용할 수 있게 만드는 일은 조금 다릅니다. 처음에는 작은 차이처럼 보여도 시간이 지날수록 구조와 이름, 기록 방식이 큰 영향을 줍니다.",
  },
  {
    slug: "hello-world", category: "일상", date: "2026년 1월", title: "안녕, 세상아", draft: true,
    excerpt: "이 사이트의 첫 번째 글입니다. 오래전부터 글을 쓰고 싶었는데, 이제 간단한 공간을 만들었으니 더 이상 핑계가 없습니다.",
  },
];

// "2026년 8월" → 202608. 최신 글이 위로 오게 정렬한다
const monthKey = (d) => {
  const m = d.match(/(\d+)년\s*(\d+)월/);
  return m ? Number(m[1]) * 100 + Number(m[2]) : 0;
};

export const posts = [...written, ...samplePosts].sort((a, b) => monthKey(b.date) - monthKey(a.date));

export function findPost(slug) {
  return posts.find((p) => p.slug === slug);
}

// 이 글을 관련 글로 둔 첫 프로젝트
const projectFor = (slug) => projects.find((pr) => pr.posts?.includes(slug));

// ItemList 가 받는 { date, title, href } 꼴로 바꾼다
export function postItems(list = posts, { markDrafts = false } = {}) {
  return list.map((p) => ({
    date: p.date,
    title: markDrafts && p.draft ? `[작성 중] ${p.title}` : p.title,
    excerpt: p.excerpt || p.body?.find((b) => !b.startsWith("## ")),
    image: p.image || projectFor(p.slug)?.hero || projectFor(p.slug)?.image || null,
    // 목록 제목 위 칩: 카테고리, 그리고 관련 프로젝트 이름
    tags: [p.category, projectFor(p.slug)?.title].filter(Boolean),
    href: `/writing/${p.slug}`,
  }));
}

export function postsBySlugs(slugs = []) {
  return slugs.map((s) => posts.find((p) => p.slug === s)).filter(Boolean);
}

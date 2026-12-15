import Section from "../components/Section";
import AboutIntro from "../components/AboutIntro";
import ItemList from "../components/ItemList";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../data/projects";
import { postItems } from "../data/posts";

// 홈에는 최근 프로젝트 몇 개만 보이고 나머지는 전체보기(/projects)에서 본다
const HOME_PROJECT_COUNT = 4;
// 블로그도 최근 글 몇 개만 보이고 나머지는 전체보기(/writing)에서 본다
const HOME_POST_COUNT = 5;

const writingItems = postItems(undefined, { markDrafts: true }).slice(0, HOME_POST_COUNT);

export default function Home() {

  return (
    <>
      <Section title="프로젝트" more={{ to: "/projects", label: "전체보기" }}>
        <ProjectGrid projects={projects.slice(0, HOME_PROJECT_COUNT)} />
      </Section>
      <Section title="블로그" more={{ to: "/writing", label: "전체보기" }}><ItemList items={writingItems} /></Section>
      {/* 소개: 소개 페이지와 같은 블록 */}
      <AboutIntro className="mb-20" />
    </>
  );
}

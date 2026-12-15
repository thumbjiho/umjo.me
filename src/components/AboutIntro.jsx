import DitherImage from "./DitherImage";
import { DownArrow } from "./Arrow";
import { useThumbDither } from "./ProjectGrid";

// 소개 블록: 왼쪽 큰 사진(썸네일과 같은 디더, 호버하면 벗겨짐), 오른쪽 제목과 글.
// 홈과 소개 페이지가 같은 것을 쓴다. 문구는 여기 한 곳에서 고친다
export default function AboutIntro({ title = "About", className = "" }) {
  const photoDither = useThumbDither({ invert: false }); // 얼굴 사진은 반전하지 않는다
  const link = (href, label) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="sd-link">
      {label}
    </a>
  );

  return (
    <section className={`grid items-start gap-x-14 gap-y-8 lg:grid-cols-2 ${className}`}>
      <div className="group aspect-square overflow-hidden rounded-[var(--r-m)] border border-rule bg-black">
        <DitherImage src="/me.jpg" alt="엄지호" mono {...photoDither} />
      </div>
      <div>
        <h1 className="site-title mb-5">{title}</h1>
        <div className="max-w-[52ch] space-y-3 text-base leading-[1.7] text-fg-dim">
          <p>
            서울 강남의 {link("https://theori.io/ko", "티오리")}에서 프로덕트 디자이너로 일하는 엄지호입니다. 사람들이
            복잡한 기술을 자연스럽게 이해하고 사용할 수 있도록 제품의 구조와 경험을 설계합니다.
          </p>
          <p>
            연세대학교에서 나노과학공학과 인터랙션 디자인을 공부했습니다. 화면 안의 경험뿐 아니라 영상, 팟캐스트, 3D
            프린팅처럼 아이디어가 실제 형태가 되는 과정에도 관심이 많습니다.
          </p>
          <p>영상 제작, 팟캐스팅, 3D 프린팅, 도구, 잡상식, SF 소설, 보드게임, 운동, 그리고 애플 제품을 좋아합니다.</p>
          <p>
            이곳에는 작업한 프로젝트와 사용 중인 도구, 배우고 생각한 것들을 기록합니다. 완성된 결과만 보여주기보다
            만들면서 발견한 과정도 천천히 남겨보려 합니다.
          </p>
          <p>
            궁금한 점이나 함께 나누고 싶은 이야기가 있다면{" "}
            <a href="mailto:thumbjiho@gmail.com" className="sd-link">
              thumbjiho@gmail.com
            </a>
            으로 연락해 주세요.
          </p>
        </div>
        {/* 이력서는 푸터 CV 와 같은 주홍으로 강조한다. 내려받는 파일이라 아래 화살표 */}
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group/cv mt-6 inline-block text-[#ff4f1f] underline decoration-[#ff4f1f]/50 decoration-1 underline-offset-[5px] transition-colors hover:decoration-[#ff4f1f]"
        >
          이력서 보기
          <DownArrow className="!text-current group-hover/cv:opacity-100" />
        </a>
      </div>
    </section>
  );
}

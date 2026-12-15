// 프로젝트 하나 = 카드 하나 + 상세 페이지(/projects/<slug>) 하나
//   links  상세 페이지에 나란히 놓이는 바깥 링크. type 이 이름과 아이콘을 정한다
//          web(웹사이트) · appstore(App Store) · mac(Mac 앱 다운로드) · github(GitHub)
//          label 을 주면 기본 이름 대신 쓴다
//   posts  관련 블로그 글의 slug (src/data/posts.js)
//   hero   (선택) 상세 페이지 상단에 화면 가득 까는 이미지. 썸네일에 테두리·여백이 있을 때 쓴다. 없으면 image
//   상세 페이지의 긴 설명 글은 projectBodies.js 에 슬러그별로 있다
//   role   (선택) 상세 페이지 정보 표의 역할 줄
export const projects = [
  {
    date: "2026.12",
    slug: "insom",
    title: "INSOM",
    description: "공을 켜 두면 맥이 잠들지 않는 macOS 앱",
    tone: "blue",
    image: "/ins-preview.png",
    hero: "/ins-hero.jpg",
    links: [
      { type: "web", href: "https://ins.umjo.me/" },
      { type: "mac", href: "https://ins.umjo.me/Insom.zip" },
    ],
    posts: ["insom-ball", "insom-small-app"],
  },
  {
    date: "2026.12",
    slug: "bev",
    title: "Bird's Eye View",
    description: "위에서 내려다본 도시를 로고로 만드는 다이얼",
    tone: "blue",
    image: "/bev-preview.png",
    links: [
      { type: "web", href: "https://bev.umjo.me/" },
    ],
    posts: ["bev-dial"],
  },
  {
    date: "2026.12",
    slug: "airchive",
    title: "Airchive",
    description: "비행기 티켓을 만들어 시뮬레이터로 타고, 다 탄 티켓은 뜯어서 사진과 함께 보관하는 앱",
    tone: "blue",
    image: "/air-preview.png",
    links: [
      { type: "web", href: "https://air.umjo.me/" },
    ],
    posts: ["airchive-ticket", "airchive-time"],
  },
  {
    date: "2026.12",
    slug: "sourdonut",
    title: "SourDonut",
    description: "이 사이트와 SZO, 크라이테리온월드가 함께 쓰는 디자인 시스템과 그 카탈로그",
    tone: "blue",
    image: "/sourdonut-preview.png",
    links: [
      { type: "web", href: "https://sd.umjo.me/" },
    ],
    posts: ["sourdonut-why", "on-building"],
  },
  {
    date: "2026.11",
    slug: "ccw",
    title: "The Criterion Collection World",
    description: "크라이테리온 컬렉션 커버 1,344장을 AI로 분석해 색·사람·구도·타이포그래피 지도로 다시 펼친 인터랙티브 아카이브",
    tone: "blue",
    image: "/ccw-preview.jpg",
    links: [
      { type: "web", href: "https://ccw.umjo.me/" },
    ],
    posts: ["ccw-covers"],
  },
  {
    date: "2026.10",
    slug: "skullpt",
    title: "스컬프트",
    description: "찰흙으로 빚은 작품에 가짜 제목을 붙여 서로를 속이는 할로윈 파티 게임",
    tone: "orange",
    image: "/skullpt-preview.jpg",
    links: [
      { type: "web", href: "https://skullpt.umjo.me/" },
    ],
    posts: [],
  },
  {
    date: "2026.11",
    slug: "imax",
    title: "화면비 3D 프린트 교구",
    description: "필름 포맷과 국내 IMAX관 스크린을 손으로 비교하는 화면비 수업용 3D 프린트 모델",
    tone: "orange",
    image: "/stl-preview.png",
    links: [
      { type: "web", href: "https://imax.umjo.me/" },
    ],
    posts: [],
  },
  {
    date: "2026.10",
    slug: "dafaux",
    title: "dafaux.ai",
    description: "아는 척만 하는 가짜 AI 채팅 서비스",
    tone: "green",
    image: "/dafaux-preview.png",
    links: [
      { type: "web", href: "https://ai.umjo.me/" },
    ],
    posts: [],
  },
  {
    date: "2026.07",
    slug: "bo5",
    title: "Best-of-N Series",
    description: "다전제 경기의 승패 흐름을 시각적으로 탐색하는 인터랙티브 도구",
    tone: "green",
    image: "/bo5-preview.png",
    links: [
      { type: "web", href: "https://bo5.umjo.me/" },
    ],
    posts: [],
  },
  {
    date: "2026.04",
    slug: "szo",
    title: "SZO",
    description: "피네스와 T-스핀, 경쟁적인 타이밍을 담은 모던 블록 스태커",
    tone: "blue",
    image: "/szo-preview.png",
    links: [
      { type: "web", href: "https://szo.umjo.me/" },
    ],
    posts: ["szo-finesse", "sourdonut-why"],
  },
  {
    date: "2026.09",
    slug: "mahjong",
    title: "마작 도구",
    description: "리치 점봉판, 대기패 계산기, 나니키루를 한 곳에 모은 리치 마작 도구",
    tone: "orange",
    image: "/mj-preview.png",
    links: [
      { type: "web", href: "https://mj.umjo.me/" },
    ],
    posts: [],
  },
  {
    date: "2026.07",
    slug: "hsk",
    title: "HSK Quiz Maker",
    description: "HSK 1–4급의 1,200개 단어를 퀴즈로 학습하는 앱",
    tone: "green",
    image: "/hsk-preview.png",
    links: [
      { type: "web", href: "https://hsk.umjo.me/" },
    ],
    posts: [],
  },
  {
    date: "2026.06",
    slug: "chosung",
    title: "초성배틀",
    description: "체스 타이머와 챌린지를 활용하는 2인용 대면 초성 단어 게임",
    tone: "blue",
    image: "/cs-preview.png",
    links: [
      { type: "web", href: "https://cs.umjo.me/" },
    ],
    posts: [],
  },
];

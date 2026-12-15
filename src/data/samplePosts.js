// 가상의 예시 글. 프로젝트 상세의 "관련 글" 자리를 채워 보려고 넣은 것이라 내용은 사실이 아니다.
// 진짜 글로 바꾸거나, 이 파일과 posts.js 의 import 한 줄을 지우면 모두 사라진다.
//   body  문단 문자열 배열. "## " 로 시작하면 소제목
export const samplePosts = [
  {
    slug: "insom-ball", category: "디자인",
    date: "2026년 12월",
    title: "공 하나로 상태를 보여 주기",
    sample: true,
    body: [
      "메뉴 막대에 들어가는 앱은 말이 짧아야 합니다. INSOM은 켜짐과 꺼짐, 단 두 상태만 보여 주면 되는데 그걸 글자 없이 공 하나로 말하고 싶었습니다.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. 공이 떠 있으면 깨어 있고, 가라앉으면 잠든다는 규칙만 남기고 나머지 장식은 모두 덜어냈습니다.",
      "## 해가 뜨고 지는 배경",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 배경의 해도 같은 원리로 움직입니다. 상태가 바뀔 때마다 천천히 떠오르거나 지도록 해서, 버튼을 누른 결과가 풍경처럼 느껴지게 했습니다.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    ],
  },
  {
    slug: "insom-small-app", category: "회고",
    date: "2026년 11월",
    title: "맥이 잠들지 않게 하는 가장 작은 앱",
    sample: true,
    body: [
      "긴 내보내기를 걸어 두고 자리를 비우면 맥이 잠들어 버리곤 했습니다. 비슷한 앱은 많았지만 설정이 너무 많았습니다.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 그래서 켜고 끄는 것 말고는 아무것도 하지 않는 앱을 만들기로 했습니다.",
      "## 하지 않기로 한 것들",
      "타이머, 예외 앱 목록, 단축키 설정을 모두 뺐습니다. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    ],
  },
  {
    slug: "bev-dial", category: "디자인",
    date: "2026년 10월",
    title: "다이얼 하나로 로고 만들기",
    sample: true,
    body: [
      "Bird's Eye View는 위에서 내려다본 도시를 닮은 로고를 만드는 도구입니다. 조절할 수 있는 값이 많을수록 결과가 흐려져서, 결국 다이얼 하나만 남겼습니다.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. 다이얼을 돌리면 블록이 회전하며 모였다 흩어지고, 멈춘 자리에서 하나의 형태가 됩니다.",
      "## 손에 남는 감각",
      "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. 마우스 휠과 드래그 모두에 같은 무게감을 주려고 관성 값을 여러 번 고쳤습니다.",
    ],
  },
  {
    slug: "airchive-ticket", category: "인터랙션",
    date: "2026년 7월",
    title: "티켓을 뜯는 감각",
    sample: true,
    body: [
      "Airchive에서 가장 오래 붙잡고 있던 건 다 탄 티켓을 뜯는 순간이었습니다. 종이가 찢어지는 소리와 손끝의 저항을 화면에서 어떻게 흉내 낼지가 고민이었습니다.",
      "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. 절취선을 따라 손가락을 끌면 조금씩 벌어지고, 끝까지 가야만 떨어집니다.",
      "## 보관함",
      "Integer in mauris eu nibh euismod gravida. 뜯어낸 반쪽은 여행 사진과 함께 상자에 쌓입니다. 시간이 지나 다시 꺼내 보는 일이 이 앱의 진짜 목적입니다.",
    ],
  },
  {
    slug: "airchive-time", category: "디자인",
    date: "2026년 6월",
    title: "비행시간을 시계 하나로 보여 주기",
    sample: true,
    body: [
      "출발지와 도착지의 시간대가 다르면 비행시간을 직관적으로 읽기 어렵습니다. 티켓 안에 두 도시의 시계를 나란히 놓아 보았습니다.",
      "Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat. 비행기 아이콘이 두 시계 사이를 지나가며 지금 어디쯤인지를 알려 줍니다.",
    ],
  },
  {
    slug: "sourdonut-why", category: "디자인 시스템",
    date: "2026년 5월",
    title: "작은 사이트들을 위한 디자인 시스템",
    sample: true,
    body: [
      "SourDonut은 이 사이트와 몇몇 사이드 프로젝트가 함께 쓰는 디자인 시스템입니다. 큰 팀을 위한 시스템이 아니라, 혼자 여러 사이트를 오가며 쓰기 편한 최소한의 규칙을 모았습니다.",
      "Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus. 색과 글자 크기, 간격 몇 가지만 정해 두면 나머지는 사이트마다 자유롭게 둡니다.",
      "## 카탈로그",
      "Phasellus ultrices nulla quis nibh. Quisque a lectus. 컴포넌트를 한 페이지에서 모두 볼 수 있는 카탈로그를 만들어, 고칠 때마다 어디가 바뀌는지 바로 확인합니다.",
    ],
  },
  {
    slug: "ccw-covers", category: "그래픽",
    date: "2026년 4월",
    title: "커버 1,344장을 지도로 펼치기",
    sample: true,
    body: [
      "크라이테리온 컬렉션의 커버들을 한꺼번에 놓고 보면 어떤 흐름이 보일지 궁금했습니다. 색, 인물, 구도, 타이포그래피라는 네 가지 축으로 나눠 다시 배열했습니다.",
      "Donec quis dui at dolor tempor interdum. Vivamus molestie gravida turpis. 같은 감독의 영화가 서로 다른 디자이너를 거치며 어떻게 달라지는지도 볼 수 있었습니다.",
    ],
  },
  {
    slug: "szo-finesse", category: "게임 디자인",
    date: "2026년 3월",
    title: "블록 게임의 손맛",
    sample: true,
    body: [
      "SZO를 만들며 가장 많이 고친 값은 블록이 바닥에 닿은 뒤 멈추기까지의 짧은 시간이었습니다. 몇십 밀리초 차이로 게임의 성격이 달라졌습니다.",
      "Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar, justo nulla eleifend augue, ac auctor orci leo non est.",
    ],
  },
];

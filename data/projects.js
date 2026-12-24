// 포트폴리오 데이터 파일
// 관리자 페이지(admin.html)에서 수정하고 저장하면 이 파일이 새로 만들어집니다.
// 직접 고칠 때는 따옴표와 쉼표를 지우지 않도록 주의하세요.
// 마지막 저장: 2026. 12. 24. 오후 2:11:21

const SITE = {
  "creedTitle": "How I Work with AI\n\nAI 활용의 본질:\n대체가 아닌 확장",
  "creedText": "AI 활용은 사람이 방향을 정하고 AI가 실행을 확장하며, \n그 결과를 사람이 책임지는 협업이다.\n동시에 AI의 한계도 분명히 인식해야 한다. AI는 사실과 다른 내용을 그럴듯하게 제시할 수 있으므로, 수치와 사실관계는 반드시 검증해야 한다. \n개인정보와 기밀정보의 보호 역시 활용의 전제 조건이다.\n\n따라서 AI 활용 역량의 핵심은 기능의 숙지가 아니라, 올바른 질문을 설계하고 결과를 선별하는 안목에 있다. 기술이 발전할수록 경험에서 비롯된 인간의 판단력은 더욱 중요한 경쟁력이 될 것이다.",
  "creedSteps": [
    "기획 | AI에게 일을 맡기기 전에 목적, 대상, 결과물의 기준을 정하는 과정이다. 무엇을 왜 만드는지가 분명할수록 AI에게 정확히 지시할 수 있고, 결과의 완성도도 높아진다. 이 단계의 주체는 사람이다.",
    "활용 | 기획한 방향에 따라 AI로 초안과 대안을 만들고, 이를 다듬어 완성도를 높이는 과정이다. 한 번의 지시로 끝내지 않고, 결과를 보며 요구를 구체화하는 반복이 핵심이다. 이 단계에서는 사람과 AI가 협업한다.",
    "검증 | AI가 만든 결과의 사실 여부, 목적과의 적합성, 저작권과 개인정보 문제를 확인하는 과정이다. AI는 오류를 그럴듯하게 제시할 수 있으므로, 검증을 거치지 않은 결과물은 완성본이 아니라 초안이다. 최종 판단과 책임은 사람에게 있다."
  ],
  "name": "SUNNY(하현선)",
  "role": "시각디자이너",
  "intro": "보기 좋은 디자인을 넘어, 쓰기 좋은 디자인을 합니다.",
  "about": "스치는 3초를 머무는 시간으로. \n많은 정보를 전달하는 콘텐츠 디자이너입니다.\n\n볼거리가 넘치는 시대, 홍보는 '많이 보여주기'보다 '바로 와닿기'가 중요하다고 생각합니다. 저는 복잡한 메시지를 덜어내고, 보는 사람의 눈높이에 맞춰 디자인합니다.",
  "photo": "images/profile-mxykmtri.jpg",
  "aboutPhoto": "images/about-mxx59ota.jpg",
  "email": "2ddosa@gmail.com",
  "sns": []
};

const CATEGORIES = [
  {
    "id": "ai",
    "en1": "AI",
    "en2": "Contents",
    "ko": "AI 콘텐츠",
    "desc": "기존 경력과 이어지는 AI 작업물. 각 작업에 사용 도구, 줄어든 작업 시간, 직접 다듬은 부분을 함께 적습니다.",
    "career": false,
    "types": [
      "카드뉴스",
      "상세페이지",
      "웹사이트",
      "AI 응용"
    ]
  },
  {
    "id": "proposal",
    "en1": "Pro",
    "en2": "posal",
    "ko": "제안서",
    "desc": "공공기관·기업 대상 제안서 기획과 디자인. 제안 배경부터 결과까지 정리합니다.",
    "career": false,
    "types": [],
    "history": [
      "김포시청 환경전광판",
      "매원초등학교 시청각실 무대 LED 안내전광판 설치 제안",
      "신영시장 홍보전광판 제작 및 설치",
      "간석자유시장 미디어 전광판 제작 및 설치",
      "고양시 BIT",
      "농림축산부 회의실 전광판 설치제안"
    ]
  },
  {
    "id": "kiosk",
    "en1": "Kiosk",
    "en2": "Contents",
    "ko": "키오스크 콘텐츠",
    "desc": "설치 장소와 사용자 흐름에 맞춘 키오스크 화면 구성과 콘텐츠.",
    "career": false,
    "types": [],
    "history": [
      "로카우스 호텔",
      "JW 메리어트 레지던스 제주",
      "근로복지공단 울산병원",
      "국가물산업클러스터",
      "고흥군청",
      "오시리아메디타운"
    ]
  },
  {
    "id": "hospital",
    "en1": "Hospital",
    "en2": "Contents",
    "ko": "병원 콘텐츠",
    "desc": "대기실 영상, 안내물, 홍보물 등 병원 환경에 맞춘 콘텐츠.",
    "career": false,
    "types": [],
    "history": [
      "시화병원",
      "의정부을지대병원",
      "은평가톨릭성모병원",
      "연세암병원"
    ]
  }
];

const CAREERS = [
  {
    "id": "career-1",
    "company": "한일디엔에스",
    "period": "2016. 02. 01 ~ 2026. 05. 31",
    "role": "차장",
    "duties": "프로젝트 별 컨텐츠 디자인/ 공공기관 입찰제안서 / 회사내 카다로그 및 사이트관리",
    "categories": [
      "proposal",
      "kiosk",
      "hospital"
    ]
  },
  {
    "id": "career-2",
    "company": "예커뮤니케이션",
    "period": "2015.01 ~ 2016.01",
    "role": "과장",
    "duties": "리플렛 디자인\n홍보지 디자인",
    "categories": [
      "proposal",
      "kiosk",
      "hospital"
    ]
  },
  {
    "id": "career-01",
    "company": "폴리텍대학",
    "period": "2026.10~12",
    "role": " AI 콘텐츠 크리에이터 실무과정 수료",
    "duties": "AI 콘텐츠 크리에이터 실무과정 수료",
    "categories": []
  }
];

const PROJECTS = [
  {
    "id": "proposal-01",
    "category": "proposal",
    "type": "",
    "title": "김포시청 환경전광판",
    "summary": "대기오염 안내전광판 제작 설치",
    "client": "김포시청",
    "role": "전광판 신규제작 사업 제안서",
    "overview": "급변하는 지구 환경에 대하여 민감해진 환경정보를 시민들 및 관광객들에게 제공하여, 환경에 대비하며 안전을 지킬 수 있는 시민 홍보서비스를 제공한다.\n",
    "tasks": [
      "기획: 사업 목적 설정, 설치 대상지 검토, 표출 콘텐츠 및 운영·유지관리 방안 구성",
      "전광판 디자인: 시인성을 고려한 함체 기울기, 정보 화면 구성, 색상·마감 계획"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-01-mxylzhi8.jpg",
      "images/proposal-01-mxylzkmy.jpg",
      "images/proposal-01-mxylznoe.jpg"
    ],
    "visible": true
  },
  {
    "id": "proposal-02",
    "category": "proposal",
    "type": "",
    "title": "매원초등학교 시청각실 무대 LED 안내전광판 설치 제안",
    "summary": "수원매원초등학교 시청각실 무대에 고해상도 LED 전광판과 전자교탁 시스템을 구축하는 제안",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "매원초등학교 시청각실 무대 LED 안내전광판 설치 제안",
    "tasks": [
      "전광판과 전자교탁 시스템 구성, 설치 일정 및 사후관리 방안 정리"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-02-mxym2ajr.jpg",
      "images/proposal-02-mxym2d03.jpg",
      "images/proposal-02-mxym2oa0.jpg"
    ],
    "visible": true
  },
  {
    "id": "proposal-03",
    "category": "proposal",
    "type": "",
    "title": "신영시장 홍보전광판  제작 및 설치",
    "summary": "홍보전광판 제작 및 설치",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "신영시장의 상황을 고려한 송출시스템 설계, 확장성을 고려한 장비 선정 및 설계 ",
    "tasks": [
      "기획: 업무프로세스를 반영한 시스템 구성 방향 설정",
      "설계: 효율성·안정성·편리성을 고려한 구성요소별 시스템 설계",
      "구현 방안: 최신 검증시스템을 활용한 설계·시공 계획 제시"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-03-mxymfka9.jpg",
      "images/proposal-03-mxymfo64.jpg",
      "images/proposal-03-mxymfq53.jpg"
    ],
    "visible": true
  },
  {
    "id": "proposal-04",
    "category": "proposal",
    "type": "",
    "title": "간석자유시장 미디어 전광판 제작 및 설치",
    "summary": "프로젝트의 업무프로세스를 적극 반영한 LED 전광판 시스템의 효율화와 안정화, 편리화를 고려하여 설계",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "고품질, 안정성의 LED 전광판 설계 및 간석자유시장의 상황을 고려한 송출시스템 설계, 확장성을 고려한 장비 선정 및 설계",
    "tasks": [
      "기획: 사업 이해, 추진 전략, 품질·유지관리 순으로 내용 구성",
      "디자인: 딥그린과 오렌지 색상, 카드형 레이아웃 적용",
      "시각화: 시스템 구축 범위와 성공 요소는 도식으로, 유지보수 구조는 사진과 도면으로 표현"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-04-mxym018q.jpg",
      "images/proposal-04-mxym04o5.jpg",
      "images/proposal-04-mxym072z.jpg"
    ],
    "visible": true
  },
  {
    "id": "proposal-06",
    "category": "proposal",
    "type": "",
    "title": "용인시 버스안내 전광판 및 UI",
    "summary": "용인시 버스안내 전광판 및 UI 보고자료",
    "client": "",
    "role": "",
    "overview": "전광판 함체 디자인\nBIS UI/UX",
    "tasks": [
      "함체 3D디자인 및 표출화면 레이아웃 / UI 디자인"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-06-my02i8ll.jpg",
      "images/proposal-06-mxzmk90u.jpg",
      "images/proposal-06-mxzmkb9a.jpg",
      "images/proposal-06-mxzmkdvk.jpg",
      "images/proposal-06-mxzmkgfe.jpg"
    ],
    "visible": true
  },
  {
    "id": "kiosk-01",
    "category": "kiosk",
    "type": "",
    "title": "로카우스 호텔 키오스크",
    "summary": "호텔이용안내",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "호텔이용안내",
    "tasks": [
      "기획부터 디자인"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/kiosk-01-mxyo9t6n.jpg",
      "images/kiosk-01-mxyo9y0e.jpg",
      "images/kiosk-01-mxyoa65d.jpg"
    ],
    "visible": true
  },
  {
    "id": "kiosk-02",
    "category": "kiosk",
    "type": "",
    "title": "JW 메리어트 레지던스 제주",
    "summary": "호텔홍보안내용",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "호텔홍보안내용",
    "tasks": [
      "기획부터 디자인"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/kiosk-02-mxyoc25t.jpg",
      "images/kiosk-02-mxyoc5ge.jpg",
      "images/kiosk-02-mxyocan4.jpg"
    ],
    "visible": true
  },
  {
    "id": "kiosk-03",
    "category": "kiosk",
    "type": "",
    "title": "근로복지공단 울산병원 키오스크",
    "summary": "병원 이용안내",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "병원 이용안내",
    "tasks": [
      "기획부터 디자인"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/kiosk-03-mxyodaov.jpg",
      "images/kiosk-03-mxyodnpc.jpg",
      "images/kiosk-03-mxyodskp.jpg",
      "images/kiosk-03-mxyodv25.jpg"
    ],
    "visible": true
  },
  {
    "id": "kiosk-04",
    "category": "kiosk",
    "type": "",
    "title": "키오스크 콘텐츠 프로젝트 4",
    "summary": "한 줄 요약이 들어갑니다.",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "프로젝트 배경과 목표가 2~3문장 들어갑니다.",
    "tasks": [
      "담당 업무 1",
      "담당 업무 2",
      "담당 업무 3"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [],
    "visible": false
  },
  {
    "id": "kiosk-05",
    "category": "kiosk",
    "type": "",
    "title": "키오스크 콘텐츠 프로젝트 5",
    "summary": "한 줄 요약이 들어갑니다.",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "프로젝트 배경과 목표가 2~3문장 들어갑니다.",
    "tasks": [
      "담당 업무 1",
      "담당 업무 2",
      "담당 업무 3"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [],
    "visible": false
  },
  {
    "id": "hospital-01",
    "category": "hospital",
    "type": "",
    "title": "시화병원",
    "summary": "외래/검사실/응급실/홍보",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "외래/검사실/응급실/홍보",
    "tasks": [
      "기획부터 디자인 전체"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/hospital-01-mxynn9ry.jpg",
      "images/hospital-01-mxynqls6.jpg",
      "images/hospital-01-mxynqoqn.jpg"
    ],
    "visible": true
  },
  {
    "id": "hospital-02",
    "category": "hospital",
    "type": "",
    "title": "의정부을지대병원",
    "summary": "외래/검사실/응급실/홍보",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "외래/검사실/응급실/홍보",
    "tasks": [
      "기획부터 디자인 전체"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/hospital-02-mxynjxqu.jpg",
      "images/hospital-02-mxynr61u.jpg",
      "images/hospital-02-mxynr8xm.jpg"
    ],
    "visible": true
  },
  {
    "id": "hospital-03",
    "category": "hospital",
    "type": "",
    "title": "은평가톨릭성모병원",
    "summary": "외래/검사실/응급실/홍보",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "외래/검사실/응급실/홍보",
    "tasks": [
      "기획부터 디자인전체"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/hospital-03-mxynmj28.jpg",
      "images/hospital-03-mxynrkko.jpg",
      "images/hospital-03-mxynro3v.jpg"
    ],
    "visible": true
  },
  {
    "id": "hospital-04",
    "category": "hospital",
    "type": "",
    "title": "병원 콘텐츠 프로젝트 4",
    "summary": "한 줄 요약이 들어갑니다.",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "프로젝트 배경과 목표가 2~3문장 들어갑니다.",
    "tasks": [
      "담당 업무 1",
      "담당 업무 2",
      "담당 업무 3"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [],
    "visible": false
  },
  {
    "id": "hospital-05",
    "category": "hospital",
    "type": "",
    "title": "병원 콘텐츠 프로젝트 5",
    "summary": "한 줄 요약이 들어갑니다.",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "프로젝트 배경과 목표가 2~3문장 들어갑니다.",
    "tasks": [
      "담당 업무 1",
      "담당 업무 2",
      "담당 업무 3"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [],
    "visible": false
  },
  {
    "id": "ai-01",
    "category": "ai",
    "type": "카드뉴스",
    "title": "병원 건강정보 카드뉴스",
    "summary": "겨울철 건강관리",
    "client": "",
    "role": "",
    "overview": "병원 환자와 보호자를 위한 건강정보 카드뉴스 시리즈. 병원 콘텐츠 경력을 AI 작업으로 이어 갑니다.",
    "tasks": [
      "디자인 캔버스에서 문구·색상 즉시 수정 가능, PNG로 내보내 바로 업로드 가능"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [
      "images/ai-01-mxxbv17q.png",
      "images/ai-01-mxxbv4ns.png",
      "images/ai-01-mxxbv7zn.png"
    ],
    "visible": true
  },
  {
    "id": "ai-02",
    "category": "ai",
    "type": "카드뉴스",
    "title": "AI 트렌드 카드뉴스 시리즈",
    "summary": "AI·업계 소식을 정리한 정기 시리즈",
    "client": "",
    "role": "",
    "overview": "AI 트렌드와 업계 소식을 정기적으로 정리한 시리즈. 운영 계정이 있으면 팔로워 반응도 함께 보여 줍니다.",
    "tasks": [
      "디자인 캔버스에서 문구·색상 즉시 수정 가능, PNG로 내보내 바로 업로드 가능"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [
      "images/ai-02-mxxczvbw.jpg",
      "images/ai-02-mxxczy4g.jpg",
      "images/ai-02-mxxd2hiq.jpg"
    ],
    "visible": true
  },
  {
    "id": "ai-03",
    "category": "ai",
    "type": "상세페이지",
    "title": "AI 활용 상품 상세페이지",
    "summary": "이미지와 카피를 AI로",
    "client": "",
    "role": "",
    "overview": "실제 상품의 상세페이지. AI로 모델/상품 이미지와 카피를 만든 과정",
    "tasks": [
      "AI로 초안을 생성하고, 메시지 압축·설득 동선 기획·스펙 검수·비율 및 가독성 디렉팅을 더해 완성"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [
      "images/ai-03-mxxe48p7.jpg",
      "images/ai-03-mxxe4cfr.jpg",
      "images/ai-03-mxxe4gge.jpg",
      "images/ai-03-mxxe4ltp.jpg",
      "images/ai-03-mxxe4q9k.jpg"
    ],
    "visible": true
  },
  {
    "id": "ai-04",
    "category": "ai",
    "type": "웹사이트",
    "title": "포근오븐 베이커리 쇼핑몰",
    "summary": "빵과 케이크를 예약하는 온라인 베이커리 쇼핑몰 디자인",
    "client": "",
    "role": "",
    "overview": "가상의 베이커리 '포근오븐'의 온라인 쇼핑몰입니다. 빵은 택배로, 케이크는 원하는 날짜에 매장에서 받도록 주문 흐름을 나눴습니다. PC와 휴대폰에서 상품 찾기부터 주문서까지 직접 눌러 볼 수 있습니다",
    "tasks": [
      "레퍼런스 선정, 전체 레이아웃과 색상 결정, 배너 구성과 크기, 상품 박스와 버튼 스타일, 사진 보정 방향을 단계마다 확인하며 수정"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "https://2ddosa-hash.github.io/portfolio/pogeun-oven/",
    "images": [
      "images/ai-04-mxyhkuwa.jpg",
      "images/ai-04-mxyhkxj2.jpg",
      "images/ai-04-mxyhl2qd.jpg"
    ],
    "visible": true
  },
  {
    "id": "ai-05",
    "category": "ai",
    "type": "AI 응용",
    "title": "학원운영 방안 보고서",
    "summary": "학생관리부터 홍보운영, 학원행정운영 까지 관리하는 보고서",
    "client": "",
    "role": "",
    "overview": "학생관리/주도학습 관리 대시보드\n홍보운영방안(카드뉴스 예시안)/블로그. 릴스등\n마케팅 보고자료서",
    "tasks": [
      "마케팅 방안 10가지 초안 작성",
      "정부 통계와 광고 규정 검색, 출처 정리",
      "예시 데이터와 그래프 제작",
      "순서와 디자인 규칙을 스킬로 정리"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [
      "images/ai-05-mxzqymim.png",
      "images/ai-05-mxzqyr1b.png",
      "images/ai-05-mxzqyv9k.png",
      "images/ai-05-mxzqyy93.jpg",
      "images/ai-05-mxzqz0da.png"
    ],
    "visible": true
  },
  {
    "id": "ai-06",
    "category": "ai",
    "type": "AI 응용",
    "title": "아리 라이프",
    "summary": "강아지 캐릭터 이미지를 활용한 AI 영상",
    "client": "",
    "role": "",
    "overview": "강아지 캐릭터 '아리'의 새해 인사 영상/크리스마스파티\n",
    "tasks": [
      "캐릭터 설정: 기본형과 한복 의상의 4방향 시트 제작",
      "장면 기획: 큰집에서 가족에게 큰절하는 새해 인사",
      "영상 제작: AI로 4초 분량의 영상 생성"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/ai-06-mxyk3str.mp4",
      "images/ai-06-mxyk3xy5.mp4",
      "images/ai-06-mxyk40y5.jpg",
      "images/ai-06-mxyk43ug.jpg"
    ],
    "visible": true
  },
  {
    "id": "proposal-05",
    "category": "proposal",
    "type": "",
    "title": "LED 디스플레이 3단 리플렛",
    "summary": "회사 3단접지 리플렛",
    "client": "기관·기업 유형",
    "role": "맡은 역할",
    "overview": "영업용 인쇄파일",
    "tasks": [
      "기획부터 인쇄까지 전체 디자인작업"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-05-mxymnmau.jpg",
      "images/proposal-05-mxymnrag.jpg",
      "images/proposal-05-mxymntw1.jpg"
    ],
    "visible": true
  },
  {
    "id": "ai-07",
    "category": "ai",
    "type": "AI 응용",
    "title": "학원홍보 인스타그램 릴스용(38초)",
    "summary": "AI로 학원홍보 릴스제작",
    "client": "",
    "role": "",
    "overview": "고고영어학원_광고 인스타그램 릴스용",
    "tasks": [
      "클로드로 캐릭터, 배경설정, 스토리 구성",
      "구글플로우에서 씬별 제작",
      "캡컷에서 영상, 자막 작업"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/ai-07-mxzuyq8l.jpg",
      "images/ai-07-mxzuyuy9.mp4"
    ],
    "visible": true
  },
  {
    "id": "ai-08",
    "category": "ai",
    "type": "AI 응용",
    "title": "쏠카(가상브랜드)릴스광고영상",
    "summary": "릴스광고 형식으로 영상제작",
    "client": "",
    "role": "",
    "overview": "원하는 시간, 원하는 장소. 하늘에서 내려와 집 앞까지 찾아오는 카셰어링 서비스 콘셉트 광고",
    "tasks": [
      "기획: \"원하는 시간, 원하는 장소로 찾아가는 차\"라는 주제로 이야기와 장면 구성",
      "브랜딩: 가상 브랜드 '쏠카 SSOLCAR'의 이름과 문구 결정",
      "기준 이미지 제작: 엄마, 아이, 자동차의 모습을 먼저 정해 장면마다 통일",
      "영상 생성: Google Flow로 장면별 4초 영상 제작"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/ai-08-mxzztqq8.mp4",
      "images/ai-08-mxzztav0.jpg"
    ],
    "visible": true
  },
  {
    "id": "ai-09",
    "category": "ai",
    "type": "AI 응용",
    "title": "화장품 용기 및 패키지 디자인",
    "summary": "가상 브랜드 콘셉트 디자인 (개인 작업)",
    "client": "",
    "role": "",
    "overview": "bargo는 맑은 수분감을 눈으로 느낄 수 있게 만든 스킨케어 브랜드입니다. 세럼 용기 하나에서 출발해 미스트와 크림으로 제품군을 넓혔고, 유리, 물, 석재, 초록 잎을 활용해 모든 이미지에 깨끗하고 차분한 분위기를 담았습니다.\n\n로고·브랜드 스타일, 제품 3종, 단상자 패키지, 광고 비주얼, 콘셉트 도면",
    "tasks": [
      "브랜드 콘셉트 → 로고·색상 → 용기 디자인 → 제품 3종 확장 → 단상자 패키지 → 광고 컷 → 콘셉트 도면 → 보고서 정리"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/ai-09-my01sqie.jpg",
      "images/ai-09-my01t38l.jpg",
      "images/ai-09-my01t604.jpg",
      "images/ai-09-my01t860.jpg",
      "images/ai-09-my01taem.jpg",
      "images/ai-09-my01tcfr.png",
      "images/ai-09-my01ten9.png"
    ],
    "visible": true
  }
];

const EXAMPLES = [
  {
    "category": "ai",
    "visible": true,
    "wide": true,
    "title": "포근오븐 쇼핑몰 운영 대시보드",
    "summary": "가상 판매 데이터 60일치로 매출, 이익, 광고, 재고를 한 화면에 정리한 자체 기획 작업입니다.",
    "stages": [
      {
        "image": "images/ai-dashboard-initial.jpg",
        "ask": "",
        "note": "매출은 보이지만 수익을 알기 어려움"
      },
      {
        "image": "images/ai-dashboard-revision.jpg",
        "ask": "",
        "note": "이익·광고비·재고가 한꺼번에 노출되어 우선순위 파악이 어려움"
      },
      {
        "image": "images/ai-dashboard-final.jpg",
        "ask": "",
        "note": "우선 확인 항목을 최상단에 노출해 손실 나는 광고와 품절 임박 재고를 즉시 파악"
      }
    ],
    "steps": [
      "한 화면에서 볼 지표 정하기",
      "가상 데이터로 첫 화면 만들기",
      "이익 계산, 우선 순위로 배치",
      "합계와 휴대폰에서 화면 확인"
    ],
    "ai": "가상 데이터 생성, 이익과 재고 분석, 대시보드 제작",
    "hand": "",
    "tools": "Claude",
    "timeSaved": "",
    "link": "projects/shop-dashboard.html",
    "linkText": "전체 대시보드 보기",
    "compare": [
      "구분 | 일반 쇼핑몰 대시보드 | 포근오븐 대시보드",
      "기준 지표 | 매출, 주문 수, 방문자 | 순이익",
      "채널 비교 | 채널별 매출 위주 | 채널별 수익 비교",
      "이익 계산 | 매출 기준으로 확인 | 재료비·배송비·수수료·광고비를 뺀 뒤 계산",
      "광고 성과 | 광고 지표 중심 | 본전 기준과 비교해 광고수익까지 확인",
      "재고 연결 | 별도 화면에서 수량 확인 | 판매 하락으로 손실 예상",
      "화면 순서 | 숫자를 보고 직접 판단 | 먼저 확인할 일을 맨 위에 표시"
    ]
  }
];

// 포트폴리오 데이터 파일
// 관리자 페이지(admin.html)에서 수정하고 저장하면 이 파일이 새로 만들어집니다.
// 직접 고칠 때는 따옴표와 쉼표를 지우지 않도록 주의하세요.
// 마지막 저장: 2026. 12. 21. 오후 9:33:02

const SITE = {
  "name": "SUNNY(하현선)",
  "role": "시각디자이너",
  "intro": "경험으로 기획하고, AI로 속도를 더하는 10년 차 콘텐츠 디자이너입니다.",
  "about": "제안서, 키오스크, 병원 콘텐츠를 14년간 만들며 정보를 쉽게 전달하는 화면을 고민해 왔습니다. 기획부터 디자인, 납품까지 책임지고 마무리합니다. 지금은 AI 도구를 더해 카드뉴스, 상세페이지, 웹사이트를 더 빠르고 완성도 있게 만들고 있습니다.",
  "photo": "images/profile-mxx59lwn.jpg",
  "aboutPhoto": "images/about-mxx59ota.jpg",
  "email": "",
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
      "- 김포시청 환경전광판 ㅣ 2026ㅣ",
      "- 수원매원초등학교 전광판 ㅣ2026ㅣ",
      "- 신영시장 전광판 ㅣ2025ㅣ",
      "- 간석자유시장 전광판 ㅣ2023ㅣ"
    ]
  },
  {
    "id": "kiosk",
    "en1": "Kiosk",
    "en2": "Contents",
    "ko": "키오스크 콘텐츠",
    "desc": "설치 장소와 사용자 흐름에 맞춘 키오스크 화면 구성과 콘텐츠.",
    "career": true,
    "types": []
  },
  {
    "id": "hospital",
    "en1": "Hospital",
    "en2": "Contents",
    "ko": "병원 콘텐츠",
    "desc": "대기실 영상, 안내물, 홍보물 등 병원 환경에 맞춘 콘텐츠.",
    "career": true,
    "types": []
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
    "period": "2015. 01 ~2016. 01",
    "role": "과장",
    "duties": "담당 업무 2~4줄 요약",
    "categories": [
      "proposal",
      "kiosk",
      "hospital"
    ]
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
      "시인성: 함체 표출면에 기울기를 주어 화면이 밝고 선명하게 보이도록 설계",
      "화면 구성: 통합지수 게이지, 수치표, 상태 아이콘, 경보 문구로 정보를 한눈에 파악하도록 구성",
      "색상·마감: 무광 블랙 함체와 용융아연도금 구조물 적용",
      "설치 시안: 함체·구조물 상세도와 현장 설치 이미지로 완성 모습 제시"
    ],
    "result": "",
    "tools": "",
    "timeSaved": "",
    "refined": "",
    "link": "",
    "images": [
      "images/proposal-01-01.jpg",
      "images/proposal-01-02.jpg",
      "images/proposal-01-03.jpg"
    ],
    "visible": true
  },
  {
    "id": "proposal-02",
    "category": "proposal",
    "type": "",
    "title": "제안서 프로젝트 2",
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
    "visible": true
  },
  {
    "id": "proposal-03",
    "category": "proposal",
    "type": "",
    "title": "제안서 프로젝트 3",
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
    "visible": true
  },
  {
    "id": "proposal-04",
    "category": "proposal",
    "type": "",
    "title": "제안서 프로젝트 4",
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
    "visible": true
  },
  {
    "id": "proposal-05",
    "category": "proposal",
    "type": "",
    "title": "제안서 프로젝트 5",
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
    "visible": true
  },
  {
    "id": "kiosk-01",
    "category": "kiosk",
    "type": "",
    "title": "키오스크 콘텐츠 프로젝트 1",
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
    "visible": true
  },
  {
    "id": "kiosk-02",
    "category": "kiosk",
    "type": "",
    "title": "키오스크 콘텐츠 프로젝트 2",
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
    "visible": true
  },
  {
    "id": "kiosk-03",
    "category": "kiosk",
    "type": "",
    "title": "키오스크 콘텐츠 프로젝트 3",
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
    "visible": true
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
    "visible": true
  },
  {
    "id": "hospital-01",
    "category": "hospital",
    "type": "",
    "title": "병원 콘텐츠 프로젝트 1",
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
    "visible": true
  },
  {
    "id": "hospital-02",
    "category": "hospital",
    "type": "",
    "title": "병원 콘텐츠 프로젝트 2",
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
    "visible": true
  },
  {
    "id": "hospital-03",
    "category": "hospital",
    "type": "",
    "title": "병원 콘텐츠 프로젝트 3",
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
    "visible": true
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
    "visible": true
  },
  {
    "id": "ai-01",
    "category": "ai",
    "type": "카드뉴스",
    "title": "병원 건강정보 카드뉴스",
    "summary": "예: 겨울철 독감 예방 5가지",
    "client": "",
    "role": "",
    "overview": "병원 환자와 보호자를 위한 건강정보 카드뉴스 시리즈. 병원 콘텐츠 경력을 AI 작업으로 이어 갑니다.",
    "tasks": [
      "AI로 만든 부분",
      "직접 다듬은 부분",
      "최종 결과물"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [],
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
      "AI로 만든 부분",
      "직접 다듬은 부분",
      "최종 결과물"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [],
    "visible": true
  },
  {
    "id": "ai-03",
    "category": "ai",
    "type": "상세페이지",
    "title": "AI 활용 상품 상세페이지",
    "summary": "이미지와 카피를 AI로, 비포·애프터 비교",
    "client": "",
    "role": "",
    "overview": "실제 또는 가상 상품의 상세페이지. AI로 이미지와 카피를 만든 과정을 비포·애프터로 보여 줍니다.",
    "tasks": [
      "AI로 만든 부분",
      "직접 다듬은 부분",
      "최종 결과물"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [],
    "visible": true
  },
  {
    "id": "ai-04",
    "category": "ai",
    "type": "웹사이트",
    "title": "AI로 만든 랜딩페이지",
    "summary": "병원·카페 소개 사이트 또는 이 포트폴리오",
    "client": "",
    "role": "",
    "overview": "AI로 만든 소개용 랜딩페이지. 병원이나 카페 소개 사이트, 또는 지금 이 포트폴리오 사이트를 사례로 씁니다.",
    "tasks": [
      "AI로 만든 부분",
      "직접 다듬은 부분",
      "최종 결과물"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [],
    "visible": true
  },
  {
    "id": "ai-05",
    "category": "ai",
    "type": "AI 응용",
    "title": "AI로 다시 만든 키오스크·제안서",
    "summary": "기존 경력 작업에 AI 활용을 더한 사례",
    "client": "",
    "role": "",
    "overview": "예전에 만든 키오스크 화면이나 제안서 표지를 AI로 다시 만든 작업. 기존 경력에 AI 활용 능력을 더한 모습을 보여 줍니다.",
    "tasks": [
      "AI로 만든 부분",
      "직접 다듬은 부분",
      "최종 결과물"
    ],
    "result": "",
    "tools": "사용한 AI 도구 이름",
    "timeSaved": "기존 방식 대비 줄어든 작업 시간",
    "refined": "사람이 직접 고친 부분",
    "link": "",
    "images": [],
    "visible": true
  }
];

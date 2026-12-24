// 포트폴리오 화면 그리기
// 내용은 data/projects.js 에서 읽어 옵니다. 이 파일은 고칠 필요가 없어요.
{
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  // 관리자에서 <br>이라고 적어도 줄바꿈으로 처리해요
  const br = v => String(v ?? "").replace(/[ \t]*<br\s*\/?>[ \t]*\n?/gi, "\n");
  const lines = v => esc(br(v)).replace(/\n/g, "<br>");
  const img = (src, alt, lazy = true) => src ? `<img src="${esc(src)}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""}>` : `<span>${esc(alt)}</span>`;
  // 영상(mp4, webm)은 소리 없이 자동으로 반복 재생돼요
  const isVideo = src => /\.(mp4|webm)$/i.test(src || "");
  const video = (src, alt, extra = "") => `<video src="${esc(src)}" aria-label="${esc(alt)}" muted loop playsinline preload="metadata" ${extra}></video>`;
  // 화면에 보일 때만 재생하고, 벗어나면 멈추기
  const watch = new IntersectionObserver(list => list.forEach(({target: v, isIntersecting}) => {
    v.dataset.seen = isIntersecting ? "1" : "";
    if (isIntersecting && !v.classList.contains("wait")) v.play().catch(() => {}); else v.pause();
  }), {threshold: 0.25});
  const autoplay = root => root.querySelectorAll("video[data-auto]").forEach(v => { v.muted = true; watch.observe(v); });
  // 카드에 영상이 여러 개면 하나가 끝날 때 다음 영상으로 이어서 재생하기
  const cardVideos = p => p.images.filter(isVideo).map((src, k) => video(src, `${p.title} 영상 ${k + 1}`, `data-auto${k ? ' class="wait"' : ""}`)).join("");
  const playInTurn = ph => {
    const vs = [...ph.querySelectorAll("video")];
    if (vs.length < 2) return;
    ph.classList.add("reel");
    vs.forEach((v, k) => {
      v.loop = false;
      v.addEventListener("ended", () => {
        // 불러오지 못한 영상은 건너뛰기
        let next = v;
        for (let i = 1; i <= vs.length; i++) { const c = vs[(k + i) % vs.length]; if (!c.error && c.isConnected) { next = c; break; } }
        next.currentTime = 0;
        if (next === v) { if (v.dataset.seen) v.play().catch(() => {}); return; }
        next.addEventListener("playing", () => v.classList.add("wait"), {once: true});
        next.classList.remove("wait");
        if (next.dataset.seen) next.play().catch(() => {});
      });
    });
  };
  const shown = PROJECTS.filter(p => p.visible !== false);
  const catNo = i => String(i + 1).padStart(2, "0");

  // 메뉴, 첫 화면
  $("nav").innerHTML = `<a href="#about">ABOUT</a>` + CATEGORIES.map(c => `<a href="#${esc(c.id)}">${esc(c.ko)}</a>`).join("") + `<a href="#contact">CONTACT</a>`;
  $("who").textContent = [SITE.name, SITE.role].filter(Boolean).join(" · ");
  $("intro").textContent = SITE.intro;
  $("photo").innerHTML = img(SITE.photo, "프로필 사진", false);
  $("meta-cats").textContent = CATEGORIES.map(c => c.ko).join(" · ");
  $("meta-year").textContent = new Date().getFullYear();

  // 첫 화면 사진 높이를 왼쪽 글자 묶음(작은 제목 ~ 작업물 보기 버튼) 높이에 맞추기
  const heroText = document.querySelector(".hero .wrap > div");
  if (heroText) {
    const fit = () => {
      const meta = document.querySelector(".hero .meta");
      const h = heroText.getBoundingClientRect().height - (meta ? meta.getBoundingClientRect().height + 8 : 0);
      document.documentElement.style.setProperty("--hero-h", Math.max(240, Math.round(h)) + "px");
    };
    const heroRO = new ResizeObserver(fit); heroRO.observe(heroText); fit();
  }

  // ABOUT 사진 높이를 ABOUT ME 제목 높이에 맞추기
  const aboutTitle = document.querySelector(".about .big");
  if (aboutTitle) {
    const fitAbout = () => document.documentElement.style.setProperty("--about-h", Math.max(200, Math.round(aboutTitle.getBoundingClientRect().height)) + "px");
    const aboutRO = new ResizeObserver(fitAbout); aboutRO.observe(aboutTitle); fitAbout();
  }

  // 목차
  $("toc").innerHTML = CATEGORIES.map((c, i) =>
    `<li><a href="#${esc(c.id)}"><em>${catNo(i)}</em><b>${esc(c.ko)}</b><span>대표 프로젝트</span></a></li>`).join("") +
    `<li><a href="#about"><em>+</em><b>자기소개 · 경력</b><span>ABOUT</span></a></li>`;

  // 소개, 전체 경력
  $("about-photo").innerHTML = img(SITE.aboutPhoto, "작업 사진");
  // 소개 글의 첫 문단(빈 줄 전까지)은 볼드로 보여 줘요. 빈 줄이 없으면 첫 줄만 볼드예요
  $("about-text").innerHTML = lines(SITE.about).replace(/^.+?(?=<br>\s*<br>)|^.+?(?=<br>|$)/, "<b>$&</b>");
  // 일하는 방식: 관리자 "소개" 칸에서 고쳐요. 아직 저장한 적이 없으면 아래 문구를 보여 줘요
  const creed = {...{
    creedTitle: "AI의 속도에\n사람의 안목을 더합니다",
    creedText: "AI로 누구나 쉽게 만드는 시대, 차이는 판단력에서 나온다고 생각합니다\n카드뉴스, 제안서, 쇼핑몰, 영상까지 AI를 폭넓게 활용하되, 문제를 진단하고 기준을 세워 완성하는 일은 직접 합니다",
    creedSteps: ["기획 | 무엇을, 왜 만드는지 먼저 정의합니다", "활용 | 작업에 맞는 AI 도구를 골라 씁니다", "검증 | 사실을 확인하고 완성도를 책임집니다"]
  }, ...SITE};
  const creedSteps = (creed.creedSteps || []).map(l => l.split("|").map(v => v.trim())).filter(([k]) => k);
  // 제목에 빈 줄이 있으면 빈 줄 위쪽을 ME와 같은 색으로 더 크게 보여 줘요
  const [creedTop, ...creedRest] = String(creed.creedTitle || "").trim().split(/\n\s*\n/);
  const creedTitle = creedRest.length ? `<span>${lines(creedTop)}</span>${lines(creedRest.join("\n\n"))}` : lines(creedTop);
  // 본문의 첫 문장은 볼드. 여러 줄로 나눠 적어도 마침표가 나올 때까지 한 문장으로 묶어요
  const creedLines = br(creed.creedText).split("\n").map(t => t.trim()).filter(Boolean);
  const leadLen = creedLines.findIndex(t => /[.!?]$/.test(t)) + 1 || 1;
  const creedParas = `<p class="lead">${creedLines.slice(0, leadLen).map(esc).join("<br>")}</p>` + creedLines.slice(leadLen).map(t => `<p>${esc(t)}</p>`).join("");
  const creedBox = document.createElement("div"); creedBox.className = "creed";
  creedBox.innerHTML = (creed.creedTitle ? `<h3>${creedTitle}</h3>` : "") +
    (creed.creedText ? `<div class="creed-text">${creedParas}</div>` : "") +
    (creedSteps.length ? `<dl>${creedSteps.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "");
  if (creedBox.innerHTML) document.querySelector(".about .wrap").append(creedBox);
  const catName = id => CATEGORIES.find(c => c.id === id)?.ko || "";
  // 경력 설명: 관리자 "담당 업무"에 적은 글을 그대로 보여 줘요. 비어 있으면 카테고리 이름, 직책과 똑같은 글이면 생략해요
  const careerNote = r => {
    const text = String(r.duties || "").trim();
    if (!text) return esc(r.categories.map(catName).join(", "));
    return text === String(r.role || "").trim() ? "" : lines(text);
  };
  $("timeline").innerHTML = CAREERS.map(r =>
    `<div><span>${esc(r.period)}</span><p style="margin:0">${esc(r.company)} · ${esc(r.role)}<br><small class="muted">${careerNote(r)}</small></p></div>`).join("");

  // 분야별 섹션
  const careerTable = c => {
    const rows = CAREERS.filter(r => r.categories.includes(c.id));
    if (!c.career || !rows.length) return "";
    return `<table class="career"><caption>${esc(c.ko)} 경력</caption>
      <thead><tr><th></th><th>회사</th><th>기간</th><th>역할 · 담당 업무</th></tr></thead>
      <tbody>${rows.map((r, i) => `<tr><td><span class="n">${i + 1}</span></td><td><b>${esc(r.company)}</b></td><td>${esc(r.period)}</td><td>${esc(r.role)}<br><span class="muted">${lines(r.duties)}</span></td></tr>`).join("")}</tbody></table>`;
  };
  const historyList = c => !(c.history || []).length ? "" : `<div class="history"><h4>대표 프로젝트</h4><ol>${c.history.map(line => {
      const [name, when, who] = line.replace(/^[-·•\s]+/, "").split("|").map(x => x.trim()).filter(Boolean);
      return `<li><b>${esc(name)}</b>${when ? `<span>${esc(when)}</span>` : ""}${who ? `<span>${esc(who)}</span>` : ""}</li>`;
    }).join("")}</ol></div>`;
  const card = p => `<button type="button" class="card" data-id="${esc(p.id)}" data-type="${esc(p.type)}">
      <div class="ph">${isVideo(p.images[0]) ? cardVideos(p) : img(p.images[0], p.title + " 대표 이미지")}</div>
      ${p.type ? `<small>${esc(p.type)}</small>` : ""}
      <h4>${esc(p.title)}</h4>
      <p class="muted">${esc(p.summary)}</p>
    </button>`;
  // AI 제작 과정 예시: 관리자 "AI 예시" 탭에서 고쳐요. 채운 칸만 보여요
  const STAGES = ["초기 시안", "1차 수정", "최종 시안"], STEPS = ["기획", "AI 시안 생성", "수정", "최종 검수"];
  // 단계 아이콘: 목표, 반짝임, 연필, 체크
  const ICONS = [
    `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/>`,
    `<path d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8zM18.5 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/>`,
    `<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5zM14.5 6l3.5 3.5"/>`,
    `<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.2 9.5"/>`
  ];
  // 예시는 여러 개를 넣을 수 있고, 넣은 순서대로 보여요 (예전 데이터의 EXAMPLE 하나도 그대로 읽어요)
  const EX = typeof EXAMPLES !== "undefined" ? EXAMPLES : typeof EXAMPLE !== "undefined" ? [EXAMPLE] : [];
  const okLink = v => /^https:\/\//.test(v || "") || /^[\w-]+(\/[\w-]+)*\.html$/.test(v || "");
  const example = c => EX.filter(x => x && x.visible !== false && x.category === c.id).map(x => {
    const stages = STAGES.map((name, k) => ({name, ...(x.stages?.[k] || {})})).filter(s => s.image);
    const steps = STEPS.map((name, k) => [name, x.steps?.[k]]).filter(([, v]) => v);
    const facts = [["AI가 한 일", x.ai], ["직접 한 일", x.hand], ["사용 도구", x.tools], ["시간 단축", x.timeSaved]].filter(([, v]) => v);
    // 비교표: 한 줄에 "항목 | 왼쪽 | 오른쪽", 첫 줄은 제목
    const [cmpHead, ...cmpRows] = (x.compare || []).map(l => l.split("|").map(v => v.trim())).filter(r => r.length > 1);
    return `<article class="example${x.wide ? " wide" : ""}">
      <header><small>AI 제작 과정</small><h3>${esc(x.title)}</h3>${x.summary ? `<p class="muted">${lines(x.summary)}</p>` : ""}</header>
      ${cmpRows.length ? `<table class="ex-table ex-cmp"><thead><tr>${cmpHead.map(v => `<th scope="col">${esc(v)}</th>`).join("")}</tr></thead><tbody>${cmpRows.map(([k, ...v]) => `<tr><th scope="row">${esc(k)}</th>${v.map(t => `<td>${esc(t)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : ""}
      ${stages.length ? `<div class="ex-stages">${stages.map(s => `<figure><button type="button" class="ex-zoom" aria-label="${esc(x.title)} ${s.name} 원본 크기로 보기"><img src="${esc(s.image)}" alt="${esc(x.title)} ${s.name}" loading="lazy"></button><figcaption><b>${s.name}</b>${s.ask ? `<q>${lines(s.ask)}</q>` : ""}${s.note ? `<span>${lines(s.note)}</span>` : ""}</figcaption></figure>`).join("")}</div>` : ""}
      ${okLink(x.link) ? `<a class="ex-link" href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.linkText || "결과물 보기")} ↗</a>` : ""}
      ${steps.length ? `<ol class="ex-flow">${steps.map(([k, v]) => `<li><div class="arrow"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[STEPS.indexOf(k)]}</svg><b>${k}</b></div><p>${lines(v)}</p></li>`).join("")}</ol>` : ""}
      ${facts.length ? `<table class="ex-table"><tbody>${facts.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${lines(v)}</td></tr>`).join("")}</tbody></table>` : ""}
    </article>`;
  }).join("");
  $("cats").innerHTML = CATEGORIES.map((c, i) => {
    const list = shown.filter(p => p.category === c.id);
    const types = (c.types || []).filter(t => list.some(p => p.type === t));
    return `<section class="cat${i % 2 ? " dark" : ""}" id="${esc(c.id)}">
      <div class="wrap">
        <div class="cat-head">
          <div><p class="no">${catNo(i)}</p><h2 class="big">${esc(c.en1)}<br><span>${esc(c.en2)}</span></h2></div>
          <div><h3>${esc(c.ko)}</h3><p class="muted">${lines(c.desc)}</p></div>
        </div>
        ${careerTable(c)}
        ${historyList(c)}
        ${example(c)}
        ${types.length ? `<div class="chips" role="group" aria-label="${esc(c.ko)} 유형">${["전체", ...types].map((t, k) => `<button type="button" aria-pressed="${k === 0}" data-f="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}
        <div class="grid">${list.map(card).join("") || `<p class="empty">곧 작업물이 올라옵니다.</p>`}</div>
      </div>
    </section>`;
  }).join("");

  document.querySelectorAll(".card .ph").forEach(playInTurn);
  autoplay($("cats"));

  document.querySelectorAll(".chips").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    g.nextElementSibling.querySelectorAll(".card").forEach(c => c.hidden = b.dataset.f !== "전체" && c.dataset.type !== b.dataset.f);
  }));

  // 제작 과정 이미지: 누르면 화면 전체에서 원본 크기로 보기
  const full = document.createElement("dialog"); full.className = "full";
  full.innerHTML = `<div class="full-top"><b></b><button type="button" class="x" aria-label="닫기">✕</button></div><div class="full-body" tabindex="0"><img alt=""></div>`;
  document.body.append(full);
  $("cats").addEventListener("click", e => {
    const im = e.target.closest(".ex-zoom")?.querySelector("img"); if (!im) return;
    const big = full.querySelector("img"); big.src = im.src; big.alt = im.alt;
    full.querySelector("b").textContent = im.alt;
    full.showModal(); full.querySelector(".full-body").scrollTo(0, 0); document.body.style.overflow = "hidden";
  });
  full.querySelector(".x").addEventListener("click", () => full.close());
  full.addEventListener("close", () => { document.body.style.overflow = ""; });

  // 연락처
  const contacts = [];
  if (SITE.email) contacts.push(["EMAIL", `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`]);
  (SITE.sns || []).forEach(s => s.url && /^https:\/\//.test(s.url) && contacts.push([esc(s.name || "SNS"), `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url.replace(/^https:\/\//, ""))}</a>`]));
  $("contact-list").innerHTML = contacts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("") || `<div><dt>EMAIL</dt><dd>관리자 페이지에서 이메일을 입력해 주세요</dd></div>`;
  $("footer").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;

  // 사진 파일을 못 찾으면 깨진 아이콘 대신 안내 글자
  document.addEventListener("error", e => {
    const im = e.target;
    if (!["IMG", "VIDEO"].includes(im.tagName) || im.dataset.missing) return;
    im.dataset.missing = 1;
    const box = document.createElement("span"); box.className = "missing"; box.textContent = (im.tagName === "VIDEO" ? "영상" : "이미지") + " 파일 없음: " + im.getAttribute("src").replace("images/", "");
    im.replaceWith(box);
  }, true);

  // 상세 팝업
  const modal = $("modal"), slides = $("slides"), thumbs = $("thumbs");
  let n = 0, cur = 0, opener = null;
  const two = k => String(k).padStart(2, "0");
  const mark = () => { $("count").textContent = `${cur + 1} / ${n}`; [...thumbs.children].forEach((b, k) => b.setAttribute("aria-current", k === cur)); };
  const go = k => { cur = Math.max(0, Math.min(n - 1, k)); slides.children[cur]?.scrollIntoView({block: "nearest", inline: "start"}); mark(); };
  slides.addEventListener("scroll", () => { const k = Math.round(slides.scrollLeft / slides.clientWidth); if (k !== cur) { cur = k; mark(); } });
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${lines(v)}</dd>` : "";
  let sec = 0;
  const part = (k, v) => v ? `<section><h4>${k}</h4><p>${lines(v)}</p></section>` : "";

  document.addEventListener("click", e => {
    const el = e.target.closest(".card"); if (!el) return;
    const p = PROJECTS.find(x => x.id === el.dataset.id); if (!p) return;
    const c = CATEGORIES.find(x => x.id === p.category), i = CATEGORIES.indexOf(c);
    opener = el; cur = 0;
    const pics = p.images.length ? p.images : [""];
    n = pics.length;
    slides.innerHTML = pics.map((src, k) => isVideo(src) ? video(src, `${p.title} 영상 ${k + 1}`, "controls data-auto") : src ? `<img src="${esc(src)}" alt="${esc(p.title)} 이미지 ${k + 1}">` : `<div class="ph">이미지 준비 중</div>`).join("");
    thumbs.innerHTML = n > 1 ? pics.map((src, k) => `<button type="button" aria-label="이미지 ${k + 1} 보기">${isVideo(src) ? video(src, "", "data-auto") : src ? `<img src="${esc(src)}" alt="">` : k + 1}</button>`).join("") : "";
    $("m-ctrl").hidden = n < 2;
    $("m-cat").innerHTML = `${esc(c?.ko || "")}${p.type ? " · " + esc(p.type) : ""}`;
    $("m-title").textContent = p.title;
    sec = 0;
    $("m-body").innerHTML = part("개요", p.overview) +
      (p.tasks?.length ? `<section><h4>${p.category === "ai" ? "작업 과정" : "내가 한 일"}</h4><ul>${p.tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>` : "") +
      part("결과", p.result) + (p.link && /^https:\/\//.test(p.link) ? `<a class="out" href="${esc(p.link)}" target="_blank" rel="noopener">사이트 보기 ↗</a>` : "");
    modal.hidden = false; modal.querySelector(".box").scrollTop = 0; document.body.style.overflow = "hidden";
    slides.scrollLeft = 0; mark(); autoplay(slides); autoplay(thumbs); $("close").focus();
  });
  thumbs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go([...thumbs.children].indexOf(b)); });
  $("prev").addEventListener("click", () => go(cur - 1));
  $("next").addEventListener("click", () => go(cur + 1));
  const close = () => { [...slides.querySelectorAll("video"), ...thumbs.querySelectorAll("video")].forEach(v => { watch.unobserve(v); v.pause(); }); modal.hidden = true; document.body.style.overflow = ""; opener?.focus(); };
  $("close").addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") go(cur - 1);
    if (e.key === "ArrowRight") go(cur + 1);
  });
}

// 5회차 (12/1) 슬라이드 생성: node build/session5_slides.js [출력 경로]
// 내용 기준: build/session5/outline.md
const path = require("path");
const { THEME, HEX, W, H, M, newDeck, makeKit } = require("./lib/deck");
const { prepare } = require("./lib/images");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

// REFS=1 이면 레퍼런스 캡처를 넣은 수업용 버전을 private/ 에 만든다 (공개 저장소에는 빈칸 버전만)
const REFS = process.env.REFS === "1";
const OUT = process.argv[2] || (REFS
  ? path.join(__dirname, "..", "private", "5회차_카테고리AtoZ_말하는만드는영상_슬라이드_레퍼런스포함.pptx")
  : path.join(__dirname, "..", "lectures", "05", "5회차_카테고리AtoZ_말하는만드는영상_슬라이드.pptx"));
const REF_DIR = path.join(__dirname, "..", "private", "refs", "s5");
const REF = {
  talk: { file: "ref_talk.jpg", ar: 1957 / 1306, name: "뜬뜬 DdeunDdeun · 핑계고", url: "https://www.youtube.com/@ddeunddeun" },
  live: { file: "ref_live.jpg", ar: 2000 / 1134, name: "달수네라이브 · 라이브 방송 속 상품 판매", url: "https://www.youtube.com/channel/UCRDowcnvz5ZVh-3NVAdfiqg" },
  aidrama: { file: "ref_aidrama.jpg", ar: 1963 / 1293, name: "씬나루 AI Studio · 장군님 출근하십니다", url: "https://www.youtube.com/@SceneNaruStudio" },
  channel: { file: "ref_channel.jpg", ar: 1995 / 1465, name: "CONNECT AI LAB", url: "https://www.youtube.com/@CONNECT-AI-LAB" },
};
const CW = W - 2 * M;
const TOTAL = 6; // 따라하기 수

const IMAGE_SPECS = {
  img01: { kind: "photo", fallback: "gradient", seed: 0 },
  img02: { kind: "photo", fallback: "gradient", seed: 1 },
  img03: { kind: "photo", fallback: "gradient", seed: 2 },
  img04: { kind: "photo", fallback: "gradient", seed: 3 },
  img05: { kind: "photo", fallback: "gradient", seed: 1 },
  img06: { kind: "photo", fallback: "gradient", seed: 2 },
  img07: { kind: "photo", fallback: "gradient", seed: 0 },
  img08: { kind: "photo", fallback: "gradient", seed: 3 },
};

async function main() {
  const img = await prepare("s5", IMAGE_SPECS);
  if (img.missing.length) console.log("이미지 없음(그라데이션으로 대체):", img.missing.join(", "));

  const FOOTER = "AI콘텐츠 크리에이터 실무 · 촬영편집 5회차 — 카테고리 A to Z ② 말하는 · 만드는 영상";
  const { pres, C } = newDeck({ title: "촬영편집 5회차 — 카테고리 A to Z ②", footer: FOOTER });
  const k = makeKit(pres, C);
  const { S } = k;
  let sec = "시작";
  let period = 0;
  let periodName = "시작";

  const content = (title, notes, part) => {
    const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: sec });
    k.kicker(s, (period ? `${period}교시 · ${periodName}` : "5회차 · 카테고리 A to Z ②") + (part ? `  ·  ${part}` : ""));
    if (period) k.progress(s, period);
    s.addText(title, { placeholder: "title" });
    if (notes) s.addNotes(notes.trim());
    return s;
  };
  const fullBleed = (s, key) => {
    const a = img.aspect[key];
    if (a && a < 1.2) {
      const w = Math.min(H * a, 4.3), x = W - w;
      s.addImage({ path: img[key], x, y: 0, w, h: H, sizing: { type: "cover", w, h: H } });
      s.addImage({ path: img.edge, x: x - 0.02, y: 0, w: 1.6, h: H });
      return;
    }
    s.addImage({ path: img[key], x: 0, y: 0, w: W, h: H, sizing: { type: "cover", w: W, h: H } });
    s.addImage({ path: img.overlay, x: 0, y: 0, w: W, h: H });
  };
  const divider = (n, title, sub, imgKey, notes) => {
    period = n;
    periodName = title;
    sec = `${n}교시 ${title}`;
    pres.addSection({ title: sec });
    const s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: sec });
    fullBleed(s, imgKey);
    k.text(s, String(n).padStart(2, "0"), { x: M, y: 1.45, w: 4, h: 1.9, fontSize: 110, bold: true, color: C.accent1, valign: "bottom" });
    k.text(s, `${n}교시`, { x: M + 0.08, y: 1.15, w: 3, h: 0.35, fontSize: 14, bold: true, color: C.accent6, charSpacing: 2 });
    s.addText(title, { placeholder: "title" });
    s.addText(sub, { placeholder: "body" });
    if (notes) s.addNotes(notes.trim());
    return s;
  };
  const statement = (title, body, notes) => {
    const s = pres.addSlide({ masterName: "STATEMENT", sectionTitle: sec });
    s.addText(title, { placeholder: "title" });
    if (body) s.addText(body, { placeholder: "body" });
    if (notes) s.addNotes(notes.trim());
    return s;
  };
  const cols = (n, gap = 0.3) => ({ w: (CW - (n - 1) * gap) / n, x: (i) => M + i * ((CW - (n - 1) * gap) / n + gap) });
  const pill = (s, text, fill = C.accent2, w = 1.9) => {
    s.addShape(S.roundRect, { x: W - M - w, y: 0.95, w, h: 0.38, rectRadius: 0.19, fill: { color: fill }, line: { type: "none" } });
    k.text(s, text, { x: W - M - w, y: 0.95, w, h: 0.38, fontSize: 12, bold: true, color: fill === C.accent1 ? C.text1 : C.background1, align: "center", valign: "middle" });
  };
  // 단계 표시 (A~G)
  const STEP = { A: "A 정의", B: "B 레퍼런스", C: "C 기획", D: "D 촬영", E: "E 편집", F: "F 발행", G: "G 체크" };
  const step = (s, key) => pill(s, STEP[key], key === "E" ? C.accent1 : C.text2, 1.7);

  // 따라하기: 왼쪽 클릭 순서, 오른쪽 확인 카드
  const follow = (n, title, steps, check, notes) => {
    const s = content(`따라하기 ${String(n).padStart(2, "0")} · ${title}`, notes, `따라하기 ${n} / ${TOTAL}`);
    pill(s, `따라하기 ${String(n).padStart(2, "0")} / ${TOTAL}`, C.accent1, 2.2);
    const lw = 7.6;
    const rh = Math.min(0.72, 4.45 / steps.length);
    steps.forEach((st, i) => {
      const y = 1.72 + i * rh;
      k.card(s, M, y, lw, rh - 0.1, { fill: i % 2 ? "FFFFFF" : C.background2, line: i % 2 ? "DDE4E0" : undefined });
      k.badge(s, M + 0.18, y + (rh - 0.1 - 0.44) / 2, 0.44, i + 1, { fontSize: 13 });
      k.text(s, st, { x: M + 0.8, y, w: lw - 1.0, h: rh - 0.1, fontSize: 14, valign: "middle" });
    });
    const rx = M + lw + 0.3, rw = W - M - rx, cy = 1.72, ch = 6.2 - cy;
    k.card(s, rx, cy, rw, ch, { fill: C.text2 });
    k.text(s, "확인", { x: rx + 0.3, y: cy + 0.15, w: rw - 0.6, h: 0.35, fontSize: 14, bold: true, color: C.accent1 });
    k.text(s, check, { x: rx + 0.3, y: cy + 0.5, w: rw - 0.6, h: ch - 1.05, fontSize: 18, bold: true, color: C.background1, valign: "top" });
    k.text(s, "내 화면이 같아지면 완료 카드", { x: rx + 0.3, y: cy + ch - 0.5, w: rw - 0.6, h: 0.35, fontSize: 11.5, color: C.accent6 });
    return s;
  };

  // 구조 타임라인: segs = [[이름, 설명, 비율]]
  const structure = (s, segs, y = 2.0, h = 1.15, total) => {
    h = 2.3;
    const sum = segs.reduce((a, b) => a + b[2], 0);
    const palette = [C.text2, C.accent2, "3E6B57", C.accent1, "6E8F7E", "B9A26A"];
    let x = M;
    segs.forEach(([name, sub, wgt], i) => {
      const w = (CW * wgt) / sum;
      const fill = palette[i % palette.length];
      const col = fill === C.accent1 ? C.text1 : C.background1;
      s.addShape(S.rect, { x, y, w: w - 0.05, h, fill: { color: fill }, line: { type: "none" } });
      k.text(s, name, { x: x + 0.14, y: y + 0.16, w: w - 0.3, h: 0.5, fontSize: w < 1.6 ? 14 : 17, bold: true, color: col });
      k.text(s, sub, { x: x + 0.14, y: y + 0.75, w: w - 0.28, h: h - 0.9, fontSize: w < 1.6 ? 11.5 : 13, color: col, valign: "top" });
      x += w;
    });
    if (total) k.text(s, total, { x: M, y: y - 0.42, w: CW, h: 0.35, fontSize: 12, bold: true, color: C.accent2, align: "right" });
  };

  // 레퍼런스 해부 슬라이드 (영상은 강사가 넣기)
  const reference = (title, notes, look, refKey) => {
    const r = refKey && REF[refKey];
    const s = content(title, (r ? `[레퍼런스] ${r.name} — ${r.url}\n` : "") + notes, "레퍼런스");
    step(s, "B");
    const bw = 6.6, bh = 3.6;
    s.addShape(S.roundRect, { x: M, y: 1.7, w: bw, h: bh, rectRadius: 0.12, fill: { color: "F4F6F5" }, line: { color: "B9C6BF", width: 1.25, dashType: "dash" } });
    if (REFS && r) {
      const ih = bh - 0.78, iw0 = bw - 0.3;
      let w = iw0, h = w / r.ar;
      if (h > ih) { h = ih; w = h * r.ar; }
      s.addImage({ path: path.join(REF_DIR, r.file), x: M + (bw - w) / 2, y: 1.85, w, h });
      k.text(s, r.name, { x: M + 0.2, y: 1.7 + bh - 0.5, w: bw - 0.4, h: 0.22, fontSize: 11.5, bold: true, color: C.text1 });
      s.addText(r.url, { x: M + 0.2, y: 1.7 + bh - 0.28, w: bw - 0.4, h: 0.22, fontSize: 10, color: C.accent2, hyperlink: { url: r.url }, margin: 0 });
    } else {
      k.text(s, "레퍼런스 영상 캡처 · 링크\n(강사가 골라 넣기)" + (r ? `\n\n${r.name}` : ""), { x: M, y: 1.7, w: bw, h: bh, fontSize: 16, bold: true, color: C.accent5, align: "center", valign: "middle" });
    }
    const rx = M + bw + 0.35, rw = W - M - rx;
    k.text(s, "보면서 찾을 것", { x: rx, y: 1.7, w: rw, h: 0.4, fontSize: 15, bold: true, color: C.accent2 });
    look.forEach((t, i) => k.row(s, rx, 2.2 + i * 0.8, rw, 0.68, { n: i + 1, head: t, body: "", headW: rw - 0.9 }));
    // 빈 타임라인
    const ty = 5.6;
    s.addShape(S.rect, { x: M, y: ty, w: CW, h: 0.38, fill: { color: "FFFFFF" }, line: { color: "B9C6BF", width: 1 } });
    for (let i = 1; i < 10; i++) s.addShape(S.line, { x: M + (CW * i) / 10, y: ty, w: 0, h: 0.38, line: { color: "DDE4E0", width: 0.75 } });
    k.text(s, "0초", { x: M, y: ty + 0.42, w: 1, h: 0.3, fontSize: 10.5, color: C.accent5 });
    k.text(s, "끝", { x: W - M - 1, y: ty + 0.42, w: 1, h: 0.3, fontSize: 10.5, color: C.accent5, align: "right" });
    k.text(s, "타임라인에 구간을 그려 보기 (몇 초에 무엇이)", { x: M + 2, y: ty + 0.42, w: CW - 4, h: 0.3, fontSize: 10.5, color: C.accent5, align: "center" });
    return s;
  };

  // G 체크 + 카테고리 카드 요약
  const checkCard = (title, notes, checks, card) => {
    const s = content(title, notes, "체크");
    step(s, "G");
    const lw = 6.4;
    checks.forEach((t, i) => {
      const y = 1.75 + i * 0.86;
      k.card(s, M, y, lw, 0.74, { fill: i % 2 ? "FFFFFF" : C.background2, line: i % 2 ? "DDE4E0" : undefined });
      k.text(s, "☐", { x: M + 0.2, y, w: 0.45, h: 0.74, fontSize: 18, bold: true, color: C.accent1, valign: "middle" });
      k.text(s, t, { x: M + 0.7, y, w: lw - 0.9, h: 0.74, fontSize: 14.5, valign: "middle" });
    });
    const rx = M + lw + 0.3, rw = W - M - rx;
    k.card(s, rx, 1.75, rw, 4.3, { fill: C.text2 });
    k.text(s, "카테고리 카드 한 장 요약", { x: rx + 0.3, y: 1.9, w: rw - 0.6, h: 0.38, fontSize: 14, bold: true, color: C.accent1 });
    card.forEach(([h, b], i) => {
      const y = 2.35 + i * 0.6;
      k.text(s, h, { x: rx + 0.3, y, w: 0.5, h: 0.5, fontSize: 15, bold: true, color: C.accent1, valign: "middle" });
      k.text(s, b, { x: rx + 0.8, y, w: rw - 1.1, h: 0.5, fontSize: 12.5, color: C.background1, valign: "middle" });
    });
    return s;
  };

  // ───────────────────────── 시작 ─────────────────────────
  pres.addSection({ title: sec });
  {
    const s = pres.addSlide({ masterName: "COVER", sectionTitle: sec });
    fullBleed(s, "img01");
    k.text(s, "AI콘텐츠 크리에이터 실무 · 촬영편집", { x: M, y: 1.7, w: 8, h: 0.4, fontSize: 15, bold: true, color: C.accent1, charSpacing: 1 });
    s.addText("5회차\n카테고리 A to Z ②", { placeholder: "title" });
    s.addText("말하는 · 만드는 영상 — CapCut으로 끝까지 완성하기", { placeholder: "body" });
    k.text(s, "2026. 12. 1 (화)  ·  1공학관", { x: M, y: 6.5, w: 8, h: 0.35, fontSize: 13, color: "C9D3CE" });
    s.addNotes(`[시작 전] CapCut 로그인 · 폰 배터리 확인. 4회차 브이로그 프로젝트를 열 수 있는지, AI 드라마 재료 폴더(공용)가 보이는지 확인.
오늘은 CapCut 실습이 중심입니다: 4회차에 못 끝낸 브이로그와 AI 상품 영상을 마무리하고, 새로 AI 드라마 한 편을 편집합니다. ⑤ 토크 · 인터뷰와 ⑥ 라이브는 레퍼런스로 보고, 대표작은 만드는 법만 배워서 6회차에 만듭니다.`);
  }
  {
    const s = content("오늘의 흐름", `오늘은 만드는 날이 아니라 "완성하는 날". 실습 세 개(브이로그 · AI 상품 영상 · AI 드라마)를 CapCut으로 끝까지. 교시 시각은 유동적. 각자 실습하되 막히면 옆자리와 서로 돕기.`);
    k.card(s, M, 1.8, 3.4, 4.75, { fill: C.text2 });
    k.text(s, "오늘 남는 것", { x: M + 0.35, y: 2.05, w: 2.9, h: 0.4, fontSize: 14, bold: true, color: C.accent6 });
    k.text(s, "완성 영상\n세 편", { x: M + 0.35, y: 2.5, w: 2.9, h: 1.4, fontSize: 28, bold: true, color: C.accent1 });
    k.text(s, "브이로그 롱폼\nAI 상품 릴스 15초\nAI 드라마 2~3분", { x: M + 0.35, y: 4.0, w: 2.9, h: 1.3, fontSize: 14, color: C.background1 });
    k.text(s, "+ 6회차 대표작 준비", { x: M + 0.35, y: 5.7, w: 2.9, h: 0.5, fontSize: 13, bold: true, color: C.accent6 });
    const rows = [["브이로그 이어서", "완성 · 내보내기", "실습"], ["AI 상품 영상", "15초 릴스", "실습"], ["⑤ 토크 · 인터뷰 · ⑥ 라이브", "레퍼런스로 보기", "설명"], ["⑦ AI 영상 · AI 드라마", "만드는 과정 · 편집 설계", "설명"], ["AI 드라마 편집", "한 편 완성", "실습"], ["대표작 만드는 법", "6회차 준비", "설명"], ["업로드 · 6회차 준비", "링크 · 재료", "정리"]];
    const x0 = M + 3.7, rw = CW - 3.7, rh = 0.6, gap = 0.08;
    rows.forEach(([what, out, tag], i) => {
      const y = 1.8 + i * (rh + gap);
      k.card(s, x0, y, rw, rh, { fill: tag === "실습" ? "FBF3DF" : i % 2 ? "FFFFFF" : C.background2 });
      k.text(s, `${i + 1}교시`, { x: x0 + 0.25, y, w: 1.0, h: rh, fontSize: 14, bold: true, color: C.accent1, valign: "middle" });
      k.text(s, what, { x: x0 + 1.3, y, w: 4.6, h: rh, fontSize: 15, bold: true, valign: "middle" });
      k.text(s, tag, { x: x0 + 5.9, y, w: 0.9, h: rh, fontSize: 12, bold: true, color: tag === "실습" ? C.accent2 : C.accent5, valign: "middle" });
      k.text(s, out, { x: x0 + 6.8, y, w: rw - 7.0, h: rh, fontSize: 13, color: C.accent5, valign: "middle", align: "right" });
    });
  }
  {
    const s = content("4회차 → 5회차 → 6회차", `4회차에 메인 스타일을 정했고, 오늘은 남은 카테고리를 보면서 CapCut 실력을 끝까지 올립니다. 대표작은 6회차에 만듭니다. 오늘 배우는 것 중에 더 맞는 카테고리가 있으면 메인 스타일을 바꿔도 됩니다.`);
    const v = [["FaVideo", "4회차 · 보여주는 영상", "① 브이로그 ② 정보성 · 리뷰 ③ 상품 이미지 ④ 공감 상황극 → 메인 스타일 정하기"], ["FaMagic", "5회차 · 말하는 · 만드는 영상", "⑤ 토크 · 인터뷰 ⑥ 라이브커머스 ⑦ AI 영상 + CapCut 실습 세 편 완성"], ["FaStar", "6회차 · 대표작", "메인 스타일로 한 편 만들기 — 재료는 오늘 끝에 정해서 챙겨 오기"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 2.6, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 14, dark: i === 2 });
    k.card(s, M, 4.7, CW, 0.95, { fill: C.background2 });
    k.text(s, "오늘의 원칙: 새로 찍기보다 끝까지 완성하기 — 내보내기 버튼까지 누르는 날", { x: M + 0.3, y: 4.7, w: CW - 0.6, h: 0.95, fontSize: 17, bold: true, valign: "middle" });
    k.takeaway(s, "완성한 세 편이 6회차 대표작의 연습이자 재료가 된다", 5.95);
  }

  // ───────────────────────── 1교시 ─────────────────────────
  divider(1, "브이로그 이어서", "4회차에 찍은 하루를 끝까지 — 다듬고, 소리 맞추고, 내보내기", "img02", `목표: 지난 시간 진도 점검 → 따라하기 01(첫 3초 · 타이틀 · 전환 · 소리 · 자막) → 꼭 넣을 것 체크 → 내보내기. 재료는 4회차 내 컷 또는 강사 촬영본(공용 폴더) 중 선택.`);
  {
    const s = content("브이로그 · 지난 시간 어디까지?", `각자 4회차 프로젝트를 열고 어디까지 했는지 체크. 프로젝트가 없거나 미디어가 끊겼으면(미디어 없음) 강사 촬영본으로 새로 시작해도 됩니다. 진도가 다르니 내 단계부터.`, "점검");
    pill(s, "점검", C.accent1, 1.3);
    const r = [["가편집", "인트로 · 흐름 · 하이라이트 · 아웃트로 네 구간 (4회차 따라하기 07)"], ["L컷 · B롤", "말은 이어지고 화면만 B롤 (4회차 따라하기 01)"], ["음악 · 덕킹", "말할 때만 음악이 내려감 (4회차 따라하기 02)"], ["자막 · 타이틀", "자동 캡션 + 강조 하나 · 첫 화면 타이틀"], ["썸네일 · 내보내기", "썸네일 3안 · 16:9 1080p 내보내기"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.6 }));
    k.takeaway(s, "체크가 끊긴 곳부터 시작. 다 했으면 숏폼 하나 더(도전)", 6.15);
  }
  follow(1, "브이로그 완성 다듬기", ["하이라이트 한 컷(1~2초)을 맨 앞으로 복사 → 첫 3초 훅", "타이틀 텍스트 + 등장 애니메이션 하나 (날짜 · 장소 한 줄)", "구간이 바뀌는 곳만 전환 하나씩 (종류는 두 가지까지)", "목소리 0dB · 음악 −18dB, 말하는 구간은 덕킹 · 파형 확인", "자동 캡션 → 오타 고치기 → 강조 단어 하나에만 색"], "첫 3초 훅 · 타이틀 · 전환 2종 이하 · 소리 레벨 · 자막", `3회차 전환 · 자막 시스템, 4회차 L컷 · 덕킹을 한 영상에 모으는 단계.
PC는 소리가 안 나므로 파형 · dB로 맞추고, 내보내기 후 폰으로 확인.`);
  {
    const s = content("실습 · 브이로그 완성 · 꼭 넣을 것", `기본 여섯을 채우면 내보내기. 먼저 끝난 사람은 도전: 같은 프로젝트를 복사해 9:16 숏폼 하나 더(4회차 "한 번 찍고 여러 번 쓰기").`, "실습");
    pill(s, "실습", C.accent1, 1.3);
    const base = [["첫 3초 훅", "하이라이트 먼저"], ["네 구간", "인트로 · 흐름 · 하이라이트 · 아웃트로"], ["L컷 · B롤", "말 위에 화면"], ["소리", "목소리 0dB · 음악 −18dB"], ["자막 · 타이틀", "강조는 하나만"], ["내보내기", "16:9 · 1080p · 폰으로 확인"]];
    base.forEach(([h, b], i) => {
      const col = i % 2, r = Math.floor(i / 2), bw = 3.5;
      const x = M + col * (bw + 0.2), y = 1.85 + r * 1.05;
      k.card(s, x, y, bw, 0.92, { fill: r % 2 ? "FFFFFF" : C.background2, line: r % 2 ? "DDE4E0" : undefined });
      k.text(s, "☐", { x: x + 0.2, y, w: 0.4, h: 0.92, fontSize: 18, bold: true, color: C.accent1, valign: "middle" });
      k.text(s, h, { x: x + 0.6, y: y + 0.08, w: bw - 0.75, h: 0.4, fontSize: 15.5, bold: true, valign: "middle" });
      k.text(s, b, { x: x + 0.6, y: y + 0.5, w: bw - 0.75, h: 0.3, fontSize: 11.5, color: C.accent5 });
    });
    const rx = M + 7.6, rw = CW - 7.6;
    k.card(s, rx, 1.85, rw, 3.1, { fill: C.text2 });
    k.text(s, "+ 도전", { x: rx + 0.3, y: 2.05, w: rw - 0.6, h: 0.4, fontSize: 15, bold: true, color: C.accent1 });
    [["9:16 숏폼 하나 더", "프로젝트 복사 → 비율 바꾸기"], ["썸네일 3안", "옆자리 1초 테스트"]].forEach(([h, b], i) => {
      const y = 2.6 + i * 1.05;
      k.text(s, `☐  ${h}`, { x: rx + 0.3, y, w: rw - 0.6, h: 0.42, fontSize: 17, bold: true, color: C.background1 });
      k.text(s, b, { x: rx + 0.75, y: y + 0.42, w: rw - 1.0, h: 0.4, fontSize: 12.5, color: "C9D3CE" });
    });
    k.takeaway(s, "완벽보다 완성. 내보내기까지 누르면 오늘의 첫 번째 완성작", 5.4);
  }

  // ───────────────────────── 2교시 ─────────────────────────
  divider(2, "AI 상품 영상", "사진 한 장에서 15초 릴스까지 — 만드는 건 AI, 리듬은 편집이", "img03", `목표: 4회차 상품 영상 프롬프트로 만든 이미지(또는 오늘 만들기) → CapCut AI 동영상으로 움직이기 → 따라하기 02(비트 컷 · 스피드 램프 · 한 톤 · 엔딩 카드) → 15초 릴스. 오후 ⑦ AI 영상 · AI 드라마와 이어지는 시간.`);
  {
    const s = content("AI 상품 영상 · 사진 한 장에서 릴스까지", `4회차에 나눠 드린 "사진 한 장으로 상품 영상 만들기" 프롬프트를 그대로 씁니다. 지난 시간에 이미지를 만들어 둔 사람은 3단계부터. 상품이 없으면 소지품이나 강사 샘플(딸기 라떼)로.`, "실습");
    pill(s, "실습", C.accent1, 1.3);
    const st = [["사진 한 장", "밝은 창가 · 정면 · 배경 단순"], ["ChatGPT", "프롬프트 → 컷 리스트 → 이미지 8장"], ["CapCut AI 동영상", "이미지 + 영상 프롬프트 → 5초 클립"], ["편집", "따라하기 02: 비트 · 램프 · 톤 · 엔딩"], ["릴스", "9:16 · 15초 · AI 표시"]];
    const sw = (CW - 4 * 0.25) / 5;
    st.forEach(([h, b], i) => {
      const x = M + i * (sw + 0.25);
      k.card(s, x, 1.95, sw, 2.5, { fill: i === 3 ? C.text2 : C.background2 });
      k.text(s, String(i + 1), { x: x + 0.2, y: 2.07, w: 1, h: 0.6, fontSize: 26, bold: true, color: C.accent1 });
      k.text(s, h, { x: x + 0.2, y: 2.7, w: sw - 0.4, h: 0.55, fontSize: 16, bold: true, color: i === 3 ? C.background1 : C.text1 });
      k.text(s, b, { x: x + 0.2, y: 3.3, w: sw - 0.4, h: 1.0, fontSize: 13, color: i === 3 ? "C9D3CE" : C.accent5 });
    });
    k.takeaway(s, "AI 클립 8개는 재료일 뿐 — 박자와 속도가 붙어야 광고가 된다", 4.85);
  }
  {
    const s = content("CapCut AI 동영상 · 이미지를 움직이기", `이미지 한 장 + 짧은 영어 프롬프트로 5초 영상을 만듭니다. 메뉴 이름 · 위치 · 무료 횟수는 버전과 계정마다 달라서 수업 전에 확인. 대기 시간이 있으니 여러 컷을 한꺼번에 걸어 두고 편집을 시작하세요.`, "생성");
    pill(s, "생성", C.text2, 1.3);
    const r = [["이미지 넣기", "AI 동영상(이미지 → 영상)에 컷 이미지 한 장"], ["프롬프트", "ChatGPT가 써 준 영상 프롬프트 붙여 넣기 (영어)"], ["움직임은 하나", "카메라 또는 액체 · 물방울 하나만 — 여러 개면 상품이 녹는다"], ["2~3번 만들기", "상품 모양 · 라벨이 바뀐 클립은 버리기"], ["안 되면", "이미지 + 키프레임 줌(100% → 110%)으로 대신"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.6 }));
    k.takeaway(s, "생성은 기다리는 동안, 편집은 먼저 온 클립부터", 6.15);
  }
  follow(2, "비트에 맞춰 8컷 → 15초 릴스", ["9:16 프로젝트 → 음악 먼저 깔고 박자 표시(비트) 켜기", "AI 클립 8개를 컷 리스트 순서대로, 컷이 박자 위에서 바뀌게", "훅 컷 하나에 곡선 속도(빠르게 → 느리게 → 빠르게)", "조정 하나로 밝기 · 색온도 맞추고 전체에 적용 (한 톤)", "엔딩 카드: 상품명 · 한 줄 · 어디서 → 15초 내보내기"], "컷이 박자 위 · 훅 컷 스피드 램프 · 한 톤 · 엔딩 카드", `4회차 따라하기 05(곡선 속도)의 복습. 음악은 무음으로 내보내고 업로드할 때 앱 안에서 붙여도 됩니다.
상품 모양 · 라벨이 바뀐 프레임은 0.5초라도 잘라 내기 — 판매용이면 과장 광고가 됩니다.`);
  {
    const s = content("실습 · 15초 AI 상품 릴스", `내 상품(또는 소지품)으로. 시간 안에 8컷이 어려우면 5컷(훅 · 디테일 · 쓰는 장면 · 히어로 · 엔딩)도 OK.`, "실습");
    pill(s, "실습", C.accent1, 1.3);
    const st = [["이미지", "4회차 프롬프트 → 8컷 (만들어 둔 사람은 건너뛰기)"], ["영상", "CapCut AI 동영상, 컷마다 2~3번"], ["편집", "따라하기 02: 박자 · 램프 · 한 톤 · 엔딩"], ["점검", "상품이 실물과 같은가 · 첫 1초에 상품과 움직임"], ["내보내기", "9:16 · 15초 · 올릴 때 AI 생성 표시"]];
    st.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.2 }));
    k.takeaway(s, "오늘의 두 번째 완성작 — 오후 AI 드라마는 이 방법을 이야기로 늘린 것", 6.15);
  }
  statement("점심 시간", "오후는 ⑤ ⑥ 레퍼런스 → ⑦ AI 영상 · AI 드라마 → 대표작 만드는 법", `점심 전에 브이로그 · 상품 릴스 내보내기 확인. AI 생성은 점심 동안 걸어 둬도 됩니다.`);

  // ───────────────────────── 3교시 ─────────────────────────
  divider(3, "⑤ 토크 · 인터뷰 · ⑥ 라이브", "말하는 영상 두 가지 — 레퍼런스로 보고, 카드로 정리", "img04", `목표: 실습 없이 레퍼런스로 설명. ⑤ 정의 → 레퍼런스 → 구조 → 편집 핵심 → 카드 ⑤, ⑥ 정의 → 레퍼런스 → 큐시트 → 하이라이트 → 표시 · 개인정보 → 카드 ⑥. 6회차 대표작이 이 카테고리라면 카드가 그대로 제작 순서.`);
  {
    const s = content("토크 · 인터뷰란", `사람들은 정보보다 "이 사람"을 보러 옵니다. 그래서 말투 · 표정 · 경험이 내용. 강사 진로, 취업 포트폴리오(자기소개), 가게 사장 · 고객 이야기에 바로 쓰입니다. 얼굴이 부담이면 손 · 뒷모습 · 오디오(팟캐스트) 형식도.`, "정의");
    step(s, "A");
    const v = [["FaComments", "1인 토크", "카메라를 보고 내 이야기 · 노하우"], ["FaMicrophone", "인터뷰", "질문하고 듣기 · 사장님 · 고객 · 전문가"], ["FaUsers", "대담 · 팟캐스트", "두 사람이 주고받기 · 오디오 중심도 OK"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 2.1, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 14 });
    k.table(s, [["", "유튜브 롱폼", "숏폼"], ["길이", "5~30분 (대담은 더 길게)", "20~40초, 센 한 문장"], ["모양", "소개 → 질문 → 이야기 → 한마디", "인용 자막 + 표정 클로즈업"]], { x: M, y: 4.2, w: CW, colW: [1.8, (CW - 1.8) / 2, (CW - 1.8) / 2], rowH: 0.5, fontSize: 14, align: "left" });
    k.takeaway(s, "토크의 내용 = 사람. 편집은 그 사람이 가장 잘 보이게", 6.0);
  }
  reference("토크 · 인터뷰 레퍼런스 해부", `[강사] 레퍼런스 영상을 골라 왼쪽에 캡처 · 링크. 처음 2분만 틀고 질문 · 답 · 컷 바뀜을 타임라인에 그리기.`, ["처음 30초에 이 사람이 누구인지 알게 되나", "질문은 몇 초, 답은 몇 초?", "같은 화면이 몇 초마다 바뀌나 (카메라 · B롤)", "가장 센 한마디는 어디에?"], "talk");
  {
    const s = content("토크 · 인터뷰 구조", `1인 토크는 대본을 통째로 읽지 말고 키워드 메모 5줄. 인터뷰는 "예/아니요"로 끝나지 않는 열린 질문 5개 + 꼬리 질문("그때 어떤 기분이었어요?").`, "기획");
    step(s, "C");
    structure(s, [["누구인지", "이름 · 하는 일\n오늘 이야기 한 줄", 0.8], ["질문 1", "시작 계기\n처음의 기억", 1.3], ["질문 2", "가장 힘들었던 순간\n어떻게 넘었나", 1.5], ["질문 3", "지금 · 노하우\n보는 사람에게 팁", 1.3], ["한마디", "가장 센 문장\n다음 이야기 예고", 0.8]], 2.1, 1.1, "3분 인터뷰 예: 15초 · 45초 · 60초 · 45초 · 15초");
    k.takeaway(s, "좋은 인터뷰는 좋은 질문에서. 꼬리 질문이 진짜 이야기를 끌어낸다", 5.6);
  }
  {
    const s = content("토크 · 인터뷰 편집 핵심 셋", `말이 많은 영상은 "빈 곳"을 줄이는 게 반. 3회차 자동 자막 기능(군말 찾기 · 대본으로 편집)과 4회차 L컷을 그대로 씁니다. 레퍼런스에서 이 셋이 어디에 쓰였는지 다시 찾아보기.`, "편집");
    step(s, "E");
    const v = [["FaCut", "군말 · 공백 지우기", "\"음, 어\" · 긴 침묵을 지우면 1.5배 빨라진 느낌. 자동 캡션 → 군말 찾기"], ["FaLayerGroup", "두 카메라 컷", "와이드 · 클로즈업을 위아래 트랙에, 말하는 사람 · 감정에 따라 바꾸기"], ["FaSearch", "센 문장 강조", "강조 자막 + 천천히 줌인 + 그 말 위에 B롤 (L컷)"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 3.1, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 13.5 });
    k.takeaway(s, "다 지우지 말기: 생각하는 한 박자는 진짜처럼 보이게 남겨 두기", 5.3);
  }
  checkCard("토크 · 인터뷰 체크 · 카테고리 카드 ⑤", `워크북 카테고리 카드 ⑤에 정리. 촬영 세팅(D)과 발행(F)은 카드 한 줄씩으로.`, ["첫 30초에 이 사람이 누구인지", "소리가 깨끗함 (파형 · 폰으로 확인)", "같은 화면이 1분 넘게 가지 않음", "출연자 동의", "이름 · 숫자 · 사실 확인"], [["A", "사람을 보러 · 롱폼 5~30분 / 숏폼 20~40초"], ["C", "누구 → 질문 1·2·3 → 센 한마디"], ["D", "눈높이 · 시선 · 두 카메라 · 입에서 한 뼘"], ["E", "군말 지우기 · 두 카메라 · 강조"], ["F", "인용 제목 · 표정 썸네일 · 질문 = 챕터"], ["G", "왼쪽 다섯 개"]]);
  {
    const s = content("라이브 · 라이브커머스란", `라이브는 편집이 없는 대신 "준비"가 편집입니다. 끝나면 다시보기와 하이라이트 숏폼이 남아서 두 번 일합니다. 사업 홍보 · 판매에 가장 직접적인 카테고리.`, "정의");
    step(s, "A");
    const v = [["FaComments", "소통 라이브", "질문 받기 · 작업 과정 공개 · 같이 보기"], ["FaShoppingBag", "라이브커머스", "상품을 보여 주며 실시간 판매 · 혜택"], ["FaCut", "하이라이트", "라이브 다시보기에서 잘라 낸 숏폼"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 2.1, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 14 });
    k.table(s, [["플랫폼", "특징 (기능 · 조건은 바뀔 수 있으니 확인)"], ["쇼핑 플랫폼 라이브", "스토어와 연결된 판매 방송 · 예약 · 알림"], ["유튜브 · 인스타 · 틱톡 라이브", "구독자 · 팔로워와 소통, 다시보기로 남김"]], { x: M, y: 4.2, w: CW, colW: [3.6, CW - 3.6], rowH: 0.5, fontSize: 14, align: "left" });
    k.takeaway(s, "라이브 한 번 = 다시보기 1 + 하이라이트 숏폼 3", 6.0);
  }
  reference("라이브커머스 레퍼런스 해부", `[강사] 라이브커머스 다시보기 한 편(소상공인 방송이면 더 좋음)과 같은 방송의 하이라이트 숏폼을 골라 넣기. 처음 3분과 마감 3분을 비교.`, ["처음 1분에 무엇을 말하나 (인사 · 혜택 · 상품)", "상품을 어떻게 보여 주나 (손 · 클로즈업 · 비교)", "혜택 · 가격은 몇 번 말하나", "하이라이트 숏폼은 어디를 잘랐나"], "live");
  {
    const s = content("큐시트 · 판매 멘트 구조", `큐시트 = 라이브의 대본 겸 스토리보드. 시간 · 내용 · 화면 · 멘트 · 준비물을 한 줄씩. 판매 멘트는 "왜 필요한지"에서 시작해 "왜 지금인지"로 끝냅니다.`, "기획");
    step(s, "C");
    structure(s, [["오프닝", "인사 · 오늘 혜택\n한 줄 예고", 0.8], ["문제", "이런 적 있죠?\n공감", 0.9], ["보여 주기", "상품 · 손 · 클로즈업\n써 보기", 1.5], ["증거", "후기 · 비교 · 과정", 1.1], ["혜택", "가격 · 사은품\n오늘만", 1.0], ["질문 · 마감", "질문 받기\n지금 사야 하는 이유", 1.0]], 2.1, 1.1, "30분 라이브라면 이 흐름을 두세 번 반복 (새로 들어온 사람을 위해)");
    k.takeaway(s, "혜택은 여러 번 말하기 — 라이브는 중간에 들어오는 사람이 많다", 5.6);
  }
  {
    const s = content("다시보기에서 숏폼으로 · 표시와 개인정보", `라이브 자체는 편집하지 않지만, 끝난 뒤 다시보기에서 하이라이트를 잘라 숏폼으로 다시 씁니다. 긴 녹화본에서는 자동 캡션이 지도. 판매 방송은 표시와 개인정보가 가장 중요합니다.`, "편집 · 발행");
    step(s, "E");
    const v = [["FaSearch", "하이라이트 찾기", "자동 캡션 → 자막 목록에서 \"오늘만\" \"직접 써 보면\" 같은 말 찾기 → 9:16 숏폼 3개"], ["FaTags", "정보 카드", "가격 · 혜택 · 기간 카드, 같은 디자인 · 같은 자리 (4회차 따라하기 04)"], ["FaUserShield", "표시 · 개인정보", "광고 · 협찬 표시, 가격 정확히, 채팅 닉네임 · 주문 정보 · 남의 얼굴 가리기"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 3.1, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 13.5, dark: i === 2 });
    k.takeaway(s, "알리고 → 방송하고 → 잘라서 다시 쓰기", 5.3);
  }
  checkCard("라이브 체크 · 카테고리 카드 ⑥", `워크북 카테고리 카드 ⑥에 정리.`, ["큐시트대로 흘러갔나", "가격 · 혜택 · 기간 정확히", "광고 · 협찬 표시", "채팅 닉네임 · 개인정보 가림", "소리 테스트 · 리허설"], [["A", "지금 같이 · 라이브 + 하이라이트 숏폼"], ["C", "오프닝→문제→보여주기→증거→혜택→마감"], ["D", "폰 고정 · 빛 하나 · 상품 자리 · 채팅 화면"], ["E", "자막으로 하이라이트 · 9:16 · 정보 카드"], ["F", "예고 · 다시보기 챕터 · 표시 · 개인정보"], ["G", "왼쪽 다섯 개"]]);

  // ───────────────────────── 4교시 ─────────────────────────
  divider(4, "⑦ AI 영상 · AI 드라마", "찍을 수 없는 이야기를 만드는 영상 — 이야기는 사람이, 장면은 AI가, 재미는 편집이", "img05", `목표: A 정의 → B 한강 단풍 메이킹 + 레퍼런스 → 오늘의 실습 드라마 「그 빌라의 하루」 → 제작 다섯 단계(캐릭터 시트 · 대본 · 이미지 · 영상 · 내레이션) → 그냥 붙이면 재미없다: 편집 레이어 일곱 · 대사 처리 · 편별 시그니처 · 편집자의 선택 → F 지킬 선 → G 카드 ⑦.
제작 단계는 강사가 미리 해 둔 과정을 보여 주는 것(수강생은 오늘 편집만). 6회차 대표작이 AI 영상이면 이 순서 그대로.`);
  {
    const s = content("AI 영상이란", `찍기 어렵거나 불가능한 장면을 만드는 영상. 4회차 ④ 공감 상황극(일러스트 4컷 · 한 편으로 끝)과 ③ 상품 이미지(대사 없이 상품)를 이야기로 늘리면 AI 드라마가 됩니다. 오늘 실습은 롱폼 단편 드라마.`, "정의");
    step(s, "A");
    const v = [["FaShoppingBag", "AI 상품 · 광고", "사진 한 장 → 15~30초 (오전 실습)"], ["FaImage", "브랜드 필름", "말보다 분위기 · 세계관"], ["FaFilm", "AI 드라마 · 단편", "캐릭터 + 이야기 + 에피소드 (오후 실습)"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 2.1, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 14, dark: i === 2 });
    k.table(s, [["", "④ 공감 상황극", "⑦ AI 드라마"], ["길이", "숏폼 15~30초", "롱폼 2~3분 · 10씬 · 에피소드"], ["화면", "일러스트 4컷 + 말풍선", "실사풍 씬 + 인서트 + 내레이션"], ["핵심", "반전 한마디", "같은 인물 · 소리 · 편집 리듬"]], { x: M, y: 4.15, w: CW, colW: [1.6, (CW - 1.6) / 2, (CW - 1.6) / 2], rowH: 0.42, fontSize: 13.5, align: "left" });
    k.takeaway(s, "이야기 · 기획 · 검수 · 편집은 사람, 장면 · 목소리는 AI", 6.15);
  }
  {
    const s = content("메이킹 해부 · 3회차 한강 단풍 샘플", `3회차에 편집한 공통 샘플이 이렇게 만들어졌습니다. 오늘 드라마도 같은 순서에 "캐릭터 시트"가 하나 더 붙습니다.`, "레퍼런스");
    step(s, "B");
    const st = [["대본", "장면 순서 · 내레이션"], ["스토리보드", "컷마다 화면 · 카메라 · 길이"], ["기준 이미지", "인물 · 장소 먼저 고정"], ["이미지 → 영상", "움직임만 프롬프트로"], ["목소리 · 편집", "Fish Audio · CapCut"]];
    const sw = (CW - 4 * 0.25) / 5;
    st.forEach(([h, b], i) => {
      const x = M + i * (sw + 0.25);
      k.card(s, x, 2.0, sw, 2.3, { fill: i === 2 ? C.text2 : C.background2 });
      k.text(s, String(i + 1), { x: x + 0.2, y: 2.12, w: 1, h: 0.6, fontSize: 26, bold: true, color: C.accent1 });
      k.text(s, h, { x: x + 0.2, y: 2.75, w: sw - 0.4, h: 0.5, fontSize: 17, bold: true, color: i === 2 ? C.background1 : C.text1 });
      k.text(s, b, { x: x + 0.2, y: 3.3, w: sw - 0.4, h: 0.9, fontSize: 13, color: i === 2 ? "C9D3CE" : C.accent5 });
    });
    k.card(s, M, 4.6, CW, 1.0, { fill: "FBF3DF" });
    k.text(s, "드라마는 여기에 ⓪ 캐릭터 시트가 먼저 — 다음 장 레퍼런스에서 인물이 화마다 같은지 보기", { x: M + 0.3, y: 4.6, w: CW - 0.6, h: 1.0, fontSize: 15, bold: true, valign: "middle" });
    k.takeaway(s, "가장 중요한 단계는 3번: 기준 이미지가 흔들리면 모든 컷이 흔들린다", 5.95);
  }
  reference("AI 드라마 레퍼런스 해부 · 연재형 AI 드라마", `[강사] 한 화의 처음 2분과 마지막 1분. 세계관을 얼마나 빨리 보여 주는지, 인물이 컷마다 같은지, 대사를 어떻게 처리하는지(입 모양), 다음 화로 어떻게 넘기는지.`, ["처음 30초에 세계관 · 주인공이 보이나", "인물 얼굴 · 옷이 컷마다 같은가", "대사 장면: 입 모양 · 클로즈업을 어떻게 피하나", "다음 화로 넘기는 장치 (자막 · 마지막 장면)"], "aidrama");
  {
    const s = content("오늘의 실습 드라마 · 「그 빌라의 하루」", `서울의 오래된 빌라 한 동, 같은 목요일을 사는 세 젊은이. 서로 모르지만 밤 9시 30분 같은 편의점에서 한 번 스칩니다. 세 편 중 하나를 골라 편집합니다. 편마다 배우는 편집 기법이 다릅니다.`, "레퍼런스");
    step(s, "B");
    const eps = [["EP1 · 302호", "퇴근은 9시", "지우 · 27 · 마케터", "하루 종일 \"네, 알겠습니다\"만 한 날, 1년 묵은 러닝화를 꺼낸다", "시간 · 반복: 점프컷 · 화면 분할 · 알림음 · 무음"], ["EP2 · B01호", "알바 세 개", "도윤 · 24 · 취준생", "알바 사이 면접에서 막힌 질문, 그 답은 오늘 하루였다", "리듬 · 교차: 비트 몽타주 · 스피드 램프 · 교차편집 · J컷"], ["EP3 · 401호", "편집자의 밤", "민호 · 29 · 영상 편집자", "남의 인생을 편집하던 사람이 처음으로 자기 하루를 찍는다", "화면 · 메타: 프리즈 프레임 · 화면 속 화면 · 9:16 전환"]];
    const c = cols(3, 0.3);
    eps.forEach(([no, t, who, line, sig], i) => {
      const x = c.x(i), y = 1.8, h = 3.65;
      k.card(s, x, y, c.w, h, { fill: i === 1 ? C.text2 : C.background2 });
      const dark = i === 1;
      k.text(s, no, { x: x + 0.25, y: y + 0.15, w: c.w - 0.5, h: 0.35, fontSize: 12.5, bold: true, color: C.accent1 });
      k.text(s, t, { x: x + 0.25, y: y + 0.5, w: c.w - 0.5, h: 0.5, fontSize: 20, bold: true, color: dark ? C.background1 : C.text1 });
      k.text(s, who, { x: x + 0.25, y: y + 1.0, w: c.w - 0.5, h: 0.35, fontSize: 12.5, color: dark ? "C9D3CE" : C.accent5 });
      k.text(s, line, { x: x + 0.25, y: y + 1.4, w: c.w - 0.5, h: 1.05, fontSize: 13.5, color: dark ? C.background1 : C.text1, valign: "top" });
      k.text(s, sig, { x: x + 0.25, y: y + 2.5, w: c.w - 0.5, h: 1.0, fontSize: 12.5, bold: true, color: dark ? C.accent1 : C.accent2, valign: "top" });
    });
    k.takeaway(s, "16:9 · 편당 2~3분 · 10씬 · 공통 엔딩: 불 켜진 창문 세 개", 5.8);
  }
  {
    const s = content("AI 드라마 만드는 다섯 단계 + 편집", `강사가 미리 만든 과정입니다. 오늘 수강생은 마지막 "편집"만 하지만, 6회차 대표작을 AI 드라마로 만든다면 이 순서 그대로. 단계마다 쓰는 프롬프트는 단톡방 "AI 드라마 실습" 폴더에.`, "생성");
    step(s, "D");
    const st = [["① 캐릭터 시트", "ChatGPT 이미지", "얼굴 · 옷 고정"], ["② 대본 10씬", "사람 + ChatGPT", "화면 · 내레이션 · 소리"], ["③ 씬 이미지", "ChatGPT 이미지", "시트 첨부 · 한 채팅"], ["④ 영상", "CapCut AI 동영상", "5초 · 움직임 하나"], ["⑤ 내레이션", "Fish Audio", "한 줄씩 파일로"], ["⑥ 편집", "CapCut · 사람", "오늘의 실습"]];
    const sw = (CW - 5 * 0.2) / 6;
    st.forEach(([h, tool, b], i) => {
      const x = M + i * (sw + 0.2);
      const last = i === 5;
      k.card(s, x, 2.0, sw, 2.7, { fill: last ? C.accent1 : i % 2 ? "FFFFFF" : C.background2, line: i % 2 && !last ? "DDE4E0" : undefined });
      k.text(s, h, { x: x + 0.15, y: 2.15, w: sw - 0.3, h: 0.8, fontSize: 15.5, bold: true, color: C.text1 });
      k.text(s, tool, { x: x + 0.15, y: 3.0, w: sw - 0.3, h: 0.6, fontSize: 12.5, bold: true, color: last ? C.text1 : C.accent2 });
      k.text(s, b, { x: x + 0.15, y: 3.6, w: sw - 0.3, h: 0.95, fontSize: 12, color: last ? C.text1 : C.accent5 });
    });
    k.takeaway(s, "편당 이미지 17장 중 영상은 5개만 — 나머지는 편집에서 키프레임으로 살린다", 5.1);
  }
  {
    const s = content("① 캐릭터 시트 · 같은 사람으로 보이게", `AI 드라마의 첫 번째 일은 "주인공을 고정"하는 것. 한 장에 전신 앞 · 옆 · 뒤, 표정 셋, 옷 · 색을 모아 두고, 정면 기준 얼굴 한 장을 따로 만듭니다. 이후 모든 씬에 두 장을 첨부.`, "생성");
    step(s, "D");
    const lw = 6.4;
    const r = [["전신 3면", "앞 · 옆 · 뒤 — 걷는 컷 · 뒷모습 컷에 필요"], ["표정 셋", "무표정 · 지친 · 작은 웃음"], ["옷 · 소품 · 색", "트렌치코트 · 안경 · 토트백처럼 알아볼 표시"], ["기준 얼굴 1장", "정면 상반신 — 씬마다 첨부"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.95, lw, 0.82, { n: i + 1, head: h, body: b, headW: 1.9 }));
    const rx = M + lw + 0.3, rw = W - M - rx;
    k.prompt(s, rx, 1.8, rw, 3.75, `Character reference sheet,
fictional Korean woman, 27, marketer.
Round face · low ponytail · round glasses.
Beige trench coat · navy knit.
Front / side / back + 3 faces.
Same face in every view,
no real person, no text.`, "프롬프트 뼈대 (EP1 지우)");
    k.takeaway(s, "실존 인물을 닮지 않은 가상 인물 — 프롬프트에 꼭 적기", 5.85);
  }
  {
    const s = content("② 대본 · 10씬 구조", `2~3분 단편은 10씬이면 충분. 씬마다 "화면 · 인서트 · 내레이션 · 소리 · 편집 포인트" 다섯 칸을 채워 두면 대본이 곧 편집표가 됩니다.`, "기획");
    step(s, "C");
    structure(s, [["1 · 상황", "3초 안에\n누가 · 어디서", 0.8], ["2~4 · 하루", "반복 · 쌓이는\n작은 문제", 1.5], ["5~7 · 전환", "한계 · 만남\n(크로스오버)", 1.4], ["8~9 · 변화", "멈춤 · 작은 선택\n무음 → 음악", 1.2], ["10 · 여운", "마지막 표정\n다음 화", 0.8]], 2.1, 1.1, "EP1 예: 지하철 · 사무실 · 회의 · 계단 · 밤 사무실 · 골목 · 편의점 · 창가 · 방 · 천변");
    k.takeaway(s, "AI는 입을 못 맞춘다 → 대본 단계에서 대사를 얼굴 없이 쓰기", 5.6);
  }
  {
    const s = content("③ 씬 이미지 · 일관성 규칙", `3회차 프롬프트 공식(누가 · 어디서 · 동작 · 카메라 · 빛 · 하지 말 것)에 캐릭터 시트를 더합니다. 한 편은 한 채팅에서 끝까지 — 채팅을 바꾸면 얼굴이 바뀝니다.`, "생성");
    step(s, "D");
    const r = [["한 편 = 한 채팅", "EP1은 처음부터 끝까지 같은 채팅에서"], ["매번 두 장 첨부", "캐릭터 시트 + 기준 얼굴, \"같은 얼굴 · 머리 · 옷\""], ["공통 스타일 문장", "모든 씬 끝에 같은 문장 (색 · 빛 · 렌즈 · 글자 X)"], ["카메라를 말로", "wide · medium · close-up · over-the-shoulder (1회차 용어)"], ["가로 3:2로", "CapCut에서 16:9로 살짝 잘라 쓰기 — 머리 위 여유"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.6 }));
    k.takeaway(s, "같은 인물 · 같은 빛 · 같은 색 = 한 편의 드라마", 6.15);
  }
  {
    const s = content("④ 영상 · ⑤ 내레이션", `이미지를 CapCut AI 동영상으로 5초씩 움직이고, 속마음은 Fish Audio로. 둘 다 "작게, 한 줄씩"이 원칙입니다.`, "생성");
    step(s, "D");
    const hw = (CW - 0.3) / 2;
    k.card(s, M, 1.8, hw, 3.75, { fill: C.background2 });
    k.text(s, "④ CapCut AI 동영상", { x: M + 0.3, y: 1.95, w: hw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent2 });
    k.checklist(s, ["움직임은 작게 하나 (고개 · 숨 · 김 · 비)", "\"no talking, no lip movement\" — 입은 움직이지 않게", "큰 동작(걷기 · 뛰기)은 멀리서만", "컷마다 2~3번 → 얼굴 바뀐 클립은 버리기", "움직임이 꼭 필요한 컷만 영상 (편당 5개)"], { x: M + 0.3, y: 2.5, w: hw - 0.6, h: 2.9, fontSize: 14, paraSpaceAfter: 8 });
    const x2 = M + hw + 0.3;
    k.card(s, x2, 1.8, hw, 3.75, { fill: C.text2 });
    k.text(s, "⑤ Fish Audio 내레이션", { x: x2 + 0.3, y: 1.95, w: hw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent1 });
    k.checklist(s, ["주인공 목소리 하나로 고정", "조연(팀장 · 엄마 · 면접관)은 다른 목소리", "한 줄씩 따로 파일: EP1_N1.mp3", "1초에 4~5글자 · 문장 사이 0.5초", "3회차 내레이션 방법 그대로"], { x: x2 + 0.3, y: 2.5, w: hw - 0.6, h: 2.9, fontSize: 14, color: C.background1, paraSpaceAfter: 8 });
    k.takeaway(s, "한 줄씩 나눠 두면 편집에서 타이밍을 자유롭게 옮길 수 있다", 5.85);
  }
  {
    const s = content("그냥 붙이면 재미없다 · 편집 레이어 일곱", `AI 컷을 순서대로만 붙이면 슬라이드쇼. 일곱 겹을 올려야 드라마가 됩니다. 5교시 따라하기 03~06이 이 일곱 겹을 하나씩 올리는 순서입니다.`, "편집");
    step(s, "E");
    k.table(s, [
      ["", "레이어", "무엇을", "CapCut에서"],
      ["1", "오프닝 타이틀", "시리즈 제목 + 편 제목, 세 편 같은 디자인", "텍스트 템플릿 → 내 스타일 저장"],
      ["2", "내레이션 J컷", "목소리가 장면보다 0.5~1초 먼저", "오디오 클립을 앞으로 당기기"],
      ["3", "대사 처리", "말하는 얼굴 대신 뒷모습 · 전화 · 메신저", "L컷 · 텍스트 팝업"],
      ["4", "소리 두 겹", "앰비언스 + 효과음", "앰비언스 −25dB · 효과음"],
      ["5", "음악 큐 2~3개", "바뀌는 지점에서만 · 무음 한 번", "−15~−20dB · 덕킹"],
      ["6", "색 두 톤", "현재(차분) / 따뜻한 순간 · 회상", "조정 레이어 · 필터 30~50%"],
      ["7", "엔딩 · 다음 화", "공통 엔딩 컷 + 다음 화 한 줄 + 크레딧", "엔딩 카드 · AI 생성 표시"],
    ], { x: M, y: 1.75, w: CW, colW: [0.5, 2.3, 5.0, CW - 7.8], rowH: 0.5, fontSize: 13, align: "left" });
    k.takeaway(s, "재미는 컷이 아니라 소리와 타이밍에서 나온다", 6.05);
  }
  {
    const s = content("대사 처리 · AI는 입을 맞추지 못한다", `AI 영상의 입 모양은 한국어 대사와 맞지 않습니다. 그래서 말하는 얼굴을 보여 주지 않는 네 가지 방법으로. 드라마에서도 원래 많이 쓰는 문법입니다.`, "편집");
    step(s, "E");
    const v = [["FaUser", "뒷모습 · 어깨 너머", "말하는 사람은 뒷모습, 화면은 듣는 사람 표정 (EP1 회의실)"], ["FaPhone", "전화 · 영상통화", "전화 필터(EQ)로 목소리, 화면은 옆모습 (EP2 엄마)"], ["FaCommentDots", "메신저 팝업", "알림음 + 텍스트 애니메이션, 썼다 지우기 (EP1 계단)"], ["FaHeadphones", "내레이션 · 속마음", "말 대신 생각 — 대사보다 더 솔직하게"]];
    const c = cols(4, 0.25);
    for (let i = 0; i < 4; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 3.0, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 13 });
    k.takeaway(s, "L컷: 목소리는 이어지고 화면은 듣는 사람에게 — 4회차 브이로그와 같은 기술", 5.2);
  }
  {
    const s = content("편마다 다른 편집 시그니처", `고른 편에 따라 배우는 기법이 다릅니다. 공통 일곱 겹 + 내 편의 시그니처 하나를 꼭 넣기.`, "편집");
    step(s, "E");
    const eps = [["EP1 · 시간 · 반복", [["점프컷 몽타주", "같은 컷을 0.5초씩 3번"], ["화면 분할", "아침 사무실 | 밤 사무실"], ["알림음 리듬", "알림음 박자에 컷"], ["무음 2초", "메시지를 읽는 순간 모든 소리 끄기"]]], ["EP2 · 리듬 · 교차", [["비트 몽타주", "알바 세 개를 음악 박자에"], ["스피드 램프", "자전거: 빠르게 → 느리게"], ["교차 · 흑백", "면접 정적에 오늘 아침 0.5초씩"], ["J컷 전화", "벨소리를 앞 씬 끝에 미리"]]], ["EP3 · 화면 · 메타", [["프리즈 프레임", "멈춤 + 자기소개 자막"], ["화면 속 화면", "모니터 · 노트북 · 폰 프레임"], ["타임랩스", "렌더링 기다리는 시간 4~8배"], ["16:9 → 9:16", "마지막에 세로 브이로그로"]]]];
    const c = cols(3, 0.3);
    eps.forEach(([t, items], i) => {
      const x = c.x(i);
      k.card(s, x, 1.8, c.w, 3.9, { fill: i === 1 ? C.text2 : C.background2 });
      const dark = i === 1;
      k.text(s, t, { x: x + 0.25, y: 1.95, w: c.w - 0.5, h: 0.45, fontSize: 16, bold: true, color: dark ? C.accent1 : C.accent2 });
      items.forEach(([h, b], j) => {
        const y = 2.5 + j * 0.8;
        k.text(s, h, { x: x + 0.25, y, w: c.w - 0.5, h: 0.38, fontSize: 14.5, bold: true, color: dark ? C.background1 : C.text1 });
        k.text(s, b, { x: x + 0.25, y: y + 0.36, w: c.w - 0.5, h: 0.36, fontSize: 12, color: dark ? "C9D3CE" : C.accent5 });
      });
    });
    k.takeaway(s, "끝나고 세 편의 편의점 장면을 이어 보면: 같은 순간, 다른 편집", 5.95);
  }
  {
    const s = content("편집자가 고르는 것 · 정답 없음", `같은 재료로도 편집자마다 다른 드라마가 나옵니다. 아래 네 가지는 각자 정하고, 워크북 편집표 옆에 내 선택을 적어 두기.`, "편집");
    step(s, "E");
    const r = [["오프닝 구조", "시간순 / 결과 먼저(콜드 오픈: 마지막 장면 3초 → \"13시간 전\")"], ["인서트를 쓸지", "넣으면 느려지고 감정이 깊어짐, 빼면 빨라짐"], ["무음은 어디에", "모든 소리를 끄는 2초 — 가장 강한 효과음"], ["엔딩", "공통 엔딩 컷(창문 셋)으로 / 주인공의 마지막 표정에서 끊기"], ["음악", "몇 개를, 어디서 바꿀지 — 2~3개면 충분"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.4 }));
    k.takeaway(s, "편집 = 선택. 왜 그렇게 골랐는지 한 줄로 말할 수 있으면 된다", 6.15);
  }
  {
    const s = content("AI 영상 발행 · 지킬 선", `AI 영상은 "진짜처럼 보이는 것"이 장점이자 위험. 실제 인물 · 사건처럼 오해하게 만들면 문제가 됩니다. 드라마는 크레딧에 만든 방법을 밝히기.`, "발행");
    step(s, "F");
    const hw = (CW - 0.3) / 2;
    k.card(s, M, 1.8, hw, 3.8, { fill: C.text2 });
    k.text(s, "꼭 할 것", { x: M + 0.3, y: 1.95, w: hw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent1 });
    k.checklist(s, ["플랫폼의 AI 생성 표시 켜기", "크레딧: \"이미지 · 영상 AI 생성 · 편집 ○○○\"", "상품이면 모양 · 색 · 크기는 실물대로", "쓴 도구 · 음원 이용 조건 확인"], { x: M + 0.3, y: 2.5, w: hw - 0.6, h: 2.9, fontSize: 15, color: C.background1, paraSpaceAfter: 10 });
    const x2 = M + hw + 0.3;
    k.card(s, x2, 1.8, hw, 3.8, { fill: C.background2 });
    k.text(s, "하지 않을 것", { x: x2 + 0.3, y: 1.95, w: hw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent2 });
    k.checklist(s, ["실존 인물 · 유명인 닮은 얼굴 · 목소리", "남의 상표 · 캐릭터 · 작품", "실제 사건 · 뉴스처럼 보이게 만들기", "없는 효과 · 가짜 후기"], { x: x2 + 0.3, y: 2.5, w: hw - 0.6, h: 2.9, fontSize: 15, paraSpaceAfter: 10 });
    k.takeaway(s, "AI로 만들었다고 밝혀도, 거짓 정보는 거짓 정보", 5.95);
  }
  checkCard("AI 영상 체크 · 카테고리 카드 ⑦", `워크북 카테고리 카드 ⑦에 정리.`, ["인물이 씬마다 같은 사람", "손 · 얼굴 · 글자 오류 없음 (보이면 잘라 내기)", "말하는 얼굴 없이 대사 처리", "소리 · 음악 · 무음으로 리듬이 있음", "AI 생성 표시 · 크레딧"], [["A", "찍을 수 없는 이야기 · 상품 · 드라마"], ["C", "10씬: 상황→하루→전환→변화→여운"], ["D", "캐릭터 시트 · 한 채팅 · 움직임 하나"], ["E", "편집 레이어 일곱 + 시그니처 하나"], ["F", "AI 표시 · 크레딧 · 하지 않을 것"], ["G", "왼쪽 다섯 개"]]);

  // ───────────────────────── 5교시 ─────────────────────────
  divider(5, "AI 드라마 편집", "세 편 중 하나를 골라 — 일곱 겹을 올리고, 내 편의 시그니처 하나", "img06", `목표: 편 고르기 → 따라하기 03 가편집 → 04 내레이션 J컷 · 대사 L컷 → 05 소리 · 음악 · 무음 → 06 색 · 타이틀 · 엔딩 → 시그니처 하나 → 내보내기 → 크로스오버 장면 이어 보기.
재료는 공용 폴더 "5회차 AI 드라마"(EP1 · EP2 · EP3 · 공통). 편집표는 워크북.`);
  {
    const s = content("실습 안내 · 세 편 중 하나 고르기", `이야기가 끌리는 편, 또는 배우고 싶은 기법이 있는 편을 고르기. 재료 폴더를 통째로 내 컴퓨터에 복사한 다음 CapCut으로 가져오기(원본 경로가 바뀌면 미디어 없음).`, "실습");
    pill(s, "실습", C.accent1, 1.3);
    const r = [["고르기", "EP1 302호 퇴근은 9시 / EP2 B01호 알바 세 개 / EP3 401호 편집자의 밤"], ["재료", "폴더 복사: 씬 이미지 · 영상 · 내레이션 mp3 · 공통 컷"], ["편집표", "워크북의 내 편 편집표 — 씬 · 길이 · 소리 · 효과"], ["목표", "16:9 · 2~3분 · 일곱 겹 + 시그니처 하나"], ["끝나면", "내보내기 → 옆자리와 크로스오버 장면 비교"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 1.8 }));
    k.takeaway(s, "같은 편을 고른 사람끼리 막히면 서로 돕기", 6.15);
  }
  follow(3, "가편집 · 이야기 먼저", ["16:9 새 프로젝트 → 재료 폴더 전체 가져오기", "편집표 순서대로 씬 메인 컷만 메인 트랙에 (씬당 5~10초)", "이미지 컷은 키프레임으로 천천히 확대 (100% → 110%)", "내레이션 mp3를 해당 씬 아래 오디오 트랙에", "처음부터 보며 길이만 맞추기 → 2분 안팎"], "메인 컷 10개 + 내레이션이 순서대로 · 2분 안팎", `효과는 아직 넣지 않기 — 이야기가 먼저 이어지는지 확인하는 단계. 영상 컷은 편당 5개뿐, 나머지는 이미지: 시작 · 끝 두 지점에 키프레임(크기 100% → 110% 또는 위치 조금)을 찍고, 짧은 인서트는 그대로. 3:2 소재는 화면 채우기로 16:9에 맞추고 머리 잘림 확인.
영상 클립이 5초보다 짧게 필요하면 자르고, 길게 필요하면 속도 0.7배 또는 이미지 + 키프레임으로 늘리기.`);
  follow(4, "내레이션 J컷 · 대사 L컷", ["내레이션 클립을 장면 시작보다 0.5~1초 앞으로 (J컷)", "대사 장면: 말하는 사람 화면 대신 뒷모습 · 손 · 듣는 사람 컷", "목소리는 이어지게 두고 화면만 다음 컷으로 (L컷)", "전화 목소리는 오디오 → 음성 효과(전화 · 라디오 류)", "메신저는 텍스트 + 팝 애니메이션 + 알림 효과음"], "말하는 얼굴이 안 보이는데 대사가 자연스럽게 들림", `4회차 따라하기 01(L컷)과 같은 기술을 드라마에. 음성 효과 이름은 버전마다 다름 — 없으면 볼륨을 조금 낮추고 고음 위주로 들리게 EQ(있으면).`);
  follow(5, "소리 두 겹 · 음악 큐 · 무음", ["씬마다 앰비언스 하나 (지하철 · 사무실 · 비) −25dB로 깔기", "효과음 하나씩 (알림 · 문 · 젓가락 · 엔터)", "음악 큐 2~3개: 바뀌는 씬에서만 교체, 내레이션 때 덕킹", "핵심 장면에서 모든 소리를 2초 끄기 (무음)", "파형 · dB 확인 → 내보내서 폰으로 듣기"], "소리가 두 겹 · 음악 2~3개 · 무음 한 번", `PC 소리가 나지 않으므로: 목소리 0dB, 음악 −15~−20dB, 앰비언스 −25dB를 숫자로 맞추고 폰으로 확인.
효과음은 CapCut 오디오 → 효과음에서 검색(이름은 버전마다 다름).`);
  follow(6, "색 두 톤 · 타이틀 · 엔딩", ["조정 레이어 하나를 전체에 → 밝기 · 색온도로 \"현재 톤\"", "따뜻한 순간 · 회상 구간에만 두 번째 조정 (색온도 + · 필름)", "오프닝 타이틀 「그 빌라의 하루 · EP○」 → 텍스트 템플릿으로 저장", "공통 엔딩 컷(창문 셋) + \"다음 화: ○○\" 한 줄", "크레딧: 이미지 · 영상 AI 생성 · 편집 ○○○ → 내보내기"], "두 톤 · 시리즈 타이틀 · 엔딩 카드 · 크레딧", `타이틀을 템플릿(또는 프로젝트 복사)으로 저장해 두면 6회차 대표작 · 다음 시리즈에 그대로 쓸 수 있음.
내보내기: 16:9 · 1080p · 30fps.`);
  {
    const s = content("내 편의 시그니처 하나 · CapCut에서", `일곱 겹을 다 올렸으면 내 편의 시그니처를 하나 넣기. 두 개 이상은 도전.`, "실습");
    pill(s, "실습", C.accent1, 1.3);
    const eps = [["EP1 · 화면 분할", "아침 사무실 컷과 밤 사무실 컷을 위아래 트랙에 → 각각 크기 50% · 좌우 배치 → 2초 뒤 엔터 소리에 한쪽만 남기기"], ["EP2 · 스피드 램프 + 흑백 플래시", "자전거 컷 곡선 속도 · 면접 정적 3초 동안 아침 컷 0.5초씩 흑백 필터 → 9씬에서 같은 컷을 컬러로 다시"], ["EP3 · 프리즈 + 9:16 전환", "고개 돌리는 순간 프레임 고정 + 자기소개 자막 · 마지막에 세로로 내보낸 영상을 16:9 위에 키프레임으로 등장"]];
    const c = cols(3, 0.3);
    eps.forEach(([t, b], i) => {
      const x = c.x(i);
      k.card(s, x, 1.8, c.w, 3.5, { fill: i === 1 ? C.text2 : C.background2 });
      const dark = i === 1;
      k.text(s, t, { x: x + 0.25, y: 1.95, w: c.w - 0.5, h: 0.75, fontSize: 16, bold: true, color: dark ? C.accent1 : C.accent2, valign: "top" });
      k.text(s, b, { x: x + 0.25, y: 2.75, w: c.w - 0.5, h: 2.4, fontSize: 15.5, color: dark ? C.background1 : C.text1, valign: "top" });
    });
    k.takeaway(s, "오늘의 세 번째 완성작 · 시그니처는 6회차 대표작에도 하나 가져가기", 5.6);
  }
  {
    const s = content("같은 순간, 다른 편집 · 크로스오버 이어 보기", `세 편 모두 밤 9시 30분 편의점 장면이 있습니다. EP1을 고른 사람 · EP2 · EP3 한 명씩 그 장면만 이어서 틀어 보기. 같은 재료인데 무엇이 달라졌는지.`, "보기");
    pill(s, "보기", C.text2, 1.3);
    const st = [["EP1 지우", "창가 컵라면 · 캔커피는\n누가 놓았는지 모름"], ["EP2 도윤", "캔커피를 놓은 손\n\"유통기한 임박이라서요\""], ["EP3 민호", "계산대에서 그 장면을 봄\n\"연출로는 안 나온다\""]];
    const sw = (CW - 2 * 0.3) / 3;
    st.forEach(([h, b], i) => {
      const x = M + i * (sw + 0.3);
      k.card(s, x, 1.9, sw, 2.0, { fill: i === 1 ? C.text2 : C.background2 });
      k.text(s, h, { x: x + 0.25, y: 2.05, w: sw - 0.5, h: 0.45, fontSize: 18, bold: true, color: i === 1 ? C.accent1 : C.accent2 });
      k.text(s, b, { x: x + 0.25, y: 2.6, w: sw - 0.5, h: 1.2, fontSize: 14, color: i === 1 ? C.background1 : C.text1 });
    });
    k.card(s, M, 4.15, CW, 1.15, { fill: "FBF3DF" });
    k.text(s, "질문: 어디서 음악이 들어왔나? 무음은 있었나? 누구의 얼굴에서 끝났나?", { x: M + 0.3, y: 4.15, w: CW - 0.6, h: 1.15, fontSize: 17, bold: true, valign: "middle" });
    k.takeaway(s, "편집자가 바뀌면 같은 장면의 주인공이 바뀐다", 5.6);
  }

  // ───────────────────────── 6교시 ─────────────────────────
  divider(6, "대표작 만드는 법", "6회차에 만들 한 편을 위해 — 끝까지 보게, 채널로 묶어서", "img07", `목표: 오늘은 만들지 않고 방법만. 훅 공식 다섯 → 끝까지 보게 하는 장치 → 성공 채널 해부 → 채널 브랜딩 한 장 → 유튜브 · 인스타 → 수익화 경로 → 대표작 세 형식과 순서(6회차). 마케팅실무와 겹치지 않게 "콘텐츠 안에서"만.`);
  {
    const s = content("훅 공식 다섯", `숏폼은 첫 3초, 롱폼은 첫 30초. 오늘 AI 드라마의 콜드 오픈도 훅. 6회차 대표작의 첫 문장 · 첫 장면을 이 다섯 중 하나로 미리 정해 오기.`);
    const r = [["질문", "\"이거 나만 그래요?\" · \"왜 다들 ○○할까?\""], ["결과 먼저", "완성된 모습 · 마지막 장면을 첫 장면에 (콜드 오픈)"], ["반전", "예상과 다른 한마디 · 장면 (④ 상황극)"], ["숫자", "\"3가지만\" · \"15년 차\" · \"10분 만에\""], ["공감", "\"퇴근 9시 직장인\" — 내 얘기 같은 상황"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.4 }));
    k.takeaway(s, "훅은 약속. 약속한 것을 영상 안에서 반드시 지키기", 6.15);
  }
  {
    const s = content("끝까지 보게 하는 장치", `시청자는 "다음이 궁금할 때" 남습니다. 4회차 롱폼 문법과 오늘 드라마의 "다음 화"가 같은 원리.`);
    const v = [["FaRoute", "열린 고리", "\"마지막에 ○○도 보여 드릴게요\""], ["FaSyncAlt", "장면 바꾸기", "같은 화면 10초 이상 X · B롤 · 줌 · 각도"], ["FaListOl", "챕터", "롱폼은 구간 나누기, 숏폼은 한 메시지"], ["FaRedo", "다음 편", "끝에 시리즈 다음 편 · 관련 영상"]];
    const c = cols(4, 0.25);
    for (let i = 0; i < 4; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 2.9, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 13.5 });
    k.takeaway(s, "끝까지 본 사람이 다음 영상을 누른다 = 채널이 자란다", 5.1);
  }
  reference("성공 채널 해부 · 내 메인 스타일과 같은 카테고리", `[강사] 예시 채널 한 곳을 같이 본 뒤, 각자 내 메인 스타일과 같은 카테고리의 채널 하나를 찾아 10분 해부(워크북). 가져올 것 하나만 — 6회차 대표작에 넣기.`, ["채널 소개 한 줄은?", "썸네일 · 커버에 반복되는 규칙은?", "시리즈 이름 · 업로드 주기는?", "내가 가져올 것 하나는?"], "channel");
  {
    const s = content("채널 브랜딩 한 장", `채널 = 브랜드. 매번 같은 얼굴(썸네일 · 커버 규칙)과 같은 말투로 보이면 사람들이 기억합니다. 오늘 드라마의 시리즈 타이틀처럼. 워크북 한 장에 채워 두고 6회차 대표작에 적용.`, "기획");
    pill(s, "기획", C.text2, 1.3);
    const rows = [["이름", "기억하기 쉽게 / 무엇을 하는지 보이게"], ["소개 한 줄", "누구에게 · 무엇을 · 어떻게"], ["썸네일 · 커버 규칙", "색 2개 · 글꼴 1개 · 글자 위치 · 얼굴/제품 위치"], ["시리즈", "반복되는 코너 이름 (예: \"그 빌라의 하루\")"], ["업로드 주기", "지킬 수 있는 만큼 (주 1회 롱폼 + 숏폼 2)"]];
    rows.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 3.0 }));
    k.takeaway(s, "규칙이 있으면 다음 영상이 빨라진다", 6.15);
  }
  {
    const s = content("유튜브 · 인스타 같이 쓰기", `둘 다 할 때는 역할을 나누기. 한 번 찍고 여러 번 쓰기(4회차)를 플랫폼별로.`);
    const hw = (CW - 0.3) / 2;
    await k.featureCard(s, M, 1.8, hw, 3.0, { icon: "FaYoutube", head: "유튜브", body: "깊이 · 검색 · 쌓이는 영상\n롱폼 1편 + 쇼츠로 연결\n채널 = 나의 포트폴리오", bodySize: 15 });
    await k.featureCard(s, M + hw + 0.3, 1.8, hw, 3.0, { icon: "FaInstagram", head: "인스타그램", body: "브랜드 · 소식 · 단골\n릴스 + 피드 + 스토리\n프로필 링크 · 위치 · DM", bodySize: 15, dark: true });
    k.takeaway(s, "롱폼 1 → 숏폼 3: 유튜브에 원본, 릴스 · 쇼츠에 조각", 5.2);
  }
  {
    const s = content("수익화 경로 지도", `콘텐츠로 돈이 되는 길은 여러 개. 광고 집행 · 예산은 마케팅실무에서, 이 수업은 "콘텐츠 안에서" 무엇을 할지만. 조건 · 기준은 플랫폼마다 바뀌니 확인.`);
    k.table(s, [
      ["경로", "어떻게", "콘텐츠에서 할 일"],
      ["플랫폼 광고 수익", "조건을 채우면 영상에 광고", "꾸준한 업로드 · 시청 시간"],
      ["협찬 · 브랜디드", "브랜드가 제작 의뢰", "광고 · 협찬 표시 (뒷광고 금지)"],
      ["제휴 마케팅", "링크로 판매되면 수수료", "링크 고지 · 솔직한 리뷰"],
      ["내 사업 판매", "가게 · 상품 · 예약으로 연결", "상품 영상 · 라이브 · 위치 · 링크"],
      ["강의 · 디지털 상품", "노하우를 강의 · 자료로", "정보성 · 토크로 신뢰 쌓기"],
      ["제작 대행 · 프리랜서", "남의 영상 · AI 영상 제작", "포트폴리오 = 내 채널"],
    ], { x: M, y: 1.75, w: CW, colW: [2.8, 4.4, CW - 7.2], rowH: 0.56, fontSize: 13.5, align: "left" });
    k.takeaway(s, "내 메인 스타일에 맞는 경로 하나를 워크북에 동그라미", 6.05);
  }
  {
    const s = content("6회차 대표작 · 세 가지 형식 중 하나", `6회차에 만들 대표작의 형식을 오늘 정해 두기. 메인 스타일이 형식을 정합니다.`, "6회차");
    pill(s, "6회차", C.text2, 1.5);
    const v = [["FaVideo", "롱폼 1편", "16:9 · 2~4분\n브이로그 · 정보성 · 리뷰 · 토크\n+ 숏폼 1편"], ["FaMobileAlt", "숏폼 시리즈 3편", "9:16 · 15~30초 × 3\n상품 이미지 · 상황극 · 정보 카드\n같은 시리즈 이름"], ["FaFilm", "AI 영상 1편", "16:9 또는 9:16 · 1~3분\nAI 드라마 · 상품 광고 · 브랜드 필름"]];
    const c = cols(3, 0.3);
    for (let i = 0; i < 3; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 3.2, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 14 });
    k.takeaway(s, "망설여지면 숏폼 시리즈가 가장 빠름 · AI 드라마는 재료 준비가 가장 많음", 5.4);
  }
  {
    const s = content("6회차 대표작 순서 · 카테고리 카드대로", `4 · 5회차 카테고리 카드 한 장이 그대로 제작 순서. 6회차에 바로 편집에 들어갈 수 있게 C(구조)와 재료를 미리 준비해 오기.`, "6회차");
    pill(s, "6회차", C.text2, 1.5);
    const st = [["C 구조", "카드의 구조 막대에 내 장면 넣기 — 오늘 워크북에"], ["재료 준비", "찍어 오기 · AI 컷 만들어 오기 · 한 폴더로"], ["가편집", "구조 순서대로 · 길이 먼저 (6회차)"], ["E 편집", "카드의 핵심 기법 2~3개 + 오늘의 시그니처 (6회차)"], ["F · G", "제목 · 썸네일 · 커버 · 체크 다섯 (6회차)"]];
    st.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.2 }));
    k.takeaway(s, "1 · 2번은 오늘 집에 가서, 3~5번은 6회차 수업에서", 6.15);
  }

  // ───────────────────────── 7교시 ─────────────────────────
  divider(7, "업로드 · 6회차 준비", "오늘 완성한 세 편을 올리고, 대표작 재료를 정한다", "img08", `목표: 브이로그 · AI 상품 릴스 · AI 드라마 업로드(표시 확인) → 링크 제출 → 6회차 대표작 준비물 정하기.`);
  {
    const s = content("업로드 · 채널 정리", `4회차 업로드 체크(제목 · 설명 · 챕터 · 썸네일 · 표시)를 그대로. 세 편 모두 올리기 어려우면 AI 드라마 하나라도. 링크는 공용 폴더(또는 폼)에.`, "업로드");
    const r = [["브이로그 (롱폼)", "제목 · 설명 첫 두 줄 · 챕터 · 썸네일"], ["AI 상품 릴스", "커버 · 첫 1초 · 음원은 앱 안에서 · AI 생성 표시"], ["AI 드라마 (롱폼)", "시리즈 제목 · EP 번호 · 크레딧 · AI 생성 표시"], ["채널 정리", "소개 한 줄 · 재생목록(시리즈 이름)"], ["링크 제출", "세 편 링크를 공용 폴더(또는 폼)에"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.8 }));
    k.takeaway(s, "채널을 처음 보는 사람이 10초 안에 무슨 채널인지 알게", 6.15);
  }
  {
    const s = content("6회차 준비 · 대표작 재료 챙겨 오기", `6회차(12/10)는 대표작을 만드는 날. 수업 시간에 편집만 할 수 있게 재료를 준비해 오기. 준비가 어려우면 오늘 완성한 세 편 중 하나를 다듬어 대표작으로 해도 됩니다.`, "준비");
    pill(s, "준비", C.accent1, 1.3);
    const hw = (CW - 0.3) / 2;
    k.card(s, M, 1.8, hw, 3.9, { fill: C.background2 });
    k.text(s, "준비해 올 것", { x: M + 0.3, y: 1.95, w: hw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent2 });
    k.checklist(s, ["메인 스타일 · 형식 하나 (워크북)", "기획 한 줄 + 구조(카드 C)", "재료 폴더: 찍은 컷 · AI 컷 · 음악", "훅 하나 · 시그니처 하나 정해 오기"], { x: M + 0.3, y: 2.5, w: hw - 0.6, h: 3.0, fontSize: 14.5, paraSpaceAfter: 10 });
    const x2 = M + hw + 0.3;
    k.card(s, x2, 1.8, hw, 3.9, { fill: C.text2 });
    k.text(s, "6회차에 하는 것", { x: x2 + 0.3, y: 1.95, w: hw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent1 });
    k.checklist(s, ["가편집 → 다듬기 (카드 E · F · G)", "시리즈 타이틀 · 엔딩 · 자막 스타일", "숏폼 하나 더 · 썸네일", "업로드 · 서로 보기"], { x: x2 + 0.3, y: 2.5, w: hw - 0.6, h: 3.0, fontSize: 14.5, color: C.background1, paraSpaceAfter: 10 });
    k.takeaway(s, "재료가 준비되면 6회차는 편집만 하면 된다", 6.0);
  }
  {
    const s = pres.addSlide({ masterName: "COVER", sectionTitle: sec });
    fullBleed(s, "img01");
    s.addText("세 편을\n끝까지", { placeholder: "title" });
    s.addText("다음 시간, 내 대표작을 만듭니다 — 6회차", { placeholder: "body" });
    s.addNotes(`마무리. 링크 제출 확인, 6회차 대표작 준비물(메인 스타일 · 기획 한 줄 · 구조 · 재료 폴더) 다시 안내.
수업 후: 단톡방에 핸드북 5장 · 워크북 · AI 드라마 프롬프트 모음 · 6회차 준비 안내 공지.`);
  }


  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

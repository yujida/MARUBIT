// 6회차 (12/10) 슬라이드 생성: node build/session6_slides.js [출력 경로]
// 내용 기준: build/session6/outline.md
const path = require("path");
const { THEME, HEX, W, H, M, newDeck, makeKit } = require("./lib/deck");
const { prepare } = require("./lib/images");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const OUT = process.argv[2] || path.join(__dirname, "..", "lectures", "06", "6회차_나의대표작_슬라이드.pptx");
const REFS = false;
const REF_DIR = "";
const REF = {};
const CW = W - 2 * M;
const TOTAL = 0; // 따라하기 수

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
  const img = await prepare("s6", IMAGE_SPECS);
  if (img.missing.length) console.log("이미지 없음(그라데이션으로 대체):", img.missing.join(", "));

  const FOOTER = "AI콘텐츠 크리에이터 실무 · 촬영편집 6회차 — 나의 대표작";
  const { pres, C } = newDeck({ title: "촬영편집 6회차 — 나의 대표작", footer: FOOTER });
  const k = makeKit(pres, C);
  const { S } = k;
  let sec = "시작";
  let period = 0;
  let periodName = "시작";

  const content = (title, notes, part) => {
    const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: sec });
    k.kicker(s, (period ? `PART ${period} · ${periodName}` : "6회차 · 나의 대표작") + (part ? `  ·  ${part}` : ""));
    if (period) k.progress(s, period, 4);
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
    sec = `PART ${n} ${title}`;
    pres.addSection({ title: sec });
    const s = pres.addSlide({ masterName: "DIVIDER", sectionTitle: sec });
    fullBleed(s, imgKey);
    k.text(s, String(n).padStart(2, "0"), { x: M, y: 1.45, w: 4, h: 1.9, fontSize: 110, bold: true, color: C.accent1, valign: "bottom" });
    k.text(s, `PART ${n}`, { x: M + 0.08, y: 1.15, w: 3, h: 0.35, fontSize: 14, bold: true, color: C.accent6, charSpacing: 2 });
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
    s.addText("6회차\n나의 대표작", { placeholder: "title" });
    s.addText("내 콘텐츠를 만들고, 내 채널에 올리고, 함께 본다", { placeholder: "body" });
    k.text(s, "2026. 12. 10 (목)  ·  1공학관", { x: M, y: 6.5, w: 8, h: 0.35, fontSize: 13, color: "C9D3CE" });
    s.addNotes(`[시작 전] CapCut 로그인 · 재료 폴더(찍어 온 컷 · AI 컷 · 음악)가 노트북에 있는지 확인. 유튜브 로그인(업로드할 계정)도 미리.
오늘은 마지막 시간. 각자 메인 스타일로 대표작을 만들어 내 유튜브에 올리고, 단톡방에 링크를 올리면 다 같이 봅니다.`);
  }
  {
    const s = content("오늘의 흐름", `편집 2시간이 오늘의 중심. 올리면 단톡방에 링크 → 올라온 순서대로 함께 보기. 짧아도 괜찮고, 다 못 만들었어도 만든 데까지 보여 주면 됩니다.`);
    const rows = [["시작", "오늘의 기준 · 대표작 준비 점검", "C9D3CE"], ["편집", "2시간 · 중간 점검 세 번", "FBF3DF"], ["업로드 · 공유", "내 유튜브 → 단톡방에 링크", null], ["함께 보기", "한 편씩 보고 이야기", null], ["마무리", "6회 돌아보기 · 계속 올리는 법", null]];
    rows.forEach(([h, b, f], i) => {
      const y = 1.8 + i * 0.86;
      k.card(s, M, y, CW, 0.74, { fill: f === "FBF3DF" ? "FBF3DF" : i % 2 ? "FFFFFF" : C.background2, line: i % 2 && !f ? "DDE4E0" : undefined });
      k.badge(s, M + 0.2, y + 0.15, 0.44, i + 1, { fontSize: 13 });
      k.text(s, h, { x: M + 0.85, y, w: 3.2, h: 0.74, fontSize: 18, bold: true, valign: "middle" });
      k.text(s, b, { x: M + 4.1, y, w: CW - 4.4, h: 0.74, fontSize: 15, color: C.accent5, valign: "middle" });
    });
    k.takeaway(s, "오늘의 원칙: 짧아도 완성 — 올린 사람이 이긴다", 6.2);
  }
  {
    const s = content("오늘의 기준 · 이렇게 보고 이야기해요", `피드백은 이 다섯 가지를 기준으로 합니다. 편집하면서 먼저 스스로 체크. 4 · 5회차에 카테고리마다 정리한 "장면 흐름" · "편집 기법" · "올리기 전 체크"와 같은 기준입니다.`);
    const v = [["FaBolt", "훅", "첫 3초(숏폼) · 첫 30초(롱폼)에 보고 싶어지나"], ["FaRoute", "구조", "내 카테고리의 장면 흐름대로 가나 (처음 → 중간 → 끝)"], ["FaCut", "핵심 기법", "내 카테고리에서 배운 편집 기법 두 가지 이상"], ["FaVolumeUp", "소리 · 자막", "목소리 0dB · 음악 −15~−20dB · 자막 오타"], ["FaFlagCheckered", "마무리", "제목 · 썸네일 · 엔딩 · AI · 광고 표시"]];
    const c = cols(5, 0.2);
    for (let i = 0; i < 5; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 3.1, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 13 });
    k.card(s, M, 5.1, CW, 0.8, { fill: C.text2 });
    k.text(s, "함께 볼 때: 강사가 보고 이야기 → \"여러분은 어땠어요?\" 한두 마디 → 다음 영상", { x: M + 0.3, y: 5.1, w: CW - 0.6, h: 0.8, fontSize: 16, bold: true, color: C.background1, valign: "middle" });
    k.takeaway(s, "잘한 점 하나 · 바꾸면 좋을 점 하나 — 다음 영상이 좋아지는 이야기", 6.15);
  }
  {
    const s = content("대표작 준비 점검", `5회차 끝에 정한 메인 스타일과 준비물을 확인. 재료가 적으면 길이를 줄이세요 — 숏폼 한 편도 대표작입니다.`, "점검");
    pill(s, "점검", C.accent1, 1.3);
    const r = [["메인 스타일 · 형식", "①~⑦ 중 하나 · 롱폼 / 숏폼 시리즈 / AI 영상"], ["기획 한 줄", "누구에게 · 무엇을 · 어떻게 보여 주는 한 편"], ["장면 흐름", "처음 → 중간 → 끝, 장면 순서를 정해 왔나"], ["재료 폴더", "찍은 컷 · AI 컷 · 음악을 한 폴더로 → 노트북에 복사"], ["훅 · 나만의 기법", "첫 장면 하나 · 내가 꼭 넣을 편집 기법 하나"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.9 }));
    k.takeaway(s, "재료가 모자라면 길이를 줄인다 — 30초도 완성이면 대표작", 6.15);
  }

  // ───────────────────────── PART 1 · 편집 ─────────────────────────
  divider(1, "대표작 편집", "2시간 — 가편집, 다듬기, 마무리", "img02", `편집 2시간. 중간 점검 세 번에서 강사가 다 같이 멈추고 진도를 확인합니다. 막히면 옆자리 · 빠른 참고 슬라이드 · 손 들기.`);
  {
    const s = content("편집 2시간 · 중간 점검 세 번", `점검 시간마다 다 같이 1분 멈추고 "지금 어디까지?" 확인. 늦은 사람 옆에 강사가 먼저 갑니다. 중간에 5분 쉬기.`, "편집");
    pill(s, "편집", C.accent1, 1.3);
    const st = [["40분", "가편집", "구조 순서대로 컷을 다 놓기\n길이 먼저 맞추기\n효과는 아직 X"], ["80분", "다듬기", "소리 레벨 · 자막\n카테고리 편집 기법 두 가지\n나만의 편집 기법 하나"], ["110분", "마무리", "첫 3초 훅 다시 보기\n엔딩 · 제목 · 썸네일\n내보내기 · 폰으로 확인"]];
    const c = cols(3, 0.3);
    st.forEach(([t, h, b], i) => {
      const x = c.x(i);
      k.card(s, x, 1.8, c.w, 3.6, { fill: i === 2 ? C.text2 : C.background2 });
      const dark = i === 2;
      k.text(s, t, { x: x + 0.3, y: 1.95, w: c.w - 0.6, h: 0.6, fontSize: 28, bold: true, color: C.accent1 });
      k.text(s, h, { x: x + 0.3, y: 2.6, w: c.w - 0.6, h: 0.5, fontSize: 20, bold: true, color: dark ? C.background1 : C.text1 });
      k.text(s, b, { x: x + 0.3, y: 3.2, w: c.w - 0.6, h: 2.0, fontSize: 15, color: dark ? "C9D3CE" : C.accent5, valign: "top" });
    });
    k.takeaway(s, "40분에 가편집이 안 됐으면 → 길이를 줄이고 다음 단계로", 5.75);
  }
  {
    const s = content("빠른 참고 · 카테고리별 흐름과 편집 ①~④", `막히면 내 카테고리부터 찾기. 윗줄 "흐름"은 장면 순서, 아랫줄 "편집"은 꼭 써 볼 편집 기법. 자세한 건 4회차 워크북 · 핸드북 4장.`, "참고");
    pill(s, "참고", C.text2, 1.3);
    const cards = [["① 브이로그", "흐름  인트로 → 흐름 → 하이라이트 → 아웃트로", "편집  L컷 · B롤 · 음악 덕킹"], ["② 정보성 · 리뷰", "흐름  문제 → 약속 → 핵심 셋 → 요약 · 행동", "편집  화면 확대 · 번호 · 정보 카드"], ["③ 상품 이미지", "흐름  훅 → 디테일 → 쓰는 장면 → 히어로 → 엔딩", "편집  비트 컷 · 스피드 램프 · 한 톤"], ["④ 공감 상황극", "흐름  누가 + 상황 → 공감 → 반전 한마디", "편집  살아 있는 컷 · 말풍선 타이밍 · 반전 한 박자"]];
    cards.forEach(([t, c1, e], i) => {
      const col = i % 2, r = Math.floor(i / 2), bw = (CW - 0.3) / 2;
      const x = M + col * (bw + 0.3), y = 1.8 + r * 2.05;
      k.card(s, x, y, bw, 1.85, { fill: r % 2 ? "FFFFFF" : C.background2, line: r % 2 ? "DDE4E0" : undefined });
      k.text(s, t, { x: x + 0.3, y: y + 0.15, w: bw - 0.6, h: 0.45, fontSize: 18, bold: true, color: C.accent2 });
      k.text(s, c1, { x: x + 0.3, y: y + 0.7, w: bw - 0.6, h: 0.45, fontSize: 14 });
      k.text(s, e, { x: x + 0.3, y: y + 1.2, w: bw - 0.6, h: 0.45, fontSize: 14, bold: true });
    });
    k.takeaway(s, "순서가 헷갈리면 흐름을, 밋밋하면 편집 기법을 보기", 6.05);
  }
  {
    const s = content("빠른 참고 · 카테고리별 흐름과 편집 ⑤~⑦", `5회차에 배운 세 카테고리. AI 영상이면 오늘은 만들어 온 이미지 · 영상으로 편집만 — 생성이 막히면 이미지 + 키프레임.`, "참고");
    pill(s, "참고", C.text2, 1.3);
    const cards = [["⑤ 토크 · 인터뷰", "흐름  누구인지 → 질문 1 · 2 · 3 → 센 한마디", "편집  군말 지우기 · 두 카메라 · 센 문장 강조"], ["⑥ 라이브 · 하이라이트", "흐름  오프닝 → 문제 → 보여 주기 → 증거 → 혜택 → 마감", "편집  자막으로 하이라이트 찾기 · 9:16 · 정보 카드"], ["⑦ AI 영상 · AI 드라마", "흐름  상황 → 하루 → 전환 → 변화 → 여운", "편집  일곱 겹(타이틀 · 내레이션 · 소리 · 음악 · 색 · 엔딩) · 대사 처리 · 나만의 기법"]];
    cards.forEach(([t, c1, e], i) => {
      const y = 1.8 + i * 1.3;
      k.card(s, M, y, CW, 1.15, { fill: i % 2 ? "FFFFFF" : C.background2, line: i % 2 ? "DDE4E0" : undefined });
      k.text(s, t, { x: M + 0.3, y, w: 3.4, h: 1.15, fontSize: 18, bold: true, color: C.accent2, valign: "middle" });
      k.text(s, c1, { x: M + 3.8, y: y + 0.12, w: CW - 4.1, h: 0.45, fontSize: 14 });
      k.text(s, e, { x: M + 3.8, y: y + 0.58, w: CW - 4.1, h: 0.45, fontSize: 14, bold: true });
    });
    k.takeaway(s, "AI 컷이 들어가면 업로드 때 AI 생성 표시", 5.95);
  }
  {
    const s = content("자주 막히는 것", `손 들기 전에 먼저 여기서 찾아보기. 그래도 안 되면 옆자리 → 강사.`, "참고");
    pill(s, "참고", C.text2, 1.3);
    k.table(s, [
      ["막힌 곳", "이렇게"],
      ["미디어 없음 (빨간 화면)", "재료 폴더를 노트북에 복사한 뒤 다시 가져오기 — 원본 위치를 옮기지 않기"],
      ["소리를 들을 수 없다", "파형 · dB로 맞추기 (목소리 0dB · 음악 −15~−20dB) → 내보내서 폰으로"],
      ["자막 오타가 많다", "자동 캡션 → 자막 목록에서 한꺼번에 고치기, 강조는 단어 하나만"],
      ["비율이 다르다 (16:9 ↔ 9:16)", "프로젝트 비율부터 정하고, 잘린 화면은 위치 · 크기 다시"],
      ["영상이 너무 길다", "구조에서 한 구간 통째로 빼기 — 조금씩 자르는 것보다 빠름"],
      ["AI 영상이 모자라다", "이미지 + 키프레임(100% → 110%)으로 채우기"],
      ["내보내기", "1080p · 30fps · 롱폼 16:9 / 숏폼 9:16"],
    ], { x: M, y: 1.75, w: CW, colW: [3.6, CW - 3.6], rowH: 0.5, fontSize: 13.5, align: "left" });
    k.takeaway(s, "막히면 5분 이상 혼자 붙잡지 않기", 6.15);
  }
  {
    const s = content("110분 · 마무리 체크", `내보내기 전에 마지막으로. 다 됐으면 먼저 업로드하고 단톡방에 링크 → 시간이 남으면 숏폼 한 편 더.`, "편집");
    pill(s, "편집", C.accent1, 1.3);
    const base = [["첫 3초 훅", "처음 장면만 다시 보기"], ["장면 흐름", "처음 → 중간 → 끝 순서대로"], ["편집 기법 둘 + 나만의 기법", "빠른 참고 슬라이드"], ["소리 · 자막", "0dB · −18dB · 오타"], ["엔딩", "채널 이름 · 다음 편 한 줄"], ["내보내기", "폰으로 확인"]];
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
    k.text(s, "+ 시간이 남으면", { x: rx + 0.3, y: 2.05, w: rw - 0.6, h: 0.4, fontSize: 15, bold: true, color: C.accent1 });
    [["숏폼 한 편 더", "센 장면 · 9:16"], ["썸네일 3안", "옆자리 1초 테스트"]].forEach(([h, b], i) => {
      const y = 2.6 + i * 1.05;
      k.text(s, `☐  ${h}`, { x: rx + 0.3, y, w: rw - 0.6, h: 0.42, fontSize: 17, bold: true, color: C.background1 });
      k.text(s, b, { x: rx + 0.75, y: y + 0.42, w: rw - 1.0, h: 0.4, fontSize: 12.5, color: "C9D3CE" });
    });
    k.takeaway(s, "완벽보다 완성. 지금 내보내면 오늘 함께 볼 수 있다", 5.4);
  }

  // ── 먼저 끝난 사람을 위한 6회 핵심 다시 보기 (워크북에는 없음) ──
  statement("먼저 끝났다면 · 6회 핵심 다시 보기", "편집 중인 사람은 계속 — 끝난 사람은 앞 화면을 함께", `[강사] 먼저 끝난 사람이 몇 명 생기면 앞 화면에 틀어 두고 훑기. 편집 중인 사람은 방해하지 않게 작은 목소리로, 또는 화면만 넘겨 두기. 한 회차당 2~3분.`);
  const recap = (no, title, sub, items, take, notes) => {
    const s = content(`${no} · ${title}`, sub + (notes ? "\n" + notes : ""), "다시 보기");
    pill(s, "다시 보기", C.text2, 1.7);
    items.forEach(([h, b], i) => {
      const col = i % 2, r = Math.floor(i / 2), bw = (CW - 0.3) / 2;
      const x = M + col * (bw + 0.3), y = 1.85 + r * 1.95;
      k.card(s, x, y, bw, 1.75, { fill: (col + r) % 2 ? "FFFFFF" : C.background2, line: (col + r) % 2 ? "DDE4E0" : undefined });
      k.text(s, h, { x: x + 0.3, y: y + 0.15, w: bw - 0.6, h: 0.45, fontSize: 18, bold: true, color: C.accent2 });
      k.text(s, b, { x: x + 0.3, y: y + 0.65, w: bw - 0.6, h: 1.0, fontSize: 15.5, valign: "top" });
    });
    k.takeaway(s, take, 5.85);
  };
  recap("1회차", "보는 눈", "카메라와 화면의 언어 — 찍기 전에 보는 법", [
    ["샷 크기 · 앵글", "와이드(어디) · 미디엄(누가) · 클로즈업(감정)\n눈높이 · 하이 앵글 · 로우 앵글"],
    ["빛", "창을 얼굴 앞쪽에, 역광은 일부러 쓸 때만\n천장 조명보다 옆에서 오는 빛"],
    ["5샷 시퀀스", "손 · 얼굴 · 와이드 · 어깨 너머 · 특이한 각도\n= 편집할 재료가 생긴다"],
    ["폰 촬영 기본", "초점 · 노출 잠금, 60fps로 찍으면 부드러운 슬로\n소리는 입에서 한 뼘"],
  ], "편집은 촬영에서 시작된다 — 같은 장면을 여러 크기로", `1회차 핸드북 1장 · 카메라와 화면의 언어.`);
  recap("2회차", "기획하는 머리", "찍기 전에 정하는 일 — 누구에게 · 무엇을 · 왜 · 어떻게", [
    ["아이템", "내 안에서(경력 · 사업 · 취미 · 의외의 모습)\n시장에서(검색 자동완성 · 댓글 속 질문)"],
    ["레퍼런스 해부 6칸", "누가 · 누구에게 · 무엇을 · 어떻게 · 왜 보나\n· 내가 가져올 것 / 버릴 것"],
    ["나만의 각도", "[아이템] × [나만의 경험 · 관점] × [형식]\n구독할 이유 한 줄: \"구독하면 ○○한 느낌\""],
    ["훅 여섯", "질문 · 결과 먼저 · 반전 · 숫자 · 공감 상황\n· 비포 애프터 — 첫 3초에"],
  ], "형식은 빌리고, 내용은 내 것으로", `2회차 핸드북 2장 · 기획에서 발행까지.`);
  recap("3회차", "CapCut 완전정복", "고르기 · 자르기 · 붙이기 · 다듬기", [
    ["편집 순서", "정리 → 가편집 → 본편집(리듬 · 소리 · 자막 · 색)\n→ 내보내기 · 원본 폴더는 옮기지 않기"],
    ["자르기 · 리듬", "Ctrl + B 분할 · Q / W 앞뒤 지우기\n같은 동작은 다른 크기로 이어 붙이기"],
    ["화면", "크기 · 속도(슬로 · 곡선) · 색 맞추기\n레이어 · 마스크 · 키프레임 · 전환은 두 종류까지"],
    ["소리 · 자막", "목소리 0dB · 음악 −15~−20dB · 페이드\n자동 캡션 → 오타 → 강조는 단어 하나"],
  ], "소리는 파형과 숫자로, 확인은 폰으로", `3회차 핸드북 3장. 단축키 · 메뉴 이름은 버전마다 조금 다를 수 있음.`);
  recap("4회차", "카테고리 A to Z ① 보여주는 영상", "A 정의 → B 레퍼런스 → C 기획 → D 촬영 → E 편집 → F 발행 → G 체크", [
    ["① 브이로그", "인트로 → 흐름 → 하이라이트 → 아웃트로\nL컷 · B롤 · 음악 덕킹"],
    ["② 정보성 · 리뷰", "문제 → 약속 → 핵심 셋 → 요약\n화면 확대 · 정보 카드 · 광고 표시"],
    ["③ 상품 이미지", "훅 → 디테일 → 쓰는 장면 → 히어로 → 엔딩\n비트 컷 · 스피드 램프 · 한 톤"],
    ["④ 공감 상황극", "누가 + 상황 → 공감 → 반전 한마디\n살아 있는 컷 · 말풍선 타이밍"],
  ], "롱폼은 끝까지, 숏폼은 멈추게 — 한 번 찍고 여러 번 쓰기", `4회차 핸드북 4장.`);
  recap("5회차", "카테고리 A to Z ② 말하는 · 만드는 영상", "말이 내용이 되는 영상, 찍을 수 없는 장면을 만드는 영상", [
    ["⑤ 토크 · 인터뷰", "누구인지 → 질문 1 · 2 · 3 → 센 한마디\n군말 지우기 · 두 카메라 · 센 문장 강조"],
    ["⑥ 라이브 · 라이브커머스", "큐시트 · 판매 멘트(문제 → 증거 → 혜택)\n다시보기에서 하이라이트 숏폼 · 표시 · 개인정보"],
    ["⑦ AI 영상 · AI 드라마", "캐릭터 시트 → 대본 → 이미지 → 영상 → 내레이션\n영상은 꼭 필요한 컷만, 나머지는 키프레임"],
    ["재미는 편집에서", "편집 레이어 일곱 · 대사는 얼굴 없이 L컷\n무음 2초 · 나만의 편집 기법 · 훅과 채널 브랜딩"],
  ], "이야기는 사람이, 장면은 AI가, 재미는 편집이", `5회차 핸드북 5장.`);
  {
    const s = content("다섯 가지만 기억하기", `여섯 번의 수업을 다섯 줄로. 다음 영상을 만들 때 이 다섯 줄만 다시 보면 됩니다.`, "다시 보기");
    pill(s, "다시 보기", C.text2, 1.7);
    const r = [["첫 3초", "보고 싶어지는 장면 · 말부터 (훅)"], ["흐름 먼저", "장면 순서를 먼저 — 가편집은 길이부터"], ["소리는 숫자로", "목소리 0dB · 음악 −15~−20dB · 폰으로 확인"], ["강조는 하나", "자막 · 전환 · 효과는 적을수록 또렷하다"], ["표시는 정직하게", "AI 생성 · 광고 · 출연 동의 · 실물대로"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.6 }));
    k.takeaway(s, "찍고 → 정하고 → 자르고 → 카테고리로 묶고 → 내 채널에", 6.15);
  }

  // ───────────────────────── PART 2 · 업로드 · 공유 ─────────────────────────
  divider(2, "업로드 · 공유", "내 유튜브에 올리고, 단톡방에 링크", "img03", `올린 순서대로 함께 봅니다. 다 못 만들었으면 만든 데까지 올려도 OK, 업로드가 안 되면 파일로 보여 줘도 됩니다.`);
  {
    const s = content("유튜브 업로드 체크", `4회차 업로드 체크 그대로. 공개가 부담되면 "일부 공개"(링크가 있는 사람만)로 올려도 됩니다.`, "업로드");
    const r = [["제목", "검색될 말 + 궁금해지는 한마디"], ["설명 첫 두 줄", "무엇을 · 누구에게 (더보기 전에 보이는 곳)"], ["썸네일 · 커버", "브랜딩 한 장의 규칙대로 (색 · 글꼴 · 위치)"], ["표시", "AI 생성 · 유료 광고 포함 (해당되면) · 아동용 아님"], ["공개 범위", "공개 또는 일부 공개 → 링크 복사"]];
    r.forEach(([h, b], i) => k.row(s, M, 1.8 + i * 0.85, CW, 0.72, { n: i + 1, head: h, body: b, headW: 2.6 }));
    k.takeaway(s, "업로드 처리 중에도 링크는 바로 복사할 수 있다", 6.15);
  }
  {
    const s = content("단톡방에 이렇게 올리기", `올라온 순서가 상영 순서. 아래 형식 그대로 한 메시지로.`, "공유");
    k.card(s, M, 1.8, 6.6, 3.6, { fill: "FBF3DF" });
    k.text(s, "[이름] 제목\n카테고리 ○ · 롱폼 / 숏폼 / AI\n한 줄: 누구에게 무엇을 보여 주는 영상\n가장 신경 쓴 것: ○○\n링크", { x: M + 0.4, y: 2.0, w: 6.0, h: 3.2, fontSize: 18, bold: true, valign: "top", lineSpacingMultiple: 1.25 });
    const rx = M + 6.9, rw = CW - 6.9;
    k.card(s, rx, 1.8, rw, 3.6, { fill: C.text2 });
    k.text(s, "못 올렸다면", { x: rx + 0.3, y: 1.95, w: rw - 0.6, h: 0.45, fontSize: 17, bold: true, color: C.accent1 });
    k.checklist(s, ["만든 데까지 내보내서 올리기", "업로드가 안 되면 파일로 보여 주기", "수업 끝나고 올려도 단톡방에 링크"], { x: rx + 0.3, y: 2.55, w: rw - 0.6, h: 2.6, fontSize: 15, color: C.background1, paraSpaceAfter: 12 });
    k.takeaway(s, "\"가장 신경 쓴 것\"을 적어 주면 그 부분을 먼저 봅니다", 5.7);
  }

  // ───────────────────────── PART 3 · 함께 보기 ─────────────────────────
  divider(3, "함께 보기", "한 편씩 보고, 이야기하고, 다음 영상으로", "img04", `단톡방 순서대로. 긴 영상은 앞부분 위주로 보고, 짧은 영상은 끝까지. 강사 피드백 → "여러분은 어땠어요?" 한두 마디 → 다음.`);
  {
    const s = content("이렇게 봅니다", `보는 사람은 워크북에 짧게 메모(이름 · 좋았던 점 · 가져가고 싶은 것). 내 영상에 들은 이야기도 적어 두기 — 다음 영상의 할 일이 됩니다.`, "보기");
    pill(s, "보기", C.text2, 1.3);
    const st = [["단톡방 순서", "올라온 순서대로 강사가 틀기"], ["보기", "짧으면 끝까지 · 길면 앞부분 위주"], ["강사 이야기", "잘한 점 하나 · 바꾸면 좋을 점 하나"], ["여러분은?", "한두 마디 듣고 다음 영상으로"]];
    const sw = (CW - 3 * 0.25) / 4;
    st.forEach(([h, b], i) => {
      const x = M + i * (sw + 0.25);
      k.card(s, x, 1.95, sw, 2.4, { fill: i === 2 ? C.text2 : C.background2 });
      k.text(s, String(i + 1), { x: x + 0.25, y: 2.07, w: 1, h: 0.6, fontSize: 26, bold: true, color: C.accent1 });
      k.text(s, h, { x: x + 0.25, y: 2.7, w: sw - 0.5, h: 0.5, fontSize: 18, bold: true, color: i === 2 ? C.background1 : C.text1 });
      k.text(s, b, { x: x + 0.25, y: 3.25, w: sw - 0.5, h: 1.0, fontSize: 14, color: i === 2 ? "C9D3CE" : C.accent5 });
    });
    k.card(s, M, 4.65, CW, 0.9, { fill: "FBF3DF" });
    k.text(s, "들을 때의 약속: 처음 만든 영상이에요. 잘한 점을 먼저, 바꿀 점은 하나만.", { x: M + 0.3, y: 4.65, w: CW - 0.6, h: 0.9, fontSize: 16, bold: true, valign: "middle" });
    k.takeaway(s, "다른 사람의 영상에서 하나씩 가져가면 다음 영상이 빨라진다", 5.85);
  }
  statement("상영", "단톡방 순서대로 — 첫 번째 영상부터", `[강사] 단톡방 링크를 순서대로 열기. 시간을 보며 긴 영상은 앞 1~2분 위주로. 다 못 본 영상은 수업 후 단톡방에서 댓글로.`);

  // ───────────────────────── PART 4 · 마무리 ─────────────────────────
  divider(4, "마무리", "6회를 돌아보고, 다음 영상으로", "img05", `6회 돌아보기 → 계속 올리는 법 → 마지막 인사.`);
  {
    const s = content("6회 돌아보기", `보는 눈에서 시작해 내 채널의 대표작까지. 여섯 번 동안 한 일을 한 장에.`);
    const st = [["1회차", "보는 눈", "카메라 · 구도 · 빛"], ["2회차", "기획하는 머리", "기획 · 훅 · 발행"], ["3회차", "CapCut 완전정복", "컷 · 전환 · 자막 · 소리"], ["4회차", "카테고리 ①", "브이로그 · 리뷰 · 상품 · 상황극"], ["5회차", "카테고리 ②", "토크 · 라이브 · AI 드라마"], ["6회차", "나의 대표작", "만들고 · 올리고 · 함께 보기"]];
    const sw = (CW - 5 * 0.2) / 6;
    st.forEach(([n, h, b], i) => {
      const x = M + i * (sw + 0.2);
      const last = i === 5;
      k.card(s, x, 2.0, sw, 2.8, { fill: last ? C.accent1 : i % 2 ? "FFFFFF" : C.background2, line: i % 2 && !last ? "DDE4E0" : undefined });
      k.text(s, n, { x: x + 0.15, y: 2.15, w: sw - 0.3, h: 0.4, fontSize: 13, bold: true, color: last ? C.text1 : C.accent2 });
      k.text(s, h, { x: x + 0.15, y: 2.6, w: sw - 0.3, h: 0.9, fontSize: 16, bold: true, color: C.text1 });
      k.text(s, b, { x: x + 0.15, y: 3.55, w: sw - 0.3, h: 1.1, fontSize: 12.5, color: last ? C.text1 : C.accent5 });
    });
    k.takeaway(s, "찍고 → 기획하고 → 편집하고 → 카테고리로 묶고 → 내 채널에", 5.2);
  }
  {
    const s = content("계속 올리는 법", `대표작은 끝이 아니라 첫 편. 채널은 꾸준함으로 자랍니다. 오늘 워크북에 다음 영상 세 개의 기획 한 줄을 적고 가기.`);
    const v = [["FaCalendarCheck", "업로드 루틴", "지킬 수 있는 만큼: 주 1회 롱폼 + 숏폼 2"], ["FaListUl", "다음 영상 세 개", "기획 한 줄 세 개를 미리 — 막히지 않게"], ["FaRecycle", "한 번 찍고 여러 번", "롱폼 1 → 숏폼 3 (4회차)"], ["FaChartLine", "숫자 보기", "조회수보다 시청 지속 시간 · 첫 30초 이탈"]];
    const c = cols(4, 0.25);
    for (let i = 0; i < 4; i++) await k.featureCard(s, c.x(i), 1.8, c.w, 3.0, { icon: v[i][0], head: v[i][1], body: v[i][2], bodySize: 13.5 });
    k.takeaway(s, "오늘 들은 \"바꾸면 좋을 점\" 하나 = 다음 영상의 할 일 하나", 5.15);
  }
  {
    const s = pres.addSlide({ masterName: "COVER", sectionTitle: sec });
    fullBleed(s, "img01");
    s.addText("이제,\n내 채널에서", { placeholder: "title" });
    s.addText("여섯 번 동안 함께해 주셔서 고맙습니다", { placeholder: "body" });
    s.addNotes(`마무리 인사. 수업 후: 단톡방에 못 본 영상 링크 댓글, 워크북 · 핸드북 공지.`);
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

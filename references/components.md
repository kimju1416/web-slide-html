# 슬라이드 컴포넌트 스니펫 모음

`assets/template.html`의 `<style>`가 이미 모든 클래스를 정의한다. 아래는 `<section class="slide">...</section>` 안에 바로 붙여 쓰는 조각이다. 클래스 이름만 정확히 맞추면 디자인은 자동으로 입혀진다. 모든 슬라이드는 이미 `padding:54px 64px`가 적용된 1280x720 캔버스이므로, 그 안에서 `flex-direction:column`으로 쌓인다고 생각하면 된다.

## 슬라이드 골격 (공통)

```html
<section class="slide">
  <div class="head-row">
    <div><div data-r style="--d:0" class="eyebrow"><span class="tag">섹션 라벨</span></div>
    <h2 data-r style="--d:1" class="s-title">슬라이드 제목</h2></div>
  </div>
  <!-- 여기에 본문 컴포넌트 -->
  <div class="foot">@handle</div><div class="pageno">05</div>
</section>
```
- `.eyebrow`+`.tag`는 위쪽 작은 라벨(무슨 파트/섹션인지). `.tag.cy`로 시안색 태그도 가능.
- `.s-title` 대신 큰 타이틀이 필요없는 슬라이드(카드만 있는 등)는 생략 가능.
- `.foot`은 우하단 발표자 핸들, `.pageno`는 좌하단 장식 페이지번호 — 관례상 매 슬라이드 끝에 붙이되 없어도 동작에는 지장 없다.

## 표지(타이틀) 슬라이드

```html
<section class="slide" data-bg style="background:radial-gradient(120% 90% at 78% 18%, #1a2c3f 0%, #0F1923 55%);">
  <div style="position:absolute;top:-120px;right:-120px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(255,61,0,.22),transparent 65%);filter:blur(8px)"></div>
  <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
    <div data-r style="--d:0" class="eyebrow"><span class="tag">행사/맥락 태그</span></div>
    <h1 data-r style="--d:1;font-size:62px;font-weight:900;color:var(--ink);line-height:1.12;letter-spacing:-.02em">
      제목 첫 줄<br><span class="accent">강조되는 둘째 줄</span></h1>
    <p data-r style="--d:2;font-size:22px;color:var(--body);margin-top:26px;font-weight:600">발표자 &nbsp;|&nbsp; <span class="amb">@handle</span></p>
    <div data-r style="--d:3;display:flex;gap:10px;margin-top:34px;flex-wrap:wrap">
      <span class="chip">키워드1</span><span class="chip">키워드2</span><span class="chip">키워드3</span>
    </div>
  </div>
</section>
```

## 파트 구분(섹션 표지) 슬라이드

여러 파트로 나뉜 발표에서 각 파트 시작마다 넣는다. 큰 숫자+타이틀만 있는 정적인 슬라이드.

```html
<section class="slide part-hero" style="background:radial-gradient(120% 100% at 20% 50%, #1a2c3f 0%, #0F1923 60%)">
  <div data-r style="--d:0" class="part-no">PART 02</div>
  <div data-r style="--d:1" class="part-big">파트 제목 첫 줄<br><span style="margin-left:1.2em" class="accent">강조 부분</span></div>
</section>
```
색을 바꾸고 싶으면 `part-no`에 `style="color:var(--cyan)"`처럼 인라인으로 오버라이드하고, `.accent`도 `.cy`/`.amb`/`.gr`로 바꿀 수 있다.

## 카드 그리드 (아이콘+제목+설명) — 아이콘은 위, 글은 아래 (v2)

`.grid`에 `.g2`/`.g3`/`.g4`. 카드는 남은 높이를 채우고, `.split-v`가 아이콘을 위·글을 아래로 나눠 **가운데에 글이 작게 떠 있는 빈 카드**가 되지 않게 한다. 아이콘은 이모지 말고 선 아이콘(SVG)을 쓴다.

```html
<div class="grid g4">
  <div class="card split-v" data-r style="--d:2">
    <div class="ic big-ic"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FF3D00" stroke-width="2"><path d="M3 17l5-5 4 4 8-8"/><path d="M15 8h5v5"/></svg></div>
    <div class="c-foot"><div class="c-h">카드 제목</div><div class="c-d sm">설명은 두세 줄(40~60자). 한 줄이면 카드가 비어 보인다.</div></div>
  </div>
  <!-- 카드 반복, --d 값 하나씩 증가 -->
</div>
```
아이콘 색: `.ic`(orange) / `.ic.cy` / `.ic.gr` / `.ic.am` — SVG `stroke`도 같은 색(#FF3D00·#00E5FF·#00C853·#FF9100). 큰 숫자를 보여 줄 카드는 아이콘 대신 `<div class="stat"><span data-count="95">95</span><small>%</small></div>`.

## 목차(INDEX) 번호 카드 — 큰 번호 위, 제목 아래 (v2)

```html
<div class="grid g4">
  <div class="card split-v" data-r style="--d:2">
    <div class="num">01</div>
    <div class="c-foot"><div class="c-h">파트 제목</div><div class="c-d sm" style="color:var(--muted)">한 줄 설명</div></div>
  </div>
  <!-- 파트 개수만큼 반복. 3개면 g3, 5개면 style="grid-template-columns:repeat(5,1fr)" -->
</div>
```

## 상/중/하 (또는 단계·등급) 가로 카드 — 성취기준·체크리스트류

강조하고 싶은 등급(보통 최상위)에 색 배경(`rgba(255,145,0,.06)`)과 테두리를 주면 시선이 먼저 간다.

```html
<div data-r style="--d:0;display:flex;gap:22px;align-items:center;background:rgba(255,145,0,.08);border:1px solid rgba(255,145,0,.42);border-radius:16px;padding:20px 26px;margin-bottom:16px">
  <div style="flex-shrink:0;font-size:14px;font-weight:800;letter-spacing:.14em;color:var(--amber)">핵심 기준</div>
  <div style="font-size:20px;line-height:1.6;color:var(--body)">전체를 관통하는 핵심 문장을 여기에.</div>
</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px">
  <div class="card" data-r style="--d:1;flex:1;flex-direction:row;align-items:center;gap:22px;padding:14px 24px;border-color:rgba(255,145,0,.45);background:rgba(255,145,0,.06)">
    <div style="flex-shrink:0;width:52px;text-align:center;font-size:32px;font-weight:900;color:var(--amber)">상</div>
    <div><div class="c-h" style="font-size:21px">최상위 등급 제목</div><div style="font-size:17px;color:var(--muted);line-height:1.45;margin-top:3px">설명</div></div>
  </div>
  <!-- 중(cyan)/하(muted) 카드도 같은 구조로, 배경색만 뺀다 -->
</div>
```

## 추천 배지 비교 카드 (선택지 비교) — 카드 수만큼 칸 나누기 (v2)

"어떤 걸 쓸까" 류. **`.grid.gauto`** 는 카드 수만큼 폭을 나눈다(2장이면 반반, 3장이면 3등분) — `.g4`에 카드 2장을 넣어 오른쪽 절반이 비는 일이 없게. 맨 아래 줄은 `.push`로 카드 바닥에 붙인다.

```html
<div class="grid gauto">
  <div class="card" data-r style="--d:3;border-color:rgba(255,61,0,.45)"><span class="badge">추천 ★</span>
    <div class="c-h" style="font-size:30px;color:var(--orange);margin-top:6px">옵션명</div>
    <div style="font-size:17px;color:var(--muted);margin:6px 0 18px">한줄 태그</div>
    <ul class="li"><li>장점1</li><li>장점2</li><li>장점3</li></ul>
    <div class="dep push">언제 쓰면 좋은지</div>
  </div>
  <div class="card" data-r style="--d:4"><span class="badge soft">보통</span>
    <div class="c-h" style="font-size:30px;margin-top:6px">다른 옵션</div>
    <div style="font-size:17px;color:var(--muted);margin:6px 0 18px">한줄 태그</div>
    <ul class="li"><li>특징1</li><li>특징2</li><li>특징3</li></ul>
    <div class="dep push">언제 쓰면 좋은지</div>
  </div>
</div>
```
비활성/중단된 옵션을 표시할 땐 카드에 `opacity:.5;border-style:dashed`를 주고 이름에 `text-decoration:line-through`를 건다. 다시 활성화할 땐 이 스타일을 전부 제거하고 형제 카드와 같은 실선/불투명 스타일로 되돌린다.

## 비교표

```html
<div class="ctable">
  <div class="ct-h"><div>항목</div><div class="cyan-h">A안</div><div class="orange-h">B안</div></div>
  <div class="ct-r"><div class="ct-k">속도</div><div>보통</div><div>빠름</div></div>
  <div class="ct-r"><div class="ct-k">비용</div><div>무료</div><div class="dim">유료</div></div>
</div>
```

## 흐름도 (프로세스 화살표)

```html
<div class="flow">
  <div class="fnode"><b>1단계</b><span>짧은 설명</span></div>
  <div class="farrow">→</div>
  <div class="fnode"><b>2단계</b><span>짧은 설명</span></div>
  <div class="farrow">→</div>
  <div class="fnode"><b>3단계</b><span>짧은 설명</span></div>
</div>
```

## 팁/경고 콜아웃

```html
<div class="tip">💡 핵심 조언이나 요약 한 줄.</div>
<div class="warn">⚠️ 주의할 점.</div>
```
`.tip`은 시안색(강조 팁), `.warn`은 주황(주의). 슬라이드 하단에 하나만 두는 게 보통이다.

## 용어사전 (2단 정의 목록) — 엔딩 전 정리용 (v2)

줄이 남은 높이에 **고르게 펼쳐진다**(`grid-auto-rows:1fr`). 6~8개가 알맞다. 2~4개뿐이면 줄이 너무 성기니 카드 그리드로 바꾼다. 10개 넘으면 2/2로 나눈다.

```html
<div data-r style="--d:0" class="eyebrow"><span class="tag">용어 정리</span></div>
<h2 data-r style="--d:1" class="s-title">오늘 나온 말</h2>
<div class="gloss">
  <div class="gi" data-r style="--d:2"><b>용어</b><span>쉬운 설명.</span></div>
  <div class="gi" data-r style="--d:2"><b>용어2 <i>English Term</i></b><span>쉬운 설명.</span></div>
</div>
```

## 사진 반쪽 (.split) — 사진 장의 기본 (v2)

사진이 한쪽 절반(46%)을 꽉 채우고 글 쪽으로 어두워진다. 사진 위에 글을 얹지 않으니 어떤 사진이든 글이 읽힌다. 오른쪽에 두려면 `class="slide split right"`.

```html
<section class="slide split">
  <div class="sp-media"><img class="kb" src="img/photo.jpg" alt="무슨 사진인지"></div>   <!-- .kb: 천천히 줌아웃(선택) -->
  <div class="sp-txt">
    <div data-r style="--d:0" class="eyebrow"><span class="tag">라벨</span></div>
    <h2 data-r style="--d:1" class="s-title">제목 두 줄까지</h2>
    <ul class="li" data-r style="--d:2;margin-top:28px"><li>요점1</li><li>요점2</li><li>요점3</li></ul>
  </div>
  <div class="foot">@handle</div>
</section>
```
영상이면 `<img>` 자리에 `<video src="img/clip.mp4" poster="img/clip-poster.jpg" muted loop playsinline></video>` — 장에 들어올 때 처음부터 재생되고 다른 장에서는 멈춘다(템플릿이 처리). `autoplay`는 넣지 않는다.

## 배경 사진·영상 + 어둡게 덮기

```html
<section class="slide">
  <img class="intro-img kb" src="img/bg.jpg" alt="">        <!-- 또는 <video class="intro-img" src="img/bg.mp4" muted loop playsinline> -->
  <div class="shade"></div>                                  <!-- 왼쪽이 진하고 오른쪽이 옅음. 전체를 고르게 덮으려면 .shade.full -->
  <div data-r style="--d:0" class="eyebrow"><span class="tag">라벨</span></div>
  <h2 data-r style="--d:1" class="s-title">제목</h2>
  …
</section>
```
복잡한 배경(화면 캡처·글자 많은 사진)은 `class="intro-img soft"`로 흐리게. 배경 위에 카드를 올리면 카드 배경을 `rgba(30,45,61,.95)`로 진하게 한다(사진이 비쳐 글이 지저분해진다). 사진만 꽉 채우는 장(강사 소개 등)은 `style="padding:0;background:#000"` + `.intro-img`만.

## 숫자 올라가기 · 자라는 막대 · 선 그리기

```html
<div class="stat"><span data-count="1250">1250</span><small>명</small></div>       <!-- 글자는 최종값을 적어 둔다(목차 보기·인쇄용). 장에 들어올 때 0→1,250. 소수는 data-count="3.5", 단위는 data-suffix="%" -->

<div class="bars">                                                               <!-- 값만큼 자라는 가로 막대 -->
  <div class="bar" style="--d:2;--v:82"><span>항목</span><i></i><b><span data-count="82" data-suffix="%">82%</span></b></div>
  <div class="bar cy" style="--d:3;--v:64"><span>항목</span><i></i><b>64%</b></div>   <!-- .cy .gr .mu 색 -->
</div>

<svg viewBox="0 0 1152 470" style="flex:1;width:100%;min-height:0">
  <path class="draw" pathLength="1" d="M…" fill="none" stroke="#2A3F55" stroke-width="6"/>   <!-- 장에 들어올 때 그려짐 -->
  <path class="flowline" d="M…" fill="none" stroke="#FF9100" stroke-width="4"/>               <!-- 점선이 계속 흐름 -->
</svg>
```
- 실제 수치만 쓴다. 보여 주기용 가상 수치면 장 안에 «가상 데이터»라고 적는다(`.caption`).

## 사진·영상 준비 (생성·압축)

- 있는 사진(사용자 제공·직접 찍은 것) 먼저. 학생 얼굴이 나오는 사진은 쓰지 않는다.
- 새로 만들어야 하면 **장면 표(장·구도·영상 여부)를 먼저 보이고 승인받은 뒤** `image-prompt` → `codex-imagegen`으로 생성. 영상(Kling)은 유료라 편수·크레딧도 승인받는다. 자세한 절차는 lecture-slide-html 스킬의 `references/media.md`와 같다.
- 넣기 전에 줄인다: `python scripts/media.py img 원본.png --out img/` (1920px·600KB 아래), `python scripts/media.py vid 원본.mp4 --out img/clip.mp4` (무음·1280px·4MB 아래 + 포스터). 사진은 base64로 박지 말고 `img/` 폴더 파일로.

## 자주 하는 실수

- 카드/리스트를 나열하면서 `data-r`의 `--d` 값을 안 늘림 → 전부 동시에 등장해 stagger 효과가 안 보임.
- 슬라이드 하나에 카드를 너무 많이/길게 넣어 720px를 넘김 → 실제 렌더 없이는 안 보이는 버그, 반드시 "검증 방법"대로 확인.
- `{{자리표시자}}`를 안 지움 → 화면에 `{{ }}` 그대로 노출.
- **빈 곳**: 카드에 글이 한 줄뿐이거나, `.g4`에 카드 2장, 용어 2~4개만 넣으면 화면이 휑하다 → `.split-v`·`.gauto`·글 늘리기·사진 반쪽(`.split`). `check.cjs`가 «빈 곳»으로 알려 준다.
- 카드 글이 너무 작음 → 제목 26px·설명 19~21px 아래로 내리지 않는다(뒷자리에서 읽혀야 한다).
- 강조색을 남발 → orange/amber/cyan/green을 슬라이드 하나에 다 쓰면 산만하다. 슬라이드당 주 강조색 1~2개로 제한.
- 목차 파트 표지(`.part-hero`)를 안 만들고 본문 슬라이드로만 쭉 이어붙임 → 긴 발표에서 리듬이 없어 지루해진다.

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

## 카드 그리드 (아이콘+제목+설명)

`.grid`에 `.g2`(2열)/`.g3`(3열)/`.g4`(4열)를 붙인다. 5열 이상 필요하면 `style="grid-template-columns:repeat(5,1fr)"`로 인라인 오버라이드.

```html
<div class="grid g4">
  <div class="card" data-r style="--d:2;align-items:center;text-align:center;justify-content:center">
    <div class="ic" style="margin-bottom:14px">📊</div>
    <div class="c-h" style="font-size:21px">카드 제목</div>
    <div class="c-d sm">짧은 설명</div>
  </div>
  <!-- 카드 반복, --d 값 하나씩 증가 -->
</div>
```
아이콘 배경색: `.ic`(orange, 기본) / `.ic.cy`(cyan) / `.ic.gr`(green) / `.ic.am`(amber).

## 목차(INDEX) 번호 카드

```html
<div class="grid g4">
  <div class="card" data-r style="--d:2">
    <div class="num">01</div>
    <div class="c-h" style="margin-top:16px">파트 제목</div>
    <div class="c-d sm" style="margin-top:10px;color:var(--muted)">한 줄 설명</div>
  </div>
  <!-- 파트 개수만큼 반복 -->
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

## 추천 배지 비교 카드 (선택지 비교)

"어떤 걸 쓸까" 류. 추천 옵션에만 `.badge`(주황 리본)를 단다.

```html
<div class="grid g4">
  <div class="card" data-r style="--d:0;border-color:rgba(255,61,0,.45)">
    <span class="badge">추천 ★</span>
    <div class="c-h" style="font-size:25px;color:var(--orange);margin-top:6px">옵션명</div>
    <div style="font-size:14px;color:var(--muted);margin:6px 0 12px">한줄 태그</div>
    <ul class="li"><li>장점1</li><li>장점2</li><li>장점3</li></ul>
    <div class="dep">👍 언제 쓰면 좋은지</div>
  </div>
  <div class="card" data-r style="--d:1"><span class="badge soft">보통</span>
    <div class="c-h" style="font-size:24px">다른 옵션</div>
    <ul class="li" style="margin-top:10px"><li>특징1</li><li>특징2</li></ul>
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

## 용어사전 (2단 정의 목록) — 엔딩 전 정리용

```html
<div class="gloss" style="margin-top:8px">
  <div class="gi" data-r style="--d:0"><b>용어</b><span>쉬운 설명.</span></div>
  <div class="gi" data-r style="--d:0"><b>용어2 <i>English Term</i></b><span>쉬운 설명.</span></div>
  <!-- 8~10개 정도가 한 슬라이드에 적당, 넘으면 2/2로 슬라이드를 나눈다 -->
</div>
```

## 원본 이미지를 슬라이드 배경으로 (강사 소개 등)

```html
<section class="slide" style="padding:0;background:#000">
  <img class="intro-img" src="data:image/jpeg;base64,..." alt="">
</section>
```
`.intro-img`가 `object-fit:cover`로 꽉 채운다. 이미지를 base64로 인라인하면 파일이 커지니 `references/deploy.md`와 SKILL.md의 "큰 파일을 다룰 때" 절을 참고.

## 자주 하는 실수

- 카드/리스트를 나열하면서 `data-r`의 `--d` 값을 안 늘림 → 전부 동시에 등장해 stagger 효과가 안 보임.
- 슬라이드 하나에 카드를 너무 많이/길게 넣어 720px를 넘김 → 실제 렌더 없이는 안 보이는 버그, 반드시 "검증 방법"대로 확인.
- `{{자리표시자}}`를 안 지움 → 화면에 `{{ }}` 그대로 노출.
- 강조색을 남발 → orange/amber/cyan/green을 슬라이드 하나에 다 쓰면 산만하다. 슬라이드당 주 강조색 1~2개로 제한.
- 목차 파트 표지(`.part-hero`)를 안 만들고 본문 슬라이드로만 쭉 이어붙임 → 긴 발표에서 리듬이 없어 지루해진다.

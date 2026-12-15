# 나를 소개하는 웹페이지
 
> 순수 HTML / CSS / JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
> GitHub API를 연동해 저장소 목록을 동적으로 렌더링합니다.
 
**🔗 배포 URL:** https://a94496230-pixel.github.io/mission1-1
 
---
 
## 목차
 
1. [스크린샷](#스크린샷)
2. [사용 기술](#사용-기술)
3. [주요 기능](#주요-기능)
4. [폴더 구조](#폴더-구조)
5. [페이지 구조](#페이지-구조-시맨틱-마크업)
6. [기술 선택 근거](#기술-선택-근거)
7. [보너스 미션: 타이핑 효과](#보너스-미션-타이핑-효과)
8. [트러블슈팅](#트러블슈팅-타이핑-효과와-span-색상-유지)
 
---
 
## 스크린샷
 
| 데스크톱 (라이트) | 데스크톱 (다크) | 모바일 |
| :---: | :---: | :---: |
| ![데스크톱](images/desktop_light.png) | ![다크 모드](images/desktop_dark.png) | ![모바일](images/mobile.png) |
 
---
 
## 사용 기술
 
| 분류 | 기술 |
| --- | --- |
| **HTML5** | 시맨틱 마크업 |
| **CSS3** | Flexbox, Grid, CSS 변수, 미디어 쿼리 |
| **JavaScript (ES6+)** | fetch, async/await, Intersection Observer, localStorage |
 
---
 
## 주요 기능
 
| 기능 | 설명 | 기준값 |
| --- | --- | --- |
| 반응형 레이아웃 | 모바일 / 태블릿 / 데스크톱 대응 | 768px, 1024px |
| 다크 모드 토글 | localStorage에 저장, 새로고침 후에도 유지 | - |
| 햄버거 메뉴 | 모바일 화면 전용 | 768px 미만 |
| 네비게이션 스타일 변경 | 스크롤 시 헤더 스타일 변경 | 60px |
| 스크롤 탑 버튼 | 일정 이상 스크롤 시 표시 | 300px |
| 스크롤 애니메이션 | Intersection Observer로 섹션 등장 효과 | threshold 0.2 |
| GitHub API 연동 | 로딩 / 성공 / 에러 / 빈 상태 UI 분리 | - |
| 폼 유효성 검사 | 필수값 확인, 이메일 형식 검사 | - |
| 타이핑 효과 (보너스) | Hero 제목·부제목 한 글자씩 출력 | 80ms / 글자 |
 
---
 
## 폴더 구조
 
```text
1-1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── desktop_dark.png
│   ├── desktop_light.png
│   ├── mobile.png
│   └── mypic.jpg
└── README.md
```
 
---
 
## 페이지 구조 (시맨틱 마크업)
 
```text
<header>
  <nav>  메뉴 (About, Skills, Projects, Contact)
  다크 모드 토글, 햄버거 메뉴
 
<main>
  <section id="hero">      제목, 한 줄 소개, CTA 버튼
  <section id="about">     프로필 사진, 자기소개
  <section id="skills">    기술 스택 태그
  <section id="projects">  <article class="project-card"> × N
  <section id="contact">   폼 (이름, 이메일, 메시지)
 
<footer>
  저작권 정보, GitHub 링크
```
 
---
 
## 기술 선택 근거
 
### 한눈에 보기
 
| # | 선택 | 한 줄 이유 |
| :---: | --- | --- |
| 1 | 모바일 퍼스트 | 작은 화면을 기본으로 두고 큰 화면에서만 덧붙이는 편이 효율적 |
| 2 | 상태 객체 미사용 | 요구사항이 단순해 함수 매개변수로 충분 |
| 3 | Flexbox + Grid 병행 | 1차원 배치는 Flexbox, 2차원 카드 목록은 Grid |
| 4 | `<html data-theme>` | 최상위에 두면 CSS 변수가 페이지 전체에 전파 |
| 5 | `addEventListener` | HTML과 JS 분리, 여러 이벤트 등록·제거 가능 |
 
---
 
### 1. 모바일 퍼스트 반응형 디자인
 
**왜?**
- 웹 접속의 절반 이상이 모바일에서 발생
- 작은 화면 → 큰 화면으로 확장하는 방식이 코드가 덜 꼬임
- 모바일 CSS를 기본값으로 두고, 큰 화면에서 필요한 것만 `@media`로 추가
 
**어떻게?**
 
```css
/* 모바일 기본값: 세로 배치 */
.about__content {
  flex-direction: column;
}
 
/* 768px 이상에서만 가로 배치로 변경 */
@media (min-width: 768px) {
  .about__content {
    flex-direction: row;
  }
}
```
 
---
 
### 2. 상태 관리: 변수 vs 상태 객체
 
상태 객체의 장점은 알고 있었지만, 이번 미션에서는 **사용하지 않았습니다.**
 
| 구분 | 상태 객체 사용 시 | 이번 프로젝트 판단 |
| --- | --- | --- |
| 추적성 | 모든 상태가 한곳에 모여 추적이 쉬움 | 상태가 3개 정도라 흩어져도 추적 가능 |
| 확장성 | 새 상태 추가가 간단 | 추가 확장 계획 없음 |
| 디버깅 | 객체 하나만 보면 됨 | 함수 매개변수로 흐름이 충분히 보임 |
| 코드 양 | 구조를 잡는 코드가 추가로 필요 | **오히려 길고 복잡해짐** |
 
> **결론:** 미션 요구사항은 "상태 → 렌더링" 흐름 3가지 이상이면 충분했기 때문에,
> 불필요한 복잡성을 줄이는 쪽을 택했습니다. 상태가 늘어나면 상태 객체로 전환할 계획입니다.
 
---
 
### 3. Flexbox vs Grid
 
| 구분 | Flexbox | Grid |
| --- | --- | --- |
| **배치 방향** | 1차원 (한 줄 또는 한 열) | 2차원 (행 + 열) |
| **사용한 곳** | Header, Hero, About, Skills, Contact, Footer | Projects 카드 목록 |
| **예시** | 메뉴는 가로, 폼 필드는 세로 정렬 | 같은 행의 카드 높이 자동 정렬 |
 
Projects 카드는 아래 한 줄로 화면 너비에 맞춰 열 개수가 자동 조정됩니다.
 
```css
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
```
 
---
 
### 4. 다크 모드: 상태를 어디에 저장할까?
 
**저장 위치 → `<html>` 태그의 `data-theme` 속성**
 
```html
<html lang="ko" data-theme="light">  <!-- 기본값 -->
<html lang="ko" data-theme="dark">   <!-- 다크 모드 -->
```
 
**전환 흐름**
 
```text
🌙 버튼 클릭
  → html.setAttribute('data-theme', 'dark')
  → CSS [data-theme="dark"] 선택자 활성화
  → 색상 변수(--color-bg, --color-text 등) 교체
  → 화면 전체 색상 즉시 변경
  → localStorage에 저장 (새로고침 후에도 유지)
```
 
**왜 최상위 `<html>`인가?**
- 페이지 전체에 적용하려면 가장 위에서 시작해야 함
- CSS 변수는 상속되므로 하위 모든 요소에 자동 전파
 
```css
:root {
  --color-bg: #ffffff;   /* 라이트 모드 */
}
 
[data-theme="dark"] {
  --color-bg: #0f172a;   /* 다크 모드 */
}
```
 
---
 
### 5. `onclick` 대신 `addEventListener`
 
| 비교 항목 | HTML `onclick` 속성 | `addEventListener` |
| --- | --- | --- |
| 코드 분리 | ❌ HTML과 JS가 섞임 | ✅ HTML / JS 분리 |
| 여러 이벤트 등록 | ❌ 하나만 가능 | ✅ 같은 요소에 여러 개 가능 |
| 이벤트 제거 | ❌ 어려움 | ✅ `removeEventListener` |
| 재사용성 | ❌ 낮음 | ✅ 같은 함수를 여러 요소에 연결 |
| 고급 기능 | ❌ | ✅ 이벤트 위임 등 |
 
> **결론:** 구조가 명확하고 확장하기 쉬운 `addEventListener`를 사용했습니다.
 
---
 
## 보너스 미션: 타이핑 효과
 
Hero 섹션의 제목과 부제목이 한 글자씩 나타나는 타자기 효과를 구현했습니다.
 
- 제목 타이핑 완료 → **0.3초 후** 부제목 타이핑 시작
- 글자 간격: **80ms**
 
**구현 방식**
브라우저에는 타이핑 효과 기능이 따로 없습니다.
`type` 함수가 글자 하나를 추가한 뒤 80ms 후 자기 자신을 다시 호출하는 과정을 반복해 타이핑처럼 보이게 했습니다.
 
---
 
## 트러블슈팅: 타이핑 효과와 span 색상 유지
 
| 단계 | 내용 |
| --- | --- |
| **문제** | 타이핑 효과 적용 후 Hero 제목의 이름 부분 파란색이 사라짐 |
| **원인** | `textContent`로 텍스트를 가져오면 HTML 태그가 제거됨 → `<span class="hero__name">김경민</span>`의 `span`이 사라지며 색상도 함께 사라짐 |
| **1차 시도** | `innerHTML`로 `<span>`을 파싱해 조각낸 뒤 다시 조립 → 코드가 불필요하게 복잡해짐 |
| **최종 해결** | HTML에서 제목을 **세 덩어리로 미리 나눠둠**. 비어 있는 `<span class="hero__name">`에 JS가 텍스트만 채우므로 클래스와 색상이 그대로 유지됨 |
 
**배운 점**
JS가 `<span>`을 언제 열고 닫을지 추적하게 만들면 코드가 길어진다.
**HTML 구조를 처음부터 잘 나눠두면 JS 로직이 단순해진다.**
 
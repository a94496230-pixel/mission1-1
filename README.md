# 나를 소개하는 웹페이지

## 프로젝트 설명
순수 HTML/CSS/JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API를 연동하여 저장소 목록을 동적으로 렌더링합니다.

## 수행 폴더 구조
```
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

## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (Flexbox, Grid, CSS 변수, 미디어 쿼리)
- JavaScript ES6+ (fetch, async/await, Intersection Observer, localStorage)

## 배포 URL
https://a94496230-pixel.github.io/mission1-1

## 주요 기능
- 반응형 레이아웃 (모바일 768px / 태블릿 1024px / 데스크톱)
- 다크 모드 토글 (localStorage 저장, 새로고침 후 유지)
- 햄버거 메뉴 (모바일 전용)
- 네비게이션 스크롤 스타일 변경 (기준값: 60px)
- 스크롤 탑 버튼 (기준값: 300px)
- 스크롤 애니메이션 (Intersection Observer, threshold: 0.2)
- GitHub API 연동 (로딩/성공/에러/빈 상태 UI)
- 폼 유효성 검사 (필수값, 이메일 형식)

## 페이지 구조 (시맨틱 마크업)

## 페이지 구조 (시맨틱 마크업)

```text
<header>
  <nav>메뉴 (About, Skills, Projects, Contact)</nav>
  다크 모드 토글, 햄버거 메뉴
</header>

<main>
  <section id="hero">
    제목, 한 줄 소개, CTA 버튼
  </section>
  
  <section id="about">
    프로필 사진, 자기소개 텍스트
  </section>
  
  <section id="skills">
    기술 스택 태그 (HTML, CSS, JavaScript 등)
  </section>
  
  <section id="projects">
    <article class="project-card">카드 1</article>
    <article class="project-card">카드 2</article>
  </section>
  
  <section id="contact">
    폼 (이름, 이메일, 메시지)
  </section>
</main>

<footer>
  저작권 정보, GitHub 링크
</footer>
```


## 보너스 미션: 타이핑 효과 

Hero 섹션의 제목과 부제목이 한 글자씩 순서대로 나타나는 타자기 효과를 구현했다.
제목 타이핑 완료 후 0.3초 뒤 부제목이 타이핑된다.

### 구현 방식
브라우저에 타이핑 효과를 직접 만들어주는 기능은 없다. `type` 함수가 글자 하나를 추가한 뒤 80ms 뒤에 자기 자신을 다시 호출하는 것을 반복하면서 타이핑처럼 보이게 구현했다.

---

### 트러블슈팅: 타이핑 효과와 span 색상 유지

**문제 발견**
보너스 미션으로 타이핑 효과를 구현하니 Hero 섹션 제목의 이름 부분 폰트 색상이 사라짐.

**원인**
`textContent`로 제목 텍스트를 가져오면 HTML 태그가 제거되고 순수 텍스트만 남는다.
기존 HTML의 `<span class="hero__name">김경민</span>`이 사라지면서 파란색 색상도 함께 사라진 것.

**해결 과정**
처음에는 JS 코드에서 `innerHTML`로 `<span>`을 파싱하고 조각내어 다시 조립하는 방식을 시도했으나
코드가 불필요하게 복잡해졌다.

최종적으로는 HTML 구조 자체를 수정하여 제목을 세 덩어리로 미리 나눠두는 방식으로 해결했다.
`<span>`이 처음부터 비어 있으니 JS가 태그를 건드릴 필요 없이 텍스트만 채우면 되고,
`hero__name` 클래스도 처음부터 붙어 있어 색상이 유지된다.

**배운 점**
텍스트를 한 글자씩 추가하면서 <span>을 언제 열고 닫을지 JS가 추적하는 방식은 코드가 불필요하게 길어진다. HTML 구조를 처음부터 잘 나눠두면 JS 로직이 단순해진다는 것을 배웠다.



## 스크린샷

### 데스크톱
![데스크톱](images/desktop_light.png)
### 다크 모드
![다크 모드](images/desktop_dark.png)
### 모바일
![모바일](images/mobile.png)


## 기술 선택 근거

### 1. 모바일 퍼스트 반응형 디자인

**선택 이유**
- 전 세계 웹 사용의 60% 이상이 모바일
- 작은 화면부터 큰 화면으로 확장하는 것이 개발 효율이 더 높음
- 모바일 CSS를 기본값으로 두고 필요할 때만 추가 (데스크톱 @media)

**구현 방식**
```
```css
/* 모바일 기본값 */
.about__content {
  flex-direction: column;
}

/* 데스크톱에서 추가 (768px 이상) */
@media (min-width: 768px) {
  .about__content {
    flex-direction: row;
  }
}
```

### 상태 관리: 변수 vs 상태 객체

**상태객체 사용 이유**
- 모든 상태가 한 객체에 모여있어 추적이 쉬움
- 새로운 상태 추가가 간단
- 버그 발생 시 상태 객체만 확인하면 됨

**그럼에도 사용하지 않은 이유**
- 미션 요구사항이 단순: 요구사항: 3가지 이상의 "상태 → 렌더링" 흐름만 필요(복잡한 상태관리 불필요)
- 함수 매개변수로 충분
- 불필요한 복잡성 제거(상태객체를 만드는 것이 코드가 더 길고 복잡해짐)

### Flexbox vs Grid 선택 근거

**Flexbox 사용처**
- Header, Hero, About, Skills, Contact, Footer
- 이유: 1차원 배치 (한 줄 또는 한 열)
- 메뉴는 가로 배치, 폼 필드는 세로 배치

**Grid 사용처**
- Projects 카드 목록
- 이유: 2차원 배치 (행과 열) 필요
- 같은 행의 모든 카드 높이를 자동 정렬 (반응형 필수)
- `repeat(auto-fit, minmax(280px, 1fr))` → 화면에 맞춰 열 개수 자동 조정

### 다크 모드 테마 전환 시 상태 적용 대상

**상태 저장 위치: html 태그의 data-theme 속성**
```
<!-- 라이트 모드 (기본값) -->
<html lang="ko" data-theme="light">

<!-- 다크 모드로 전환됨 -->
<html lang="ko" data-theme="dark">
```

**상태 전환 흐름**
1. 사용자가 🌙 버튼 클릭
2. html.setAttribute('data-theme', 'dark') 실행
3. CSS의 [data-theme="dark"] 선택자 활성화
4. 모든 색상 변수(--color-bg, --color-text 등) 자동 교체
5. 화면 전체 색상 즉시 변경

**왜 최상위 html태그인가?**
- 페이지 전체에 영향을 주려면 최상위부터 적용
- CSS 계단식(Cascade)으로 모든 하위 요소에 전파
```
:root {
  --color-bg: #ffffff;      /* 라이트 모드 */
}

[data-theme="dark"] {
  --color-bg: #0f172a;      /* 다크 모드 */
}
```

### addEventListener 사용 이유

**HTML onclick 속성을 사용하지 않는 이유**
- HTML과 JavaScript가 섞여있음 (코드 구조 불명확)
- 같은 요소에 여러 이벤트 추가 불가
- 나중에 이벤트를 제거하기 어려움
- 코드 재사용성 낮음

**addEventListener의 장점**
- HTML과 JavaScript 분리 → 코드 구조 명확
- 같은 요소에 여러 이벤트 추가 가능 → 유연성
- 이벤트 제거 가능 (removeEventListener) → 메모리 관리
- 이벤트 위임 등 고급 기능 사용 가능 → 확장성
- 재사용성 → 같은 함수를 여러 요소에 연결 가능

**결론**
- addEventListener는 HTML과 JavaScript를 분리하고, 같은 함수를 여러 요소에 연결할 수 있으며, 나중에 이벤트를 제거하고 고급 기능을 사용할 수 있어 가장 유연하고 효율적인 방식입니다.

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


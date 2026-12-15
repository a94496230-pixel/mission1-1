// ===========================
// 다크 모드
// ===========================
const themeToggle = document.querySelector('#theme-toggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// ===========================
// 햄버거 메뉴
// ===========================
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('.nav__menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// ===========================
// 스크롤 이벤트
// ===========================
const header = document.querySelector('#header');
const scrollTopBtn = document.querySelector('#scroll-top');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // 네비게이션 배경 변경 (60px 기준)
  if (scrollY >= 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 스크롤 탑 버튼 표시 (300px 기준)
  if (scrollY >= 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===========================
// 스크롤 애니메이션 (Intersection Observer)
// ===========================
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: 0.2 });

fadeEls.forEach((el) => observer.observe(el));

// ===========================
// 폼 유효성 검사
// ===========================
const contactForm = document.querySelector('#contact-form');

const showError = (fieldId, message) => {
  document.querySelector(`#${fieldId}-error`).textContent = message;
};

const clearError = (fieldId) => {
  document.querySelector(`#${fieldId}-error`).textContent = '';
};

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const { value: name } = document.querySelector('#name');
  const { value: email } = document.querySelector('#email');
  const { value: message } = document.querySelector('#message');

  clearError('name');
  clearError('email');
  clearError('message');

  let isValid = true;

  if (!name.trim()) {
    showError('name', '이름을 입력해 주세요.');
    isValid = false;
  }

  if (!email.trim()) {
    showError('email', '이메일을 입력해 주세요.');
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError('email', '올바른 이메일 형식이 아닙니다.');
    isValid = false;
  }

  if (!message.trim()) {
    showError('message', '메시지를 입력해 주세요.');
    isValid = false;
  }

  if (isValid) {
    document.querySelector('#form-success').hidden = false;
    contactForm.reset();
  }
});


// ===========================
// GitHub API 연동
// ===========================
const projectsContainer = document.querySelector('#projects-container');

const renderProjects = (state, repos = []) => {
  if (state === 'loading') {
    projectsContainer.innerHTML = `
      <p class="state-message">로딩 중...</p>
    `;
  } else if (state === 'error') {
    projectsContainer.innerHTML = `
      <div class="state-message">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', fetchProjects);
  } else if (state === 'empty') {
    projectsContainer.innerHTML = `
      <p class="state-message">표시할 프로젝트가 없습니다.</p>
    `;
  } else if (state === 'success') {
    projectsContainer.innerHTML = repos.map(({ name, description, stargazers_count, language, html_url }) => `
      <article class="project-card">
        <h3 class="project-card__title">
          <a href="${html_url}" target="_blank" rel="noopener">${name}</a>
        </h3>
        <p class="project-card__desc">${description || '설명 없음'}</p>
        <div class="project-card__meta">
          <span>⭐ ${stargazers_count}</span>
          <span>${language || '-'}</span>
        </div>
      </article>
    `).join('');
  }
};

const fetchProjects = async () => {
  renderProjects('loading');
  try {
    const response = await fetch('https://api.github.com/users/a94496230-pixel/repos');
    if (!response.ok) throw new Error(response.status);
    const repos = await response.json();
    if (repos.length === 0) {
      renderProjects('empty');
    } else {
      renderProjects('success', repos);
    }
  } catch (error) {
    renderProjects('error');
  }
};

fetchProjects();

// ===========================
// 타이핑 효과
// ===========================
const typingSubtitle = document.querySelector('.hero__subtitle');
const subtitleText = typingSubtitle.textContent;
typingSubtitle.textContent = '';

const sequences = [
  { el: document.querySelector('#typing-before'), text: '안녕하세요, ' },
  { el: document.querySelector('#typing-name'), text: '김경민' },
  { el: document.querySelector('#typing-after'), text: '입니다.' },
  { el: typingSubtitle, text: subtitleText },
];

let si = 0;
let ci = 0;

const type = () => {
  if (si >= sequences.length) return;
  const { el, text } = sequences[si];
  if (ci < text.length) {
    el.textContent += text[ci++];
    setTimeout(type, 80);
  } else {
    si++;
    ci = 0;
    setTimeout(type, si === 3 ? 300 : 80);
  }
};

type();

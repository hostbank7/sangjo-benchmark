/* 온빛엔터테인먼트 (임시 이름) — 공통 스크립트 */
const SITE = {
  name: '온빛엔터테인먼트',
  en: 'ONBIT',
  ceo: '홍길동',
  address: '서울특별시 OO구 OO로 00, 0층',
  email: 'contact@example.com',
  phone: '010-0000-0000',
  biz: '000-00-00000',
};

const PAGES = [
  ['company', 'about.html'],
  ['gallery', 'gallery.html'],
  ['artist', 'artist.html'],
  ['news', 'news.html'],
  ['contact', 'contact.html'],
];

function renderHeader() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const el = document.getElementById('site-header');
  if (!el) return;
  el.className = 'site-header';
  el.innerHTML = `
    <div class="util"><span>WELCOME!</span><a href="#">로그인</a><a href="#">회원가입</a></div>
    <a class="logo" href="index.html" aria-label="${SITE.name} 홈">
      <b>${SITE.en}</b><small>ENTERTAINMENT</small>
    </a>
    <button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false"><span></span></button>
    <nav class="gnb">
      ${PAGES.map(([t, h]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
    </nav>`;
  const btn = el.querySelector('.menu-btn');
  const nav = el.querySelector('.gnb');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  });
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.className = 'site-footer';
  el.innerHTML = `
    <div class="wrap">
      <div class="f-logo">${SITE.en}</div>
      <ul class="f-menu">
        <li><a href="index.html">홈</a></li>
        <li><a href="about.html">회사소개</a></li>
        <li><a href="#">이용약관</a></li>
        <li><a href="#">개인정보처리방침</a></li>
      </ul>
      <div class="f-info">
        <span>회사명 : <b>${SITE.name}</b></span>
        <span>대표자 : <b>${SITE.ceo}</b></span>
        <span>주소 : <b>${SITE.address}</b></span>
        <span>이메일 : <b>${SITE.email}</b></span>
        <span>전화 : <b>${SITE.phone}</b></span>
        <span>사업자등록번호 : <b>${SITE.biz}</b></span>
      </div>
      <p class="f-copy">COPYRIGHT (c) ${SITE.name} ALL RIGHTS RESERVED.</p>
    </div>`;
  const top = document.createElement('button');
  top.className = 'to-top';
  top.textContent = 'TOP';
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(top);
  addEventListener('scroll', () => top.classList.toggle('on', scrollY > 500), { passive: true });
}

function initHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.slide')];
  const dots = hero.querySelector('.hero-dots');
  let i = 0, timer;
  slides.forEach((_, n) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `${n + 1}번 슬라이드`);
    b.addEventListener('click', () => go(n));
    dots.appendChild(b);
  });
  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 5000);
  }
  hero.querySelector('.prev').addEventListener('click', () => go(i - 1));
  hero.querySelector('.next').addEventListener('click', () => go(i + 1));
  go(0);
}

function initLightbox() {
  const figs = [...document.querySelectorAll('.masonry figure')];
  if (!figs.length) return;
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `<button class="lb-close" aria-label="닫기">×</button>
    <button class="lb-prev" aria-label="이전">‹</button><img alt=""><button class="lb-next" aria-label="다음">›</button><p></p>`;
  document.body.appendChild(lb);
  const img = lb.querySelector('img'), cap = lb.querySelector('p');
  let cur = 0;
  const show = n => {
    cur = (n + figs.length) % figs.length;
    const f = figs[cur].querySelector('img');
    img.src = f.src; img.alt = f.alt;
    cap.textContent = `${cur + 1} / ${figs.length}`;
    lb.classList.add('on');
  };
  figs.forEach((f, n) => f.addEventListener('click', () => show(n)));
  lb.querySelector('.lb-close').onclick = () => lb.classList.remove('on');
  lb.querySelector('.lb-prev').onclick = e => { e.stopPropagation(); show(cur - 1); };
  lb.querySelector('.lb-next').onclick = e => { e.stopPropagation(); show(cur + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('on'); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') lb.classList.remove('on');
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
}

function initForm() {
  const form = document.querySelector('.form');
  if (!form) return;
  const msg = form.querySelector('.form-msg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.name.value.trim()) { msg.style.color = '#f1504e'; msg.textContent = '이름을 입력해주세요.'; form.name.focus(); return; }
    if (!form.agree.checked) { msg.style.color = '#f1504e'; msg.textContent = '개인정보 수집 및 이용에 동의해주세요.'; return; }
    // 실제 메일 발송은 연결되어 있지 않습니다. 운영 시 FormSubmit 등 수신처를 연결하세요.
    msg.style.color = '#2e7d32';
    msg.textContent = '문의가 접수되었습니다. (데모: 실제로 전송되지는 않습니다)';
    form.reset();
  });
}

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  els.forEach(e => io.observe(e));
}

renderHeader();
renderFooter();
initHero();
initLightbox();
initForm();
initReveal();

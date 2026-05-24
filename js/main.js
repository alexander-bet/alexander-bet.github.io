// === DATA ===

const stack = [
  { name: 'PHP',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'Laravel',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
  { name: 'WordPress',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg' },
  { name: 'MySQL',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'Vue.js',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
  { name: 'Redis',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Docker',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'HTML5',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Git',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'Linux',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
];

const projects = [
  {
    img: 'websites/arabiclang.jpg',
    tag: 'Laravel', tagClass: 'tag--laravel',
    url: 'https://arabiclang.online',
    en: { title: 'ArabicLang.online', desc: 'Own EdTech platform — Arabic language courses with structured learning paths and user management.', link: 'Visit site' },
    ru: { title: 'ArabicLang.online', desc: 'Собственная EdTech-платформа с курсами арабского языка, структурированными треками и управлением пользователями.', link: 'Открыть сайт' },
    ar: { title: 'ArabicLang.online', desc: 'منصة EdTech الخاصة — دورات اللغة العربية مع مسارات تعلّم منظّمة وإدارة المستخدمين.', link: 'زيارة الموقع' },
  },
  {
    img: 'websites/services-page-with-hero-section-in-russian.jpg',
    tag: 'Laravel', tagClass: 'tag--laravel',
    url: 'https://github.com/alexander-bet/laravel-multilingual-portal-example',
    en: { title: 'Multilingual Portal', desc: 'Demo corporate portal on Laravel: multilingual architecture, REST API, role-based access, Docker setup.', link: 'View on GitHub' },
    ru: { title: 'Мультиязычный портал', desc: 'Демо корпоративного портала на Laravel: мультиязычная архитектура, REST API, ролевой доступ, Docker.', link: 'Смотреть на GitHub' },
    ar: { title: 'بوابة متعددة اللغات', desc: 'بوابة شركات تجريبية على Laravel: هندسة متعددة اللغات، REST API، نظام صلاحيات، وDocker.', link: 'عرض على GitHub' },
  },
  {
    img: 'websites/ozgurlaw-main.jpg',
    tag: 'WordPress', tagClass: 'tag--wordpress',
    url: 'https://ozgurlaw.com',
    en: { title: 'OzgurLaw.com', desc: 'Multilingual law firm website with custom WordPress theme and localization.', link: 'Visit site' },
    ru: { title: 'OzgurLaw.com', desc: 'Мультиязычный сайт юридической компании с кастомной темой WordPress.', link: 'Открыть сайт' },
    ar: { title: 'OzgurLaw.com', desc: 'موقع شركة قانونية متعدد اللغات بقالب WordPress مخصص.', link: 'زيارة الموقع' },
  },
  {
    img: 'websites/caud.jpg',
    tag: 'WordPress', tagClass: 'tag--wordpress',
    url: 'https://caudena.com',
    en: { title: 'Caudena.com', desc: 'Full-cycle development: custom WordPress theme, plugins, and production deployment.', link: 'Visit site' },
    ru: { title: 'Caudena.com', desc: 'Полный цикл разработки: кастомная тема WordPress, плагины, деплой в прод.', link: 'Открыть сайт' },
    ar: { title: 'Caudena.com', desc: 'تطوير متكامل: قالب WordPress مخصص، إضافات، ونشر على الإنتاج.', link: 'زيارة الموقع' },
  },
  {
    img: 'websites/apollon.jpg',
    tag: 'WordPress', tagClass: 'tag--wordpress',
    url: 'https://apollon74.ru',
    en: { title: 'Apollon74.ru', desc: 'Dental clinic website with services catalog and appointment functionality.', link: 'Visit site' },
    ru: { title: 'Apollon74.ru', desc: 'Сайт стоматологической клиники с каталогом услуг и записью на приём.', link: 'Открыть сайт' },
    ar: { title: 'Apollon74.ru', desc: 'موقع عيادة أسنان مع كتالوج خدمات وإمكانية حجز المواعيد.', link: 'زيارة الموقع' },
  },
  {
    img: 'websites/art-dental.jpg',
    tag: 'WordPress', tagClass: 'tag--wordpress',
    url: 'https://stom39.ru',
    en: { title: 'Stom39.ru', desc: 'Dental clinic website with custom WordPress theme and service pages.', link: 'Visit site' },
    ru: { title: 'Stom39.ru', desc: 'Сайт стоматологической клиники с кастомной темой WordPress и страницами услуг.', link: 'Открыть сайт' },
    ar: { title: 'Stom39.ru', desc: 'موقع عيادة أسنان بقالب WordPress مخصص وصفحات الخدمات.', link: 'زيارة الموقع' },
  },
];

const certs = [
  { img: 'certificates/PHP_certificate.jpg',          en: 'PHP Certificate',            ru: 'Сертификат PHP',              ar: 'شهادة PHP' },
  { img: 'certificates/Certif-PHP-EN.jpg',            en: 'PHP Certificate (EN)',        ru: 'Сертификат PHP (EN)',          ar: 'شهادة PHP (EN)' },
  { img: 'certificates/cert-php-dvijok.png',          en: 'PHP Certificate',            ru: 'Сертификат PHP',              ar: 'شهادة PHP' },
  { img: 'certificates/php-stage-2.jpg',              en: 'PHP Advanced',               ru: 'PHP Продвинутый уровень',     ar: 'PHP متقدم' },
  { img: 'certificates/PHP-MySQL.jpg',                en: 'PHP & MySQL',                ru: 'PHP и MySQL',                 ar: 'PHP و MySQL' },
  { img: 'certificates/JavaScript-20.jpg',            en: 'JavaScript',                 ru: 'JavaScript',                  ar: 'JavaScript' },
  { img: 'certificates/Certif-JS-jQuery-EN.jpg',      en: 'JavaScript & jQuery (EN)',   ru: 'JavaScript и jQuery (EN)',    ar: 'JavaScript و jQuery (EN)' },
  { img: 'certificates/WP-ENG.jpg',                   en: 'WordPress (EN)',             ru: 'WordPress (EN)',              ar: 'WordPress (EN)' },
  { img: 'certificates/1C-Bitrix-ContentManager.jpg', en: '1C-Bitrix Content Manager', ru: '1C-Битрикс Контент-менеджер', ar: '1C-Bitrix مدير المحتوى' },
  { img: 'certificates/ProjectManager.jpg',           en: 'Project Management',         ru: 'Управление проектами',        ar: 'إدارة المشاريع' },
];

// === STATE ===
let lang = 'en';
let lbIndex = 0;

// === RENDER ===

function renderStack() {
  document.getElementById('stackGrid').innerHTML = stack.map(({ name, icon }) => `
    <div class="stack-item">
      <img class="stack-item__icon" src="${icon}" alt="${name}" loading="lazy">
      <span class="stack-item__name">${name}</span>
    </div>
  `).join('');
}

function renderProjects() {
  document.getElementById('projectsGrid').innerHTML = projects.map(p => {
    const t = p[lang];
    const img = p.img
      ? `<a href="${p.url}" target="_blank" rel="noopener"><img class="project-card__img" src="${p.img}" alt="${t.title}" loading="lazy"></a>`
      : `<div class="project-card__placeholder">${p.tag}</div>`;
    return `
      <article class="project-card">
        ${img}
        <div class="project-card__body">
          <span class="project-card__tag ${p.tagClass}">${p.tag}</span>
          <h3 class="project-card__title">${t.title}</h3>
          <p class="project-card__desc">${t.desc}</p>
          <a href="${p.url}" target="_blank" rel="noopener" class="project-card__link">${t.link} →</a>
        </div>
      </article>
    `;
  }).join('');
}

function renderCerts() {
  const grid = document.getElementById('certsGrid');
  grid.innerHTML = certs.map((c, i) => `
    <div class="cert-item" data-index="${i}" role="button" tabindex="0" aria-label="${c[lang]}">
      <img src="${c.img}" alt="${c[lang]}" loading="lazy">
      <div class="cert-item__overlay">
        <span class="cert-item__label">${c[lang]}</span>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.cert-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(+el.dataset.index));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(+el.dataset.index); });
  });
}

// === I18N ===

function applyLang() {
  const isRtl = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[lang] || el.dataset.en;
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  renderProjects();
  renderCerts();
}

// === LIGHTBOX ===

function openLightbox(index) {
  lbIndex = index;
  updateLightbox();
  const lb = document.getElementById('lightbox');
  lb.classList.add('is-open');
  lb.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('lbClose').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const c = certs[lbIndex];
  document.getElementById('lbImg').src = c.img;
  document.getElementById('lbImg').alt = c[lang];
  document.getElementById('lbCaption').textContent = c[lang];
}

function lbPrev() { lbIndex = (lbIndex - 1 + certs.length) % certs.length; updateLightbox(); }
function lbNext() { lbIndex = (lbIndex + 1) % certs.length; updateLightbox(); }

// === NAV ===

function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--solid', window.scrollY > 20);
  }, { passive: true });

  const burger = document.getElementById('burger');
  const links  = document.getElementById('navLinks');
  burger.addEventListener('click', () => links.classList.toggle('is-open'));
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('is-open'));
  });
}

// === INIT ===

document.addEventListener('DOMContentLoaded', () => {
  renderStack();
  renderProjects();
  renderCerts();

  document.getElementById('langToggle').querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      applyLang();
    });
  });

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', lbPrev);
  document.getElementById('lbNext').addEventListener('click', lbNext);

  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('is-open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  lbPrev();
    if (e.key === 'ArrowRight') lbNext();
  });

  initNav();
});

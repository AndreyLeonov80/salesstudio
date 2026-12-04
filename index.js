(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const questionData = [
    ['Какие 100 контактов лучше всего соответствуют нашему ICP?','Ранжированный список людей по соответствию идеальному профилю клиента.'],
    ['Какие 20 CTO недавно писали о проблемах, которые решает наш продукт?','Публикации и обсуждения, которые могут стать поводом для диалога.'],
    ['Какие компании нанимают специалистов в нужном технологическом направлении?','Вакансии как индикатор развития направления и потенциальной потребности.'],
    ['Кто из руководителей сменил должность или компанию за последние 90 дней?','Изменения ролей и компаний, которые открывают новые точки входа.'],
    ['Какие темы чаще всего обсуждают потенциальные клиенты?','Повторяющиеся темы и интересы внутри целевого сегмента.'],
    ['Какие посты содержат запросы рекомендаций или поиска поставщика?','Публичные запросы, где может быть уместно предложение решения.'],
    ['Кто из контактов комментирует публикации конкурентов?','Люди, уже вовлечённые в обсуждение альтернативных решений.'],
    ['Какие компании одновременно нанимают сотрудников и обсуждают трансформацию?','Совпадение нескольких сигналов помогает уточнить приоритет.'],
    ['Какие боли повторяются у компаний одного сегмента?','Общие проблемы для более точного позиционирования предложения.'],
    ['Какие 20 компаний имеют самый сильный сигнал спроса?','Список аккаунтов для первоочередного изучения и проверки.'],
    ['Кто влияет на закупочное решение в каждой целевой компании?','Карта ролей, участников процесса и возможных сторонников проекта.'],
    ['Каких ролей не хватает в карте закупочного комитета?','Пробелы в карте контактов и направления дальнейшего поиска.'],
    ['Какие технологии распространены в целевом сегменте?','Технологический контекст для квалификации и персонализации предложения.'],
    ['Какие конкуренты наиболее активны и что продвигают?','Темы, активности и рыночные сообщения конкурентов.'],
    ['Какие вопросы потенциальные клиенты чаще задают в комментариях?','Вопросы аудитории для контента, аргументации и outreach.'],
    ['Какие 20 контактов стоит изучить в первую очередь?','Приоритетный список с объяснением, почему контакт важен.'],
    ['Для каких лидов есть проверенный повод для знакомства?','Контекстные поводы для уместного и персонального первого сообщения.'],
    ['Какие возражения и вопросы о цене повторяются во входящих ответах?','Повторяющиеся барьеры, которые стоит учесть в предложении.'],
    ['Какие сегменты дают лучшую конверсию, если CRM-история есть в БД?','Сравнение сегментов на основе подключённой истории взаимодействий.'],
    ['Что изменилось на целевом рынке за последнюю неделю?','Недельная сводка новых сигналов, тем и изменений компаний.']
  ];
  const grid = $('#questionsGrid');
  if (grid) grid.innerHTML = questionData.map(([title, desc], i) => `<article class="question-card"><span class="question-number">${String(i + 1).padStart(2, '0')}</span><div><strong>${title}</strong><small>${desc}</small></div></article>`).join('');

  // Mobile navigation
  const menuButton = $('.menu-toggle');
  const nav = $('.main-nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  $$('.main-nav a').forEach(link => link.addEventListener('click', () => {
    nav?.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false');
  }));

  // Screenshot gallery: automatic rotation, manual controls and progress.
  const slides = [
    {src:'img/screenshots/dashboard-russian.webp', title:'Главная аналитическая панель', desc:'Ключевые показатели, спрос и аналитика в одном представлении', alt:'Главная русскоязычная панель Sales Studio OS'},
    {src:'img/screenshots/dashboard-overview-detail.png', title:'Обзор аналитики и спроса', desc:'Детальный фрагмент панели с динамикой и отраслевой активностью', alt:'Фрагмент аналитической панели'},
    {src:'img/screenshots/dashboard-questions-detail.png', title:'20 ключевых вопросов', desc:'Рабочая повестка для ежедневного поиска возможностей', alt:'Фрагмент панели с вопросами'},
    {src:'img/screenshots/dashboard-leads-detail.png', title:'Приоритеты и действия', desc:'Нижняя часть демонстрационного дашборда с рабочими блоками', alt:'Фрагмент панели с рабочими блоками'}
  ];
  const image = $('#galleryImage'), title = $('#galleryTitle'), description = $('#galleryDescription'), count = $('#galleryCount');
  const thumbs = $('#galleryThumbs'), progress = $('#galleryProgress'), playButton = $('#galleryPlay');
  const stage = $('#galleryStage');
  let current = 0, playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches, elapsed = 0, lastTick = 0, raf = 0;
  const interval = 5000;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (thumbs) thumbs.innerHTML = slides.map((s,i) => `<button class="gallery-thumb${i===0?' active':''}" type="button" data-index="${i}" aria-label="Показать: ${s.title}" aria-pressed="${i===0}"><img src="${s.src}" alt="" loading="lazy"><span>${s.title}</span></button>`).join('');
  function renderSlide(index) {
    current = (index + slides.length) % slides.length;
    const s = slides[current];
    if (image) {
      image.classList.add('is-changing');
      const next = new Image(); next.src = s.src;
      next.onload = () => { image.src = s.src; image.alt = s.alt; requestAnimationFrame(() => image.classList.remove('is-changing')); };
      next.onerror = () => image.classList.remove('is-changing');
    }
    if (title) title.textContent = s.title;
    if (description) description.textContent = s.desc;
    if (count) count.textContent = `${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    $$('.gallery-thumb', thumbs).forEach((b,i) => { b.classList.toggle('active',i===current); b.setAttribute('aria-pressed',String(i===current)); });
    elapsed = 0; updateProgress();
  }
  function updateProgress() { if (progress) progress.style.width = `${playing ? Math.min(100, elapsed / interval * 100) : elapsed / interval * 100}%`; }
  function tick(now) {
    if (!lastTick) lastTick = now;
    const delta = Math.min(now-lastTick,100); lastTick = now;
    if (playing && !document.hidden && !$('#lightbox')?.classList.contains('open')) {
      elapsed += delta;
      if (elapsed >= interval) { renderSlide(current+1); }
      updateProgress();
    }
    raf = requestAnimationFrame(tick);
  }
  function setPlaying(value) {
    playing = value; lastTick = 0;
    if (playButton) { playButton.querySelector('.play-symbol').textContent = playing ? 'Ⅱ' : '▶'; playButton.querySelector('.play-label').textContent = playing ? 'Пауза' : 'Продолжить'; playButton.setAttribute('aria-label', playing ? 'Приостановить показ' : 'Продолжить показ'); }
  }
  $('#galleryPrev')?.addEventListener('click', () => renderSlide(current-1));
  $('#galleryNext')?.addEventListener('click', () => renderSlide(current+1));
  playButton?.addEventListener('click', () => setPlaying(!playing));
  thumbs?.addEventListener('click', e => { const b=e.target.closest('[data-index]'); if(b) renderSlide(Number(b.dataset.index)); });
  stage?.addEventListener('mouseenter', () => { if (playing) { stage.dataset.wasPlaying='true'; setPlaying(false); } });
  stage?.addEventListener('mouseleave', () => { if (stage.dataset.wasPlaying==='true') { delete stage.dataset.wasPlaying; setPlaying(true); } });
  document.addEventListener('visibilitychange', () => { lastTick=0; });
  if (!reducedMotion) raf = requestAnimationFrame(tick); else setPlaying(false);

  // Lightbox and zoom
  const lightbox = $('#lightbox'), lightboxImage = $('#lightboxImage'), zoomValue = $('#zoomValue');
  let zoom = 1, wasPlayingBeforeLightbox = false;
  function updateZoom() { lightboxImage.style.transform = `scale(${zoom})`; zoomValue.textContent = `${Math.round(zoom*100)}%`; }
  function openLightbox() {
    wasPlayingBeforeLightbox = playing; setPlaying(false);
    lightboxImage.src = slides[current].src; lightboxImage.alt = slides[current].alt;
    $('#lightboxCaption').textContent = slides[current].title;
    zoom=1; updateZoom(); lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); $('#lightboxClose').focus();
  }
  function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); if(wasPlayingBeforeLightbox) setPlaying(true); $('#openLightbox').focus(); }
  function changeLightbox(step) { renderSlide(current+step); lightboxImage.src=slides[current].src; lightboxImage.alt=slides[current].alt; $('#lightboxCaption').textContent=slides[current].title; zoom=1; updateZoom(); }
  $('#openLightbox')?.addEventListener('click', openLightbox);
  image?.addEventListener('click', openLightbox);
  $('#lightboxClose')?.addEventListener('click', closeLightbox);
  $('#lightboxPrev')?.addEventListener('click', () => changeLightbox(-1));
  $('#lightboxNext')?.addEventListener('click', () => changeLightbox(1));
  lightbox?.addEventListener('click', e => { if(e.target===lightbox) closeLightbox(); });
  $('#zoomIn')?.addEventListener('click', () => { zoom=Math.min(zoom+.2,3); updateZoom(); });
  $('#zoomOut')?.addEventListener('click', () => { zoom=Math.max(zoom-.2,.6); updateZoom(); });
  $('#zoomReset')?.addEventListener('click', () => { zoom=1; updateZoom(); });
  document.addEventListener('keydown', e => {
    if(!lightbox?.classList.contains('open')) return;
    if(e.key==='Escape') closeLightbox();
    if(e.key==='ArrowRight') changeLightbox(1);
    if(e.key==='ArrowLeft') changeLightbox(-1);
  });
  let touchStartX=0;
  lightbox?.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
  lightbox?.addEventListener('touchend',e=>{const d=e.changedTouches[0].screenX-touchStartX;if(Math.abs(d)>55)changeLightbox(d<0?1:-1)},{passive:true});
  let galleryTouchX=0;
  stage?.addEventListener('touchstart',e=>{galleryTouchX=e.changedTouches[0].screenX},{passive:true});
  stage?.addEventListener('touchend',e=>{const d=e.changedTouches[0].screenX-galleryTouchX;if(Math.abs(d)>55)renderSlide(current+(d<0?1:-1))},{passive:true});

  // Subtle reveal-on-scroll animations
  const revealTargets = $$('.problem-card,.step-card,.question-card,.gallery-shell,.analytics-board,.audience-grid article,.benefit-list>div,.author-card');
  revealTargets.forEach(el=>el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);} }),{threshold:.08});
    revealTargets.forEach(el=>observer.observe(el));
  } else revealTargets.forEach(el=>el.classList.add('visible'));

  // Current year
  const year = $('#year'); if(year) year.textContent = new Date().getFullYear();
})();

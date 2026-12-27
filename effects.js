// Карусель технологий + полоса прокрутки + плавное появление проектов
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent = `
.tech-icons-grid.fx-marquee{display:block;overflow:hidden;background:var(--surface)}
.fx-track{display:flex;width:max-content;animation:fx-move 35s linear infinite}
.fx-marquee:hover .fx-track{animation-play-state:paused}
.fx-track .tech-icon-badge{width:150px;flex-shrink:0;border-right:1px solid var(--line);opacity:1;transform:none}
@keyframes fx-move{to{transform:translateX(-50%)}}
.fx-bar{position:fixed;top:0;left:0;height:3px;width:100%;background:var(--accent);transform-origin:left;transform:scaleX(0);z-index:200}`;
  document.head.append(css);

  // 1. карусель: сама едет по кругу, при наведении останавливается
  const grid = document.querySelector('.tech-icons-grid');
  if (grid && !calm) {
    const track = document.createElement('div');
    track.className = 'fx-track';
    track.append(...grid.children);
    [...track.children].forEach(el => {
      const copy = el.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    });
    grid.append(track);
    grid.classList.add('fx-marquee');
  }

  // 2. полоса вверху показывает, сколько страницы прочитано
  const bar = document.createElement('div');
  bar.className = 'fx-bar';
  document.body.append(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', update, { passive: true });
  update();

  // 3. карточки проектов и услуг плавно выезжают снизу
  if (calm) return;
  const seen = new IntersectionObserver(items => {
    items.forEach(item => {
      if (!item.isIntersecting) return;
      item.target.animate(
        [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }],
        { duration: 800, easing: 'cubic-bezier(.16,1,.3,1)' });
      seen.unobserve(item.target);
    });
  });
  document.querySelectorAll('.project-card, .solution-card, .calc-box').forEach(el => seen.observe(el));
})();

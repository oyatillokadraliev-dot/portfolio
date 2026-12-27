// Ноутбук с кодом на первом экране. Меняет только блок .hero
(() => {
  const box = document.querySelector('.hero-container');
  if (!box) return;

  const css = document.createElement('style');
  css.textContent = `
.hero{min-height:0!important;height:auto!important;display:block!important;padding:110px 0 64px!important}
.hero #hero-3d{visibility:hidden}
.hero .hero-container{position:relative;z-index:2;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;max-width:1120px!important;width:100%;margin:0 auto!important;padding:0 24px!important;box-sizing:border-box;text-align:left}
.hero .lp-text h1{font-size:clamp(32px,4.2vw,56px)!important}
.lp{width:100%;max-width:540px;justify-self:center}
.lp-screen{background:#1c1c1a;border:12px solid #2b2b28;border-bottom-width:18px;border-radius:18px 18px 0 0;aspect-ratio:16/10;overflow:hidden;margin:0 6%}
.lp-code{margin:0;height:100%;box-sizing:border-box;padding:16px;font:13px/1.65 ui-monospace,Menlo,Consolas,monospace;color:#b9e0c8;white-space:pre-wrap;overflow:hidden;text-align:left}
.lp-code::after{content:"▍";color:#fff;animation:lp-blink 1s steps(1) infinite}
.lp-base{height:16px;background:linear-gradient(#d9d9d3,#a9a9a2);border-radius:2px 2px 16px 16px;box-shadow:0 22px 30px -12px #0005}
.lp-base::before{content:"";display:block;width:18%;height:6px;margin:0 auto;background:#8d8d86;border-radius:0 0 8px 8px}
@keyframes lp-blink{50%{opacity:0}}
@media(max-width:900px){.hero .hero-container{grid-template-columns:minmax(0,1fr)}.lp-code{font-size:11px;padding:10px}}
@media(prefers-reduced-motion:reduce){.lp-code::after{animation:none}}`;
  document.head.append(css);

  // весь текст в левую колонку, ноутбук в правую
  const text = document.createElement('div');
  text.className = 'lp-text';
  text.append(...box.childNodes);
  box.append(text);
  box.insertAdjacentHTML('beforeend',
    '<div class="lp" aria-hidden="true"><div class="lp-screen"><pre class="lp-code"></pre></div><div class="lp-base"></div></div>');

  const out = box.querySelector('.lp-code');
  const code = `# бот принимает заявки 24/7
@bot.message_handler(commands=['start'])
def start(message):
    bot.send_message(
        message.chat.id,
        "Здравствуйте! Оставьте заявку"
    )

bot.infinity_polling()`;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    out.textContent = code;
    return;
  }
  let i = 0;
  (function type() {
    out.textContent = code.slice(0, ++i);
    out.scrollTop = out.scrollHeight;
    if (i < code.length) return setTimeout(type, 40);
    setTimeout(() => { i = 0; type(); }, 3500);
  })();
})();

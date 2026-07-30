const $ = (selector) => document.querySelector(selector);
const make = (tag, className) => Object.assign(document.createElement(tag), { className });

function photo(src, label) {
  const image = new Image(); image.src = src; image.alt = label; image.loading = 'lazy';
  image.onerror = () => { image.remove(); };
  return image;
}
function fallback(label) { const item = make('span', 'photo-fallback'); item.textContent = label; return item; }
function setText(id, value) { $(id).textContent = value; }

function render() {
  document.title = `A Garden for ${CONFIG.girlName}`;
  setText('#intro-eyebrow', CONFIG.occasion);
  setText('#hero-eyebrow', 'A little garden, grown with love');
  $('#hero-title').replaceChildren(document.createTextNode(CONFIG.heroTitle), document.createElement('br'));
  const titleAccent = document.createElement('em'); titleAccent.textContent = CONFIG.heroTitleAccent; $('#hero-title').append(titleAccent);
  setText('#hero-tagline', CONFIG.heroLine);
  setText('#hero-intro', CONFIG.introMessage.replaceAll('Her Name', CONFIG.girlName));
  setText('#song-title', CONFIG.musicTitle || 'A song for us'); setText('#song-subtitle', CONFIG.musicSubtitle || 'press play when you are ready');
  setText('#letter-heading', `My dearest ${CONFIG.girlName},`); setText('#letter-intro-body', CONFIG.finalLetter); setText('#letter-signoff', `With all my love,\n${CONFIG.boyName}`);
  setText('#footer-line', `With all my love · ${CONFIG.boyName}`); setText('#secret-note', CONFIG.hiddenMessage);

  const hero = $('#hero-photo-slot'); hero.append(fallback('Add a favourite photo\nin config.js')); hero.append(photo(CONFIG.heroPhoto, `${CONFIG.girlName} and ${CONFIG.boyName}`));
  const thumbs = $('#hero-thumbs'); CONFIG.memories.slice(0, 4).forEach((memory, i) => { const item = make('button', 'thumb'); item.setAttribute('aria-label', `Open memory ${i + 1}`); item.append(photo(memory.image, memory.title)); item.append(fallback(`memory ${i + 1}`)); item.onclick = () => { current = i; renderCarousel(); $('#gallery').scrollIntoView({ behavior: 'smooth' }); }; thumbs.append(item); });
  renderCarousel(); renderReasons(); renderLetterPhotos();
}
let current = 0;
function renderCarousel() { const all = CONFIG.memories; const item = all[current]; const frame = $('#carousel-photo'); frame.replaceChildren(fallback('Add this photo\nin config.js'), photo(item.image, item.title)); setText('#carousel-counter', `MEMORY ${String(current + 1).padStart(2, '0')} / ${String(all.length).padStart(2, '0')}`); setText('#carousel-caption', `${item.title} — ${item.caption}`); const dots = $('#carousel-dots'); dots.replaceChildren(); all.forEach((entry, index) => { const dot = make('button', `memory-dot ${index === current ? 'active' : ''}`); dot.setAttribute('aria-label', `View ${entry.title}`); dot.textContent = '✿'; dot.onclick = () => { current = index; renderCarousel(); }; dots.append(dot); }); }
function renderReasons() { const grid = $('#reason-grid'); CONFIG.reasons.forEach((reason, i) => { const card = make('button', 'reason-flower'); card.innerHTML = `<span class="reason-icon">✿</span><span class="reason-label">a little thing</span><span class="reason-copy"></span>`; card.querySelector('.reason-copy').textContent = reason; card.onclick = () => card.classList.toggle('open'); grid.append(card); }); }
function renderLetterPhotos() { const photos = $('#letter-photos'); CONFIG.memories.slice(0,3).forEach((entry, i) => { const frame = make('div', 'letter-photo'); frame.append(fallback(`memory ${i+1}`), photo(entry.image, entry.title)); photos.append(frame); }); }
function ambient() { const ambient = $('#ambient'); for (let i=0;i<12;i++) { const petal = make('i','petal'); petal.style.cssText = `left:${Math.random()*100}%; animation-delay:-${Math.random()*13}s; animation-duration:${10+Math.random()*9}s`; ambient.append(petal); } }
function interactions() {
  const intro = $('#intro-screen'); $('#seed-button').onclick = () => { intro.classList.add('opened'); };
  $('#prevBtn').onclick = () => { current = (current - 1 + CONFIG.memories.length) % CONFIG.memories.length; renderCarousel(); }; $('#nextBtn').onclick = () => { current = (current + 1) % CONFIG.memories.length; renderCarousel(); };
  const letter = $('#letter-button'); letter.onclick = () => { letter.classList.toggle('open'); letter.setAttribute('aria-expanded', letter.classList.contains('open')); };
  $('#secret-bloom').onclick = () => $('#secret-note').classList.toggle('show');
  if (CONFIG.music) {
    const audio = $('#song-audio'); const songCard = $('#song-card'); const songPlay = $('#song-play');
    audio.src = CONFIG.music; $('#music-toggle').hidden = false;
    const toggle = () => { if (audio.paused) audio.play(); else audio.pause(); };
    songPlay.onclick = toggle; $('#music-toggle').onclick = toggle;
    audio.onplay = () => { songCard.classList.add('playing'); songPlay.querySelector('span').textContent = 'Ⅱ'; songPlay.setAttribute('aria-label', 'Pause music'); songPlay.setAttribute('aria-pressed', 'true'); $('.music-toggle span').textContent = 'song is playing'; };
    audio.onpause = () => { songCard.classList.remove('playing'); songPlay.querySelector('span').textContent = '▷'; songPlay.setAttribute('aria-label', 'Play music'); songPlay.setAttribute('aria-pressed', 'false'); $('.music-toggle span').textContent = 'play our song'; };
  } else { $('#song-card').hidden = true; }
}
render(); ambient(); interactions();

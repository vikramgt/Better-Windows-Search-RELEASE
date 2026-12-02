'use strict';
const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); menu.focus();
  }
});
const examples = {
  photo: { query: 'people holding trophies', explanation: 'Search what a photo shows, even when its filename tells you nothing.', foot: 'Visual matches are approximate. A description is enough; the word "image" is optional.', rows: [['IMG_4827.jpg', 'JPG image', '2.4 MB', 'IMG'], ['awards-evening.webp', 'WebP image', '840 KB', 'IMG']] },
  document: { query: 'Colour Theory pdf', explanation: 'Use a phrase from inside the document, rather than its filename.', foot: 'Documents need to be indexed first. Scanned pages also depend on Windows OCR support.', rows: [['lecture_02.pdf', 'PDF document', '3.2 MB', 'PDF'], ['course-notes.pdf', 'PDF document', '1.8 MB', 'PDF']] },
  filter: { query: 'PDFs downloaded last month under 5 MB', explanation: 'Combine the file type, an approximate date and a maximum file size.', foot: 'Creation time is used as a download-date estimate. These sample files are illustrative.', rows: [['electricity-bill.pdf', 'PDF document', '242 KB', 'PDF'], ['booking-confirmation.pdf', 'PDF document', '618 KB', 'PDF']] }
};
const tabs = [...document.querySelectorAll('[data-example]')];
function selectExample(tab) {
  const example = examples[tab.dataset.example];
  tabs.forEach(item => { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
  document.getElementById('example-panel').setAttribute('aria-labelledby', tab.id);
  document.getElementById('example-query').textContent = example.query;
  document.getElementById('example-explanation').textContent = example.explanation;
  document.getElementById('example-foot').textContent = example.foot;
  const results = document.getElementById('example-results');
  results.replaceChildren(...example.rows.map(([name, type, size, kind]) => {
    const row = document.createElement('div'); row.className = 'file-row';
    const file = document.createElement('span'); const icon = document.createElement('b');
    icon.className = 'file-icon ' + (kind === 'PDF' ? 'pdf-icon' : 'image-icon'); icon.setAttribute('aria-hidden', 'true'); icon.textContent = kind;
    file.append(icon, document.createTextNode(name)); row.append(file);
    for (const value of [type, size]) { const cell = document.createElement('span'); cell.textContent = value; row.append(cell); }
    return row;
  }));
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectExample(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); tabs[next].focus(); selectExample(tabs[next]); }
  });
});
const video = document.getElementById('launch-video');
const play = document.getElementById('video-play');
const sound = document.getElementById('video-sound');
function showPlay() { if (!video.error) { play.hidden = false; play.textContent = video.ended ? 'Replay demo' : 'Play demo'; } }
play.addEventListener('click', () => video.play().catch(showPlay));
video.addEventListener('play', () => { play.hidden = true; });
video.addEventListener('pause', showPlay); video.addEventListener('ended', showPlay);
video.addEventListener('error', () => { play.hidden = true; sound.hidden = true; });
sound.addEventListener('click', () => { video.muted = !video.muted; if (video.paused) video.play().catch(showPlay); });
video.addEventListener('volumechange', () => { sound.textContent = video.muted ? 'Sound off' : 'Sound on'; sound.setAttribute('aria-pressed', String(!video.muted)); });
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function applyMotionPreference() { if (reducedMotion.matches) { video.autoplay = false; video.pause(); showPlay(); } }
reducedMotion.addEventListener('change', applyMotionPreference);
if (reducedMotion.matches) applyMotionPreference(); else video.play().catch(showPlay);

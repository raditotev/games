/* To add a game: one line here. [folder, Bulgarian name, English name, skill bg, skill en, land colour, edge colour, bloop colour, pictures] */
const GAMES = [
  ['bloop-island', 'Островът на Блуп', 'Bloop Island', 'строеж', 'building', '#ff8f86', '#ffc94d', '#ffd23f', ['🌳', '⭐']],
  ['bloop-shop', 'Магазин Блуп', 'Bloop Shop', 'броене и пари', 'counting and money', '#ffcf9e', '#a5563f', '#7be0c8', ['🍎', '🧺']],
  ['bloop-paths', 'Пътеките на Блуп', 'Bloop Paths', 'първи стъпки в програмирането', 'first steps in coding', '#ffb3a8', '#a277c9', '#ffd23f', ['⬆️', '➡️']],
  ['letter-reef', 'Рифът на буквите', 'Letter Reef', 'букви и четене', 'letters and reading', '#ffe08a', '#ffc94d', '#ff9d5c', ['АБ', '🐚']],
  ['bridge-builders', 'Строители на мостове', 'Bridge Builders', 'събиране', 'adding', '#ff8f86', '#9468bd', '#8fa8ff', ['🧱', '🌊']],
  ['bloop-garden', 'Градината на Блуп', 'Bloop Garden', 'природа', 'nature', '#8fcf7c', '#7d4b2f', '#ff9ec4', ['🌻', '🌷']],
  ['echo-cave', 'Пещерата на ехото', 'Echo Cave', 'памет и музика', 'memory and music', '#9a78d0', '#3a2a63', '#7be0c8', ['🎵', '💎']],
  ['clock-town', 'Градът на часовника', 'Clock Town', 'часовник', 'telling the time', '#b8e6a8', '#5fa04e', '#ff9ec4', ['🕗', '🚂']],
  ['bloop-bakery', 'Сладкарница Блуп', 'Bloop Bakery', 'рецепти и равни части', 'recipes and equal parts', '#f9c3d3', '#9a5b43', '#8fa8ff', ['🎂', '🍓']]
];
const isle = g => `<svg class="isle" viewBox="0 0 240 170" aria-hidden="true"><ellipse cx="120" cy="136" rx="114" ry="30" fill="#bdeefa"/><path d="M18 118q0 38 102 38t102-38z" fill="${g[6]}"/><ellipse cx="120" cy="116" rx="102" ry="30" fill="${g[5]}"/><text x="${52}" y="112" text-anchor="middle" font-size="52" font-weight="700" fill="#4b2456">${g[8][0]}</text><text x="190" y="116" text-anchor="middle" font-size="46" font-weight="700" fill="#4b2456">${g[8][1]}</text><svg x="76" y="22" width="88" height="99" viewBox="0 0 100 112">${K.bloop(g[7])}</svg></svg>`;
function paint() {
  document.documentElement.lang = K.lang; document.title = $('h1').textContent = K.t('Игрите на Блуп', 'Bloop Games');
  document.querySelectorAll('#langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === K.lang));
  $('nav').innerHTML = GAMES.map(g => `<a href="../${g[0]}/">${isle(g)}<b>${K.t(g[1], g[2])}</b><span>${K.t(g[3], g[4])}</span></a>`).join('');
}
document.querySelectorAll('#langs button').forEach(b => b.onclick = () => { K.hush(); K.lang = b.dataset.l; paint(); K.say(document.title); });
/* Say the name first, so a child who cannot read yet knows where they are going. */
$('nav').addEventListener('click', async ev => {
  const a = ev.target.closest('a'); if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
  ev.preventDefault(); if ($('.going')) return;
  a.classList.add('going'); K.sfx.tap(); await Promise.race([K.say(a.querySelector('b').textContent), wait(1600)]); location.href = a.href;
});
if (window.caches) caches.delete('bloop-island').catch(() => {}); // old stored copy of Bloop Island that hid its fixes; the new one is 'bloop-island-2'
addEventListener('pageshow', paint);
paint();

// Add a build: copy a line, change the image file, title, category and text.
const BUILDS = [
  ['sakura','Sakura shrine path','Environment','Night scene with stone lanterns, fallen petals and a torii gate framing the path.',true],
  ['cellblock','Prison cell block','Interior','Two tiers of numbered cells, stairs, walkways and shared tables.',true],
  ['corridor','Facility corridor','Interior','Long service hallway with pipe runs, benches and fluorescent panels.'],
  ['school-hall','Abandoned school hallway','Horror','Broken lockers, scattered paper and cold ceiling light.'],
  ['school-wall','Left-behind classroom wall','Horror','Torn posters, empty shelves and debris in near darkness.'],
  ['bathroom','Cartoon bathroom','Low poly','Bright tiles and chunky props, from the bathtub to the bottles.'],
  ['stadium-blue','Ice stadium','Stadium','Brick-style football pitch in pale blue with red seating.',false],
  ['stadium-red','Crimson stadium','Stadium','The same style of pitch in deep red with glowing accents.']
];
const $ = id => document.getElementById(id);
const grid = $('grid'), viewer = $('viewer');
let shown = BUILDS, at = 0;

BUILDS.forEach(([file,title,cat,text,wide]) => {
  const card = document.createElement('button');
  card.className = 'card' + (wide ? ' wide' : '');
  card.dataset.cat = cat;
  card.innerHTML = `<div class="shot"><img src="images/${file}.jpg" alt="${title}" loading="lazy"></div><h3>${title}</h3><small>${cat}</small><p>${text}</p>`;
  card.onclick = () => { open(shown.findIndex(b => b[0] === file)); viewer.showModal(); };
  grid.append(card);
});

['All', ...new Set(BUILDS.map(b => b[2]))].forEach((cat, i) => {
  const b = document.createElement('button');
  b.textContent = cat;
  b.setAttribute('aria-pressed', i === 0);
  b.onclick = () => {
    [...$('filters').children].forEach(x => x.setAttribute('aria-pressed', x === b));
    shown = BUILDS.filter(p => cat === 'All' || p[2] === cat);
    [...grid.children].forEach(c => c.hidden = cat !== 'All' && c.dataset.cat !== cat);
  };
  $('filters').append(b);
});

function open(i) {
  at = (i + shown.length) % shown.length;
  const [file,title,,text] = shown[at];
  $('vImg').src = `images/${file}.jpg`;
  $('vImg').alt = $('vTitle').textContent = title;
  $('vText').textContent = text;
}
$('prev').onclick = () => open(at - 1);
$('next').onclick = () => open(at + 1);
$('close').onclick = () => viewer.close();
viewer.onkeydown = e => {
  if (e.key === 'ArrowLeft') open(at - 1);
  if (e.key === 'ArrowRight') open(at + 1);
};

const cmp = $('compare');
cmp.querySelector('input').oninput = e => cmp.style.setProperty('--p', e.target.value + '%');

const hero = $('top');
hero.onpointermove = e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--x', e.clientX - r.left + 'px');
  hero.style.setProperty('--y', e.clientY - r.top + 'px');
};

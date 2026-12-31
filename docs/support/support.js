'use strict';

// Use sixths so all 16 solutions are found with integer arithmetic.
function partitions() {
  const results = [];
  for (let halvesOfThree = 2; halvesOfThree >= 0; halvesOfThree--) {
    for (let twoThirds = 0; twoThirds <= 4; twoThirds++) {
      for (let halves = 0; halves <= 6; halves++) {
        const left = 18 - 9 * halvesOfThree - 4 * twoThirds - 3 * halves;
        if (left >= 0 && left % 2 === 0) {
          results.push([halvesOfThree, twoThirds, halves, left / 2]);
        }
      }
    }
  }
  return results;
}

const ways = partitions();
const sum = document.getElementById('sum');
const counter = document.getElementById('counter');
let current = 0;
function showSolution(index) {
  current = (index + ways.length) % ways.length;
  const fractions = ['1½', '⅔', '½', '⅓'];
  const labels = ['three halves', 'two thirds', 'one half', 'one third'];
  const description = [];
  const parts = [];
  ways[current].forEach((count, i) => {
    if (!count) return;
    const term = document.createElement('span');
    const factor = count > 1 ? count + ' × ' : '';
    term.textContent = (parts.length ? '+ ' : '') + factor + fractions[i];
    parts.push(term);
    description.push((count > 1 ? count + ' times ' : '') + labels[i]);
  });
  const total = document.createElement('span');
  total.textContent = '= 3';
  sum.replaceChildren(...parts, total);
  sum.setAttribute('role', 'math');
  sum.setAttribute('aria-label', description.join(' plus ') + ' equals three');
  counter.textContent = 'Sum ' + (current + 1) + ' of ' + ways.length;
}
showSolution(0);
document.getElementById('prev').addEventListener('click', () => showSolution(current - 1));
document.getElementById('next').addEventListener('click', () => showSolution(current + 1));
document.getElementById('solutions').hidden = false;

// A preview on a local drive must never share a private file path.
const panel = document.getElementById('share-panel');
const openShare = document.getElementById('open-share');
const address = document.getElementById('address');
const message = document.getElementById('message');
const researchURL = document.querySelector('.brand').href;
const pageURL = new URL('support/', researchURL).href;
const published = location.href.split(/[?#]/)[0].replace(/index\.html$/, '') === pageURL;
address.value = published ? pageURL : researchURL;
if (published) document.getElementById('share-caption').textContent = 'Send someone a link to this support page.';
openShare.hidden = false;
openShare.addEventListener('click', () => {
  message.textContent = '';
  panel.showModal();
  document.getElementById('copy').focus();
});
panel.addEventListener('click', event => {
  if (event.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
});
address.addEventListener('click', () => address.select());
document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.value);
    message.textContent = 'Link copied.';
  } catch {
    address.focus();
    address.select();
    message.textContent = 'Use your device’s Copy command to copy the selected link.';
  }
});

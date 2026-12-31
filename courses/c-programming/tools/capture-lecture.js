/* Read one lecture from YouTube: its transcript, and a sheet of 12 frames for
   on-screen code.

   How to use it, by hand or with an AI assistant that has a browser:
   1. Open the lecture on youtube.com and open the browser's console (F12).
   2. Paste this whole file, then run:   await capture()
   3. copy(transcript) puts the text on the clipboard. Save it as
      transcripts/c-programming/<order>.txt with the title and URL on the first
      two lines. That folder is ignored by Git. Never commit it.
   4. For readable code, zoom in on chosen moments (seconds) and part of the
      picture (x, y, width, height of an 854 x 480 frame):
      await sheet([300, 420, 610, 700], 2, [100, 45, 480, 360])
   Go one video at a time. If YouTube asks for a sign-in or shows a robot check,
   stop. Page details such as the element names below can change. */

const wait = ms => new Promise(r => setTimeout(r, ms));
const video = () => document.querySelector('#movie_player video');
let transcript = '';

async function seek(t) {
  const v = video();
  v.currentTime = t;
  await new Promise(r => { v.addEventListener('seeked', r, { once: true }); setTimeout(r, 3500); });
  await wait(400);
}

/* Draw frames at the given times over the page. Reload the page to remove them. */
async function sheet(times, columns = 3, crop = [0, 0, 854, 480]) {
  document.getElementById('sheet')?.remove();
  const v = video(), [x, y, cw, ch] = crop, k = v.videoWidth / 854;
  const rows = Math.ceil(times.length / columns), w = innerWidth / columns, h = w * ch / cw;
  const c = document.createElement('canvas');
  c.id = 'sheet'; c.width = innerWidth * 2; c.height = h * rows * 2;
  const zoom = Math.min(1, innerHeight / (h * rows));
  c.style.cssText = `position:fixed;left:0;top:0;z-index:99999;width:${innerWidth * zoom}px;height:${h * rows * zoom}px`;
  const g = c.getContext('2d');
  for (let i = 0; i < times.length; i++) {
    await seek(times[i]);
    g.drawImage(v, x * k, y * k, cw * k, ch * k,
      (i % columns) * w * 2, Math.floor(i / columns) * h * 2, w * 2, h * 2);
  }
  document.body.appendChild(c);
}

async function capture() {
  while (!(video()?.duration > 0)) await wait(400);
  video().pause();
  const button = 'button[aria-label="Show transcript"]';
  for (let i = 0; i < 20 && !document.querySelector(button); i++) await wait(500);
  const read = () => [...document.querySelectorAll('transcript-segment-view-model')]
    .map(e => `[${e.children[0].innerText}] ${e.querySelector('span[role=text]').innerText}`);
  let lines = [];
  for (let k = 0; k < 3 && !lines.length; k++) {
    document.querySelector(button)?.click();
    for (let i = 0; i < 10 && !lines.length; i++) { await wait(500); lines = read(); }
  }
  await wait(600);
  lines = read();
  transcript = `${document.title}\n${location.href}\n\n${lines.join('\n')}`;
  const d = video().duration;
  await sheet([...Array(12)].map((_, i) => d * (i + 0.9) / 12));
  return `${lines.length} lines, last: ${lines.at(-1)}, video length ${Math.round(d)} s`;
}

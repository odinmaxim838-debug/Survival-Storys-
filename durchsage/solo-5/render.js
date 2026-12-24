// node render.js [--draft] [--stills 0.5,3,...]  -> out/frames/*.jpg  / out/draft.mp4 / out/teil3.mp4
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawnSync, spawn } = require('child_process');
const TL = {DUR:69.8,FPS:30};
const args = process.argv.slice(2);
const draft = args.includes('--draft');
const stillsArg = args.find(a => a.startsWith('--stills='));
(async () => {
  fs.mkdirSync('out/frames', { recursive: true });
  const http = require('http');
  const mime = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff': 'font/woff' };
  const srv = http.createServer((q, r) => { const p = path.join(process.cwd(), decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.statusCode = 404; r.end(); } else { r.setHeader('Content-Type', mime[path.extname(p)] || 'application/octet-stream'); r.end(d); } }); });
  await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await page.goto('http://127.0.0.1:' + port + '/film.html'); await page.waitForFunction(() => window.READY, null, { timeout: 60000 });
  await page.evaluate(() => document.fonts.load('40px Anton'));
  const grab = async T => { await page.evaluate(t => window.draw(t), T); return page.evaluate(() => document.getElementById('cv').toDataURL('image/jpeg', 0.93).split(',')[1]); };
  if (stillsArg) {
    for (const s of stillsArg.split('=')[1].split(',')) { const b = await grab(parseFloat(s)); fs.writeFileSync(`out/still_${s}.jpg`, Buffer.from(b, 'base64')); }
    await browser.close(); srv.close(); return;
  }
  const step = draft ? 3 : 1; const total = Math.round(TL.DUR * TL.FPS);
  const outName = (args.find(a => a.startsWith('--out=')) || '--out=out/silent.mp4').split('=')[1];
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(TL.FPS / step), '-c:v', 'mjpeg', '-i', '-', ...(draft ? ['-vf', 'scale=540:-2'] : []), '-c:v', 'libx264', '-preset', draft ? 'ultrafast' : 'veryfast', '-crf', draft ? '28' : '17', '-pix_fmt', 'yuv420p', outName], { stdio: ['pipe', 'inherit', 'inherit'] });
  const rg = (args.find(a => a.startsWith('--range=')) || '--range=0,' + total).split('=')[1].split(',').map(Number);
  for (let f = rg[0]; f < rg[1]; f += step) {
    const b = await grab(f / TL.FPS); if (!ff.stdin.write(Buffer.from(b, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - rg[0]) % 150 === 0) console.log('frame', f, '/', total);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close(); srv.close(); console.log('fertig', outName);
})();

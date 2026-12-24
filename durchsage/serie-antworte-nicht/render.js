// node render.js N [--stills] 
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const N = +process.argv[2], stills = process.argv.includes('--stills'); const TL = require(`./out/tl${N}.json`);
(async () => {
  const mime = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.woff': 'font/woff' };
  const srv = http.createServer((q, r) => fs.readFile(path.join(__dirname, q.url.split('?')[0]), (e, d) => { if (e) r.statusCode = 404; else r.setHeader('Content-Type', mime[path.extname(q.url.split('?')[0])] || ''); r.end(d); }));
  await new Promise((r) => srv.listen(0, r));
  const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl'] });
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', (e) => console.error('PAGEERR', e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/film.html?ep=${N}`); await pg.waitForFunction(() => window.READY, null, { timeout: 90000 });
  const grab = async (t) => Buffer.from(await pg.evaluate((t) => { window.draw(t); return document.getElementById('cv').toDataURL('image/jpeg', .92).split(',')[1]; }, t), 'base64');
  if (stills) { let i = 0; const ts = [...TL.beats.map((b) => b.t0 + (b.t1 - b.t0) * .65), TL.end + 2.5]; for (const t of ts) fs.writeFileSync(`out/s${N}_${String(i++).padStart(2, '0')}.jpg`, await grab(t)); }
  else {
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-i', `out/audio${N}.wav`, '-c:v', 'libx264', '-preset', 'veryfast', '-b:v', '2200k', '-maxrate', '3500k', '-bufsize', '6M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '44100', '-shortest', '-movflags', '+faststart', `out/die-durchsage-antworte-nicht-${String(N).padStart(2, '0')}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < Math.round(TL.total * 30); f++) if (!ff.stdin.write(await grab(f / 30))) await new Promise((r) => ff.stdin.once('drain', r));
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('fertig', N);
  }
  await br.close(); srv.close();
})();

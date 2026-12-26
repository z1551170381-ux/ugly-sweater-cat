// 土萌猫猫毛衣时钟 — Fly.io Hack-mas 2026, Ugliest Sweater Award entry.
// A gloriously tacky personal agent: it watches the cat's three meals
// (08:00 / 14:00 / 20:00 Asia/Shanghai), counts down to the next one,
// and checks in with GitHub through a Sprites connector (no token on the Sprite).
const http = require('http');
const { execFile } = require('child_process');

const PORT = process.env.PORT || 8080;
const MEALS = [8, 14, 20];

function shanghaiNow() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Shanghai' }));
}
function nextMeal() {
  const now = shanghaiNow();
  for (const h of MEALS) {
    const t = new Date(now); t.setHours(h, 0, 0, 0);
    if (t > now) return { hour: h, at: t, ms: t - now };
  }
  const t = new Date(now); t.setDate(t.getDate() + 1); t.setHours(MEALS[0], 0, 0, 0);
  return { hour: MEALS[0], at: t, ms: t - now };
}

// Ask the Sprites connector gateway about GitHub. The credential never
// touches this Sprite; sprite-env finds the connector and the gateway
// attaches the token. If it is not connected yet, we say so, tackily.
function githubStatus(cb) {
  execFile('sprite-env', ['connectors', 'find', 'github'], { timeout: 15000 }, (err, stdout) => {
    if (err) return cb({ connected: false, note: 'connector lookup failed' });
    let info;
    try { info = JSON.parse(stdout); } catch { return cb({ connected: false, note: 'unparsable connector reply' }); }
    const c = info.connector || {};
    if (info.match !== 'connected' || !c.gateway_base_url) {
      return cb({ connected: false, match: info.match || 'none', next_step: info.next_step || null });
    }
    fetch(c.gateway_base_url.replace(/\/$/, '') + '/user', { headers: { 'User-Agent': 'ugly-sweater-cat' } })
      .then(r => r.json())
      .then(u => cb({ connected: true, login: u.login || null, public_repos: u.public_repos ?? null }))
      .catch(e => cb({ connected: true, error: String(e) }));
  });
}

const PAGE = `<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>★土萌猫猫毛衣时钟★ 纯手工无AI味</title>
<style>
body{margin:0;font-family:"Comic Sans MS","Chalkboard SE",cursive,sans-serif;text-align:center;
background:repeating-linear-gradient(45deg,#ff00a8 0 40px,#00e5ff 40px 80px,#ffe600 80px 120px,#7cff00 120px 160px);}
.marquee{background:#000;color:#0f0;font-weight:bold;padding:6px;overflow:hidden;white-space:nowrap}
.marquee span{display:inline-block;animation:scroll 12s linear infinite}
@keyframes scroll{from{transform:translateX(100vw)}to{transform:translateX(-100%)}}
h1{font-size:44px;margin:14px 6px;transform:rotate(-2deg);color:#ff0066;
text-shadow:3px 3px 0 #ffe600,-2px -2px 0 #00e5ff;letter-spacing:2px}
.badge{display:inline-block;background:red !important;color:#fff;font-weight:bold;padding:14px;border-radius:50%;
transform:rotate(12deg);box-shadow:0 0 0 5px #ffe600;font-size:20px}
@keyframes blink{50%{opacity:.25}}
.lights{font-size:26px;letter-spacing:6px}
.cat{cursor:pointer;user-select:none;width:320px;max-width:88vw;margin:0 auto}
.cat svg{width:100%;height:auto;display:block;filter:drop-shadow(8px 8px 0 rgba(0,0,0,.35))}
.sweater{font-size:26px;font-weight:bold;background:#fff !important;border:5px dashed #ff00a8;
display:inline-block;padding:8px 18px;transform:rotate(1.5deg)}
.panel{background:#fffbe6 !important;border:6px ridge gold;margin:16px auto;max-width:560px;padding:14px;
box-shadow:10px 10px 0 rgba(0,0,0,.5)}
.bowls{font-size:34px;letter-spacing:14px}
button{font:inherit;font-weight:bold;background:linear-gradient(#ffe600,#ff8a00);border:4px outset #fff;
padding:10px 20px;cursor:pointer;transform:rotate(-1deg)}
.meter{height:26px;background:#ddd;border:3px solid #000;max-width:480px;margin:8px auto}
.meter i{display:block;height:100%;width:66%;background:repeating-linear-gradient(90deg,red 0 18px,#ffe600 18px 36px,#0f0 36px 54px)}
small{color:#222;background:#fff9;padding:2px 8px}
.heart{position:fixed;font-size:30px;pointer-events:none;animation:up 1.2s ease-out forwards}
@keyframes up{to{transform:translateY(-160px) rotate(30deg);opacity:0}}
body{cursor:crosshair;border:14px ridge #ff00a8}
.spin{display:inline-block;animation:spin 3s linear infinite;font-size:34px}
@keyframes spin{to{transform:rotate(360deg)}}
.bounce{display:inline-block;animation:bounce .7s ease-in-out infinite alternate}
@keyframes bounce{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-16px) rotate(4deg)}}
.counter{background:#000;color:#0f0;font-family:monospace;font-size:26px;letter-spacing:6px;
display:inline-block;padding:4px 12px;border:4px inset #888}
.burst{background:#ffe600;color:#d40000;font-weight:bold;display:inline-block;padding:16px 10px;
clip-path:polygon(50% 0,62% 18%,84% 8%,82% 30%,100% 38%,86% 52%,100% 66%,80% 70%,86% 92%,64% 82%,50% 100%,38% 82%,14% 94%,20% 70%,0 62%,14% 48%,0 34%,20% 28%,16% 6%,38% 18%)}
.rainbow{height:14px;background:linear-gradient(90deg,red,orange,#ffe600,green,blue,purple,red)}
.webring{background:#c0c0c0;border:4px outset #fff;max-width:520px;margin:14px auto;padding:10px;color:#000}
.guest{background:#fff;border:3px dashed purple;max-width:520px;margin:14px auto;padding:10px;color:#333}
.wiggle{animation:wiggle .5s ease-in-out infinite alternate;display:inline-block}
@keyframes wiggle{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.garland{font-size:20px;letter-spacing:10px;background:#0a5c2e;padding:8px 0;border-bottom:5px dotted #ffe600}
.snow{position:fixed;top:-10px;color:#fff;pointer-events:none;animation:fall linear forwards;text-shadow:0 0 4px #7fd4ff}
@keyframes fall{to{transform:translateY(105vh) rotate(360deg)}}
.meals{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin:10px 0}
.meal{background:#fff;border:4px solid #d40000;border-radius:14px;padding:8px 14px;font-weight:bold;min-width:86px}
.meal.done{opacity:.55;border-color:#00a651}
.meal.next{border-color:#ff8a00;box-shadow:0 0 0 4px #ffe600;transform:rotate(-2deg) scale(1.06)}
.meal small{display:block;background:none;font-weight:normal}
#count{font-family:monospace;background:#111;color:#7cff00;display:inline-block;padding:8px 18px;
border-radius:10px;border:4px inset #666;letter-spacing:2px}
.panel h2{margin:4px 0;color:#d40000;text-shadow:2px 2px 0 #ffe600}
.tag{display:inline-block;background:#ffe600;border:2px dashed #d40000;padding:2px 10px;transform:rotate(-3deg);font-weight:bold}
</style></head><body>
<div class="marquee"><span>★★★ 欢迎光临土萌猫猫毛衣时钟 ★★★ 猫猫三餐 8点 14点 20点 ★★★ 丑得离谱 丑得自信 ★★★ 纯手工无AI味 ★★★</span></div>
<div class="garland">🔴🟡🟢🔵🟣🟠🔴🟡🟢🔵🟣🟠🔴🟡🟢</div>
<div class="lights">🔴🟡🟢🔵🟣🔴🟡🟢🔵🟣</div>
<h1>土萌猫猫毛衣时钟</h1>
<div class="badge">纯手工<br>无AI味</div>
<div class="cat" id="cat" title="戳我"><svg viewBox="0 0 320 360" role="img" aria-label="穿丑毛衣的薄荷绿猫猫">
<defs>
<pattern id="p0" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#d40000"/><rect y="18" width="48" height="14" fill="#00a651"/><circle cx="12" cy="10" r="6" fill="#ffe600"/><circle cx="36" cy="40" r="6" fill="#fff"/><path d="M24 24l5 10h-10z" fill="#00e5ff"/></pattern>
<pattern id="p1" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#ff2e88"/><circle cx="16" cy="16" r="11" fill="#ffe600"/><circle cx="16" cy="16" r="5" fill="#ff6a00"/><circle cx="42" cy="42" r="11" fill="#00c853"/><circle cx="42" cy="42" r="5" fill="#fff"/></pattern>
<pattern id="p2" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#ccff00"/><ellipse cx="12" cy="12" rx="10" ry="7" fill="#111"/><ellipse cx="34" cy="32" rx="11" ry="7" fill="#ff00a8"/><ellipse cx="36" cy="8" rx="7" ry="5" fill="#7c4dff"/></pattern>
<pattern id="p3" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#6a00ff"/><circle cx="10" cy="10" r="6" fill="gold"/><circle cx="30" cy="28" r="6" fill="#00e5ff"/><circle cx="32" cy="8" r="4" fill="#ff2e88"/></pattern>
<pattern id="p4" width="60" height="42" patternUnits="userSpaceOnUse"><rect width="60" height="7" fill="red"/><rect y="7" width="60" height="7" fill="#ff8a00"/><rect y="14" width="60" height="7" fill="#ffe600"/><rect y="21" width="60" height="7" fill="#00c853"/><rect y="28" width="60" height="7" fill="#2979ff"/><rect y="35" width="60" height="7" fill="#aa00ff"/></pattern>
</defs>
<path d="M92 92 L74 28 L138 62 Z" fill="#8fe3c0" stroke="#222" stroke-width="5"/>
<path d="M228 92 L252 34 L188 62 Z" fill="#8fe3c0" stroke="#222" stroke-width="5" transform="rotate(14 228 80)"/>
<ellipse cx="160" cy="118" rx="82" ry="70" fill="#a8ecd2" stroke="#222" stroke-width="5"/>
<path d="M96 66 Q150 6 226 34 Q252 44 240 74 Q160 40 104 84 Z" fill="#d40000" stroke="#222" stroke-width="5"/>
<rect x="92" y="62" width="152" height="26" rx="13" fill="#fff" stroke="#222" stroke-width="4" transform="rotate(-4 168 75)"/>
<circle cx="238" cy="44" r="17" fill="#fff" stroke="#222" stroke-width="4"/>
<path d="M58 128 L20 118 M60 142 L24 146 M262 128 L300 118 M260 142 L296 146" stroke="#222" stroke-width="3" stroke-linecap="round"/>
<circle cx="128" cy="112" r="10" fill="#222"/><circle cx="192" cy="112" r="10" fill="#222"/>
<circle cx="132" cy="108" r="3" fill="#fff"/><circle cx="196" cy="108" r="3" fill="#fff"/>
<path d="M152 132 Q160 126 168 132 Q160 142 152 132" fill="#ff6b9d" stroke="#222" stroke-width="3"/>
<path d="M160 140 Q160 150 148 150 M160 140 Q160 150 172 150" fill="none" stroke="#222" stroke-width="4"/>
<circle cx="104" cy="138" r="12" fill="#ffb3d9"/><circle cx="216" cy="138" r="12" fill="#ffb3d9"/>
<path id="sweaterBody" d="M78 190 Q160 162 242 190 L262 322 Q160 348 58 322 Z" fill="url(#p0)" stroke="#222" stroke-width="6"/>
<path d="M78 196 L28 258 L66 282 L92 238 Z" fill="url(#p0)" stroke="#222" stroke-width="5" class="sleeve"/>
<path d="M242 196 L294 250 L258 280 L230 238 Z" fill="url(#p0)" stroke="#222" stroke-width="5" class="sleeve"/>
<rect x="112" y="168" width="96" height="30" rx="14" fill="#ffe600" stroke="#222" stroke-width="5"/>
<path d="M196 188 L228 188 L222 268 L192 262 Z" fill="#00a651" stroke="#222" stroke-width="4"/>
<path d="M194 214 L226 216 M193 240 L224 242" stroke="#ffe600" stroke-width="8"/>
<path d="M196 262 L194 280 M206 264 L206 282 M216 266 L220 282" stroke="#00a651" stroke-width="5"/>
<path d="M112 206 Q160 252 208 206" fill="none" stroke="gold" stroke-width="9"/>
<circle cx="160" cy="246" r="27" fill="#fff" stroke="gold" stroke-width="8"/>
<path d="M160 246 L160 230 M160 246 L172 252" stroke="#222" stroke-width="5"/>
<ellipse cx="104" cy="340" rx="34" ry="15" fill="red" stroke="#222" stroke-width="4"/>
<ellipse cx="218" cy="340" rx="34" ry="15" fill="#2979ff" stroke="#222" stroke-width="4"/>
</svg></div>
<div class="sweater" id="sweater">大红大绿圣诞毛衣</div>
<div class="panel">
<h2>🍚 猫猫干饭时刻表 🍚</h2>
<div class="meals">
<div class="meal" id="meal8">🌅 早餐 8:00<small>准时开饭</small></div>
<div class="meal" id="meal14">☀️ 午餐 14:00<small>准时开饭</small></div>
<div class="meal" id="meal20">🌙 晚餐 20:00<small>准时开饭</small></div>
</div>
<p id="next">正在数饭点…</p>
<p id="count" style="font-size:30px;font-weight:bold"></p>
<p id="gh">GitHub 连接器：打听中…</p>
<div>丑度指数</div><div class="meter"><i id="meter"></i></div>
<button id="change">换件更丑的</button>
<p id="say"></p>
</div>
<div class="rainbow"></div>
<p><span class="spin">⭐</span> <span class="burst">本站荣获<br>全网最丑奖</span> <span class="spin">⭐</span></p>
<p class="wiggle" style="font-size:22px;background:#fff">🚧 本站施工中 🚧 猫猫亲自监工 🚧</p>
<p>你是第 <span class="counter" id="visits">000666</span> 位访客</p>
<div class="webring">← 上一家丑站 | <b>丑毛衣网站联盟</b> | 下一家丑站 →<br>
<small>最佳浏览分辨率 800×600 · 建议使用 IE 6.0 · 本站有背景音乐（假装有）🎵</small></div>
<div class="guest">📖 留言簿：<i>“这毛衣丑得我家猫都沉默了”—— 路过网友</i><br>
<i>“已收藏，每天看一遍提神”—— 另一位网友</i></div>
<p><span class="bounce">🎄</span> <span class="bounce">🧦</span> <span class="bounce">🔔</span> <span class="bounce">🎁</span> <span class="bounce">🦌</span></p>
<small>跑在 Fly.io Sprite 上 · 用 Sprites connector 接 GitHub · Hack-mas 2026 最丑毛衣奖参赛作品</small>
<div class="rainbow"></div>
<script>
const sweaters=['大红大绿圣诞毛衣','东北大花袄','荧光豹纹毛衣','金链子配亮片毛衣','彩虹条纹加铃铛毛衣'];
const says=['你丑得很有层次感','这毛衣，猫看了都沉默','土到极致就是潮','评委看了都想织一件','没有AI味，全是手工味'];
let i=0,ugly=66;
document.getElementById('change').onclick=()=>{i=(i+1)%sweaters.length;
document.getElementById('sweater').textContent=sweaters[i];
document.getElementById('sweaterBody').setAttribute('fill','url(#p'+i+')');
document.querySelectorAll('.sleeve').forEach(s=>s.setAttribute('fill','url(#p'+i+')'));bump();};
function bump(){ugly=Math.min(100,ugly+7);document.getElementById('meter').style.width=ugly+'%';
document.getElementById('say').textContent=says[Math.floor(Math.random()*says.length)];}
document.getElementById('cat').onclick=e=>{bump();
for(let k=0;k<6;k++){const h=document.createElement('div');h.className='heart';h.textContent='💖';
h.style.left=(e.clientX+Math.random()*80-40)+'px';h.style.top=e.clientY+'px';document.body.appendChild(h);
setTimeout(()=>h.remove(),1300);}};
async function tick(){const r=await fetch('/api/status');const d=await r.json();
document.getElementById('next').textContent='下一餐：'+d.next_meal_hour+':00（北京时间）';
const nowH=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Shanghai'})).getHours();
[8,14,20].forEach(h=>{const el=document.getElementById('meal'+h);
el.className='meal'+(h===d.next_meal_hour?' next':(nowH>=h?' done':''));});
const s=Math.floor(d.ms_until_next_meal/1000);
document.getElementById('count').textContent='还有 '+Math.floor(s/3600)+' 小时 '+Math.floor(s%3600/60)+' 分 '+s%60+' 秒开饭';}
tick();setInterval(tick,1000);
setInterval(()=>{const f=document.createElement('div');f.className='snow';
f.textContent=Math.random()<.3?'❄':'•';f.style.left=Math.random()*100+'vw';
f.style.fontSize=(12+Math.random()*20)+'px';f.style.animationDuration=(4+Math.random()*5)+'s';
document.body.appendChild(f);setTimeout(()=>f.remove(),9500);},350);
let trail=0;
document.addEventListener('pointermove',e=>{if(++trail%6)return;
const s=document.createElement('div');s.className='heart';s.textContent='✨';
s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.fontSize='18px';
document.body.appendChild(s);setTimeout(()=>s.remove(),900);});
document.getElementById('visits').textContent=String(666+Math.floor(Math.random()*300)).padStart(6,'0');
fetch('/api/github').then(r=>r.json()).then(d=>{
document.getElementById('gh').textContent=d.connected?
('GitHub 连接器已接通：@'+d.login+'，公开仓库 '+d.public_repos+' 个（令牌不在 Sprite 上）'):
'GitHub 连接器还没接通，等主人授权中…';});
</script></body></html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/api/status') {
    const n = nextMeal();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ meals: MEALS, timezone: 'Asia/Shanghai', next_meal_hour: n.hour, ms_until_next_meal: n.ms }));
  }
  if (req.url === '/api/github') {
    return githubStatus(s => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(s)); });
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(PAGE);
});
server.listen(PORT, () => console.log('ugly-sweater-cat listening on ' + PORT));

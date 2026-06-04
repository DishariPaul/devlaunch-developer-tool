// ─── DATA ────────────────────────────────────────────────────────────────────
const PROMPTS = [
  { id:'p1', cat:'Writing', title:'Rewrite for Clarity', text:'Rewrite the following text to be clearer and more concise, preserving the original meaning. Remove jargon and use simple, direct language:\n\n[YOUR TEXT HERE]' },
  { id:'p2', cat:'Writing', title:'Professional Email', text:'Write a professional email to [RECIPIENT] regarding [TOPIC]. Tone: [formal/friendly]. Key points to include:\n- [POINT 1]\n- [POINT 2]\n\nKeep it under 150 words.' },
  { id:'p3', cat:'Coding', title:'Code Review', text:'Review this code for bugs, performance issues, and best practices. Provide specific suggestions:\n\n```\n[YOUR CODE]\n```\n\nLanguage: [LANGUAGE]. Focus on: correctness, readability, security.' },
  { id:'p4', cat:'Coding', title:'Explain Code', text:'Explain this code snippet to a junior developer. Cover: what it does, how it works step by step, and potential edge cases:\n\n```\n[CODE]\n```' },
  { id:'p5', cat:'Coding', title:'Refactor Code', text:'Refactor this code to improve readability and performance. Apply [design pattern if relevant]. Add comments for complex logic:\n\n```\n[CODE]\n```' },
  { id:'p6', cat:'Marketing', title:'Product Description', text:'Write a compelling product description for [PRODUCT NAME]. Target audience: [AUDIENCE]. Key benefits: [BENEFITS]. Tone: [TONE]. Max 100 words. Include a call to action.' },
  { id:'p7', cat:'Marketing', title:'Social Media Post', text:'Create 3 variations of a social media post for [PLATFORM] about [TOPIC]. Include relevant hashtags, an engaging hook, and a call to action. Brand voice: [VOICE].' },
  { id:'p8', cat:'Analysis', title:'SWOT Analysis', text:'Conduct a SWOT analysis for [COMPANY/PRODUCT/IDEA]. Be specific and evidence-based. Format as a structured list under Strengths, Weaknesses, Opportunities, and Threats.' },
  { id:'p9', cat:'Analysis', title:'Data Summary', text:'Analyze the following data and provide: 1) Key trends, 2) Anomalies, 3) Actionable insights, 4) Recommended next steps:\n\n[DATA]' },
  { id:'p10', cat:'Creative', title:'Story Premise', text:'Generate 5 unique story premises for a [GENRE] story. Each premise should include: a compelling protagonist, a central conflict, and a unique twist. Setting: [SETTING].' },
  { id:'p11', cat:'Creative', title:'Character Development', text:'Create a detailed character profile for [CHARACTER NAME] in a [GENRE] story. Include: background, motivations, flaws, strengths, speech patterns, and a defining moment that shaped them.' },
  { id:'p12', cat:'Productivity', title:'Meeting Agenda', text:'Create a structured meeting agenda for a [DURATION] [TYPE] meeting about [TOPIC]. Include time allocations, discussion points, expected outcomes, and pre-meeting preparation tasks.' },
  { id:'p13', cat:'Productivity', title:'Task Prioritization', text:'Help me prioritize these tasks using the Eisenhower Matrix:\n\n[LIST YOUR TASKS]\n\nFor each task, explain its urgency and importance, and recommend a course of action.' },
  { id:'p14', cat:'Research', title:'Literature Overview', text:'Provide a comprehensive overview of current research on [TOPIC]. Cover: key findings, leading researchers, main debates, and gaps in current knowledge. Cite conceptual areas, not specific papers.' },
  { id:'p15', cat:'Research', title:'Compare & Contrast', text:'Compare and contrast [SUBJECT A] and [SUBJECT B] across the following dimensions: [DIM 1], [DIM 2], [DIM 3]. Summarize with a recommendation for [USE CASE].' },
];
 
const SNIPPETS = [
  {
    id:'s1', title:'Debounce Function', lang:'JS', tags:['utility','performance'],
    code:`// Debounce: delays func execution until after wait ms
function debounce(func, wait = 300) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}
 
// Usage
const onSearch = debounce((e) => {
  console.log('Searching:', e.target.value);
}, 400);`
  },
  {
    id:'s2', title:'Fetch with Retry', lang:'JS', tags:['async','network'],
    code:`async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, options);
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return await res.json();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, 1000 * 2 ** i));
    }
  }
}`
  },
  {
    id:'s3', title:'CSS Custom Scrollbar', lang:'CSS', tags:['styling','ux'],
    code:`::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.15);
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(255,255,255,0.3);
}`
  },
  {
    id:'s4', title:'CSS Glassmorphism Card', lang:'CSS', tags:['styling','glass'],
    code:`.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}`
  },
  {
    id:'s5', title:'Deep Clone Object', lang:'JS', tags:['utility'],
    code:`// Structured clone (modern, recommended)
const clone = structuredClone(original);
 
// JSON fallback (no functions/dates)
const clone2 = JSON.parse(JSON.stringify(original));
 
// Recursive deep clone
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, deepClone(v)])
  );
}`
  },
  {
    id:'s6', title:'CSS Smooth Gradient Text', lang:'CSS', tags:['styling','typography'],
    code:`.gradient-text {
  background: linear-gradient(135deg, #00e5ff, #bf5af2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  /* For better rendering */
  display: inline-block;
}`
  },
  {
    id:'s7', title:'useLocalStorage Hook', lang:'JS', tags:['react','hooks'],
    code:`function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = React.useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });
 
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function
        ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) { console.error(error); }
  };
  return [storedValue, setValue];
}`
  },
  {
    id:'s8', title:'CSS Staggered Animation', lang:'CSS', tags:['animation'],
    code:`.item { opacity: 0; transform: translateY(20px); }
.item.visible {
  animation: rise 0.4s cubic-bezier(.4,0,.2,1) forwards;
}
/* Add delay per nth-child */
.item:nth-child(1) { animation-delay: 0ms; }
.item:nth-child(2) { animation-delay: 60ms; }
.item:nth-child(3) { animation-delay: 120ms; }
 
@keyframes rise {
  to { opacity: 1; transform: translateY(0); }
}`
  },
];
 
// ─── STATE ───────────────────────────────────────────────────────────────────
 
let favorites = JSON.parse(localStorage.getItem('devlaunch_favs') || '[]');
let currentPromptCat = 'All';
let currentTheme = localStorage.getItem('devlaunch_theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);
 
// ─── NAVIGATION ──────────────────────────────────────────────────────────────
 
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-' + id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  event && event.currentTarget && event.currentTarget.classList.add('active');
  // lazy init
  if (id === 'prompts') renderPrompts();
  if (id === 'snippets') renderSnippets();
  if (id === 'favorites') renderFavorites();
  if (id === 'color') generatePalette();
  if (id === 'gradient') updateGradient();
  if (id === 'shadow') updateShadow();
  // close sidebar on mobile
  if (window.innerWidth < 768) toggleSidebar(false);
}
 
function toggleSidebar(force) {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('overlay');
  const open = force !== undefined ? force : !sb.classList.contains('open');
  sb.classList.toggle('open', open);
  ov.classList.toggle('show', open);
}
 
// ─── THEME ───────────────────────────────────────────────────────────────────
 
function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('devlaunch_theme', currentTheme);
  document.getElementById('theme-icon').textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  document.getElementById('theme-label').textContent = currentTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
}
if (currentTheme === 'light') {
  document.getElementById('theme-icon').textContent = '🌙';
  document.getElementById('theme-label').textContent = 'Dark Mode';
}
 
// ─── TOAST ───────────────────────────────────────────────────────────────────
 
let toastTimer;
function showToast(msg = 'Copied!') {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
}
 
function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!');
    if (btn) {
      btn.textContent = '✓ Copied';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1500);
    }
  });
}
 
// ─── COLOR UTILS ─────────────────────────────────────────────────────────────
 
function hexToHsl(hex) {
  let r = parseInt(hex.slice(1,3),16)/255, g = parseInt(hex.slice(3,5),16)/255, b = parseInt(hex.slice(5,7),16)/255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h, s, l = (max+min)/2;
  if (max===min) { h=s=0; } else {
    const d = max-min;
    s = l>0.5 ? d/(2-max-min) : d/(max+min);
    switch(max) {
      case r: h=((g-b)/d+(g<b?6:0))/6; break;
      case g: h=((b-r)/d+2)/6; break;
      case b: h=((r-g)/d+4)/6; break;
    }
  }
  return [h*360, s*100, l*100];
}
 
function hslToHex(h,s,l) {
  s/=100; l/=100; h=(h%360+360)%360;
  const a=s*Math.min(l,1-l);
  const f=n=>{const k=(n+h/30)%12; return l-a*Math.max(Math.min(k-3,9-k,1),-1);};
  return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');
}
 
function generatePalette() {
  const hex = document.getElementById('seed-color').value;
  document.getElementById('seed-hex').value = hex;
  const [h,s,l] = hexToHsl(hex);
  const type = document.getElementById('palette-type').value;
  let colors = [];
 
  if (type === 'analogous')      colors = [hslToHex(h-30,s,l), hslToHex(h-15,s,l), hex, hslToHex(h+15,s,l), hslToHex(h+30,s,l)];
  if (type === 'complementary')  colors = [hex, hslToHex(h+30,s,l), hslToHex(h+150,s,l), hslToHex(h+180,s,l), hslToHex(h+210,s,l)];
  if (type === 'triadic')        colors = [hex, hslToHex(h+60,s,l), hslToHex(h+120,s,l), hslToHex(h+180,s,l), hslToHex(h+240,s,l)];
  if (type === 'tetradic')       colors = [hex, hslToHex(h+90,s,l), hslToHex(h+180,s,l), hslToHex(h+270,s,l), hslToHex(h+45,s*0.7,l*0.9)];
  if (type === 'monochromatic')  colors = [hslToHex(h,s,20), hslToHex(h,s,35), hslToHex(h,s,50), hslToHex(h,s,65), hslToHex(h,s,80)];
 
  const display = document.getElementById('palette-display');
  const codes   = document.getElementById('palette-codes');
  display.innerHTML = colors.map(c => `<div class="palette-swatch" style="background:${c}" onclick="copyText('${c}',null);showToast('${c} copied!')"><span class="palette-swatch-label">${c}</span></div>`).join('');
  codes.innerHTML = colors.map(c => `<div class="palette-chip" onclick="copyText('${c}',null);showToast('${c} copied!')"><span class="palette-chip-dot" style="background:${c}"></span>${c}</div>`).join('');
}
 
function syncColorFromText() {
  const v = document.getElementById('seed-hex').value;
  if (/^#[0-9a-fA-F]{6}$/.test(v)) {
    document.getElementById('seed-color').value = v;
    generatePalette();
  }
}
 
// ─── GRADIENT ─────────────────────────────────────────────────────────────────
 
function updateGradient() {
  const type  = document.getElementById('grad-type').value;
  const angle = document.getElementById('grad-angle').value;
  document.getElementById('grad-angle-val').textContent = angle + '°';
 
  const colors = [...document.querySelectorAll('.grad-stop-color')];
  const positions = [...document.querySelectorAll('.grad-stop-pos')];
  const stops = colors.map((c,i) => `${c.value} ${positions[i].value}%`).join(', ');
 
  let grad;
  if (type === 'linear-gradient')  grad = `linear-gradient(${angle}deg, ${stops})`;
  if (type === 'radial-gradient')  grad = `radial-gradient(circle, ${stops})`;
  if (type === 'conic-gradient')   grad = `conic-gradient(from ${angle}deg, ${stops})`;
 
  document.getElementById('gradient-preview').style.background = grad;
  const css = `background: ${grad};`;
  document.getElementById('gradient-code-text').textContent = css;
}
 
function addGradientStop() {
  const container = document.getElementById('gradient-stops');
  const idx = container.children.length + 1;
  const div = document.createElement('div');
  div.className = 'gradient-stop-row';
  div.innerHTML = `<label style="min-width:50px;margin:0;">Stop ${idx}</label><input type="color" value="#ff6b35" oninput="updateGradient()" class="grad-stop-color"><input type="range" min="0" max="100" value="50" oninput="updateGradient()" class="grad-stop-pos" style="flex:1;">`;
  container.appendChild(div);
  updateGradient();
}
 
function removeGradientStop() {
  const container = document.getElementById('gradient-stops');
  if (container.children.length > 2) { container.removeChild(container.lastChild); updateGradient(); }
}
 
function copyGradient() {
  const text = document.getElementById('gradient-code-text').textContent;
  const btn = document.querySelector('#gradient-code .btn-copy');
  copyText(text, btn);
}
 
// ─── SHADOW ───────────────────────────────────────────────────────────────────
 
function updateShadow() {
  const x = document.getElementById('sh-x').value;
  const y = document.getElementById('sh-y').value;
  const blur = document.getElementById('sh-blur').value;
  const spread = document.getElementById('sh-spread').value;
  const color = document.getElementById('sh-color').value;
  const opacity = document.getElementById('sh-opacity').value;
  const inset = document.getElementById('sh-inset').checked;
 
  document.getElementById('sh-x-val').textContent = x+'px';
  document.getElementById('sh-y-val').textContent = y+'px';
  document.getElementById('sh-blur-val').textContent = blur+'px';
  document.getElementById('sh-spread-val').textContent = spread+'px';
  document.getElementById('sh-opacity-val').textContent = opacity+'%';
 
  const r = parseInt(color.slice(1,3),16);
  const g = parseInt(color.slice(3,5),16);
  const b = parseInt(color.slice(5,7),16);
  const a = (parseInt(opacity)/100).toFixed(2);
  const rgba = `rgba(${r},${g},${b},${a})`;
  const prefix = inset ? 'inset ' : '';
  const shadow = `${prefix}${x}px ${y}px ${blur}px ${spread}px ${rgba}`;
 
  document.getElementById('shadow-box').style.boxShadow = shadow;
  document.getElementById('shadow-code-text').textContent = `box-shadow: ${shadow};`;
}
 
function copyShadow() {
  const text = document.getElementById('shadow-code-text').textContent;
  const btn = document.querySelector('#shadow-code .btn-copy');
  copyText(text, btn);
}
 
// ─── PASSWORD ─────────────────────────────────────────────────────────────────
 
function generatePassword() {
  const len = parseInt(document.getElementById('pw-length').value);
  document.getElementById('pw-len-val').textContent = len;
  const upper = document.getElementById('pw-upper').checked;
  const lower = document.getElementById('pw-lower').checked;
  const num   = document.getElementById('pw-num').checked;
  const sym   = document.getElementById('pw-sym').checked;
  const noamb = document.getElementById('pw-noamb').checked;
 
  let chars = '';
  if (upper) chars += noamb ? 'ACEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lower) chars += noamb ? 'acefghjkmnpqrstuvwxyz'  : 'abcdefghijklmnopqrstuvwxyz';
  if (num)   chars += noamb ? '23456789' : '0123456789';
  if (sym)   chars += '!@#$%^&*()-_=+[]{}|;:,.<>?';
 
  if (!chars) { document.getElementById('password-output').textContent = 'Select at least one charset'; return; }
 
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  let pw = Array.from(arr).map(v => chars[v % chars.length]).join('');
  document.getElementById('password-output').textContent = pw;
 
  // strength
  let score = 0;
  if (upper && pw.match(/[A-Z]/)) score++;
  if (lower && pw.match(/[a-z]/)) score++;
  if (num   && pw.match(/[0-9]/)) score++;
  if (sym   && pw.match(/[^A-Za-z0-9]/)) score++;
  if (len >= 16) score++;
  if (len >= 24) score++;
 
  const colors = ['#ff3b30','#ff9500','#ffcc00','#30d158','#00e5ff'];
  const labels = ['Very Weak','Weak','Fair','Strong','Very Strong'];
  const pct = (score/6)*100;
  document.getElementById('pw-strength').style.width = pct+'%';
  document.getElementById('pw-strength').style.background = colors[Math.min(score-1,4)] || '#ff3b30';
  document.getElementById('pw-strength-label').textContent = 'Strength: ' + (labels[Math.min(score-1,4)] || 'Very Weak');
}
 
function copyPassword() {
  const pw = document.getElementById('password-output').textContent;
  const btn = document.getElementById('pw-copy-btn');
  if (pw && pw !== 'Select at least one charset') copyText(pw, btn);
}
 
// ─── PROMPTS ──────────────────────────────────────────────────────────────────
 
const CAT_COLORS = {
  Writing:'#00e5ff', Coding:'#bf5af2', Marketing:'#ff6b35',
  Analysis:'#30d158', Creative:'#ffcc00', Productivity:'#ff9500', Research:'#ff375f'
};
 
function renderPrompts() {
  const cats = ['All', ...new Set(PROMPTS.map(p => p.cat))];
  const pills = document.getElementById('prompt-pills');
  pills.innerHTML = cats.map(c => `<div class="pill${c===currentPromptCat?' active':''}" onclick="setPromptCat('${c}')">${c}</div>`).join('');
  filterPrompts();
}
 
function setPromptCat(cat) {
  currentPromptCat = cat;
  document.querySelectorAll('.category-pills .pill').forEach(p => p.classList.toggle('active', p.textContent === cat));
  filterPrompts();
}
 
function filterPrompts() {
  const q = (document.getElementById('prompt-search')?.value || '').toLowerCase();
  const filtered = PROMPTS.filter(p =>
    (currentPromptCat === 'All' || p.cat === currentPromptCat) &&
    (!q || p.title.toLowerCase().includes(q) || p.text.toLowerCase().includes(q))
  );
  const grid = document.getElementById('prompts-grid');
  grid.innerHTML = filtered.map(p => promptCard(p)).join('');
}
 
function promptCard(p) {
  const isFav = favorites.includes(p.id);
  const color = CAT_COLORS[p.cat] || '#9ca3af';
  return `<div class="prompt-card" id="pc-${p.id}">
    <span class="prompt-cat-badge" style="background:${color}22;color:${color};border:1px solid ${color}44">${p.cat}</span>
    <div class="prompt-title">${p.title}</div>
    <div class="prompt-preview">${p.text}</div>
    <div class="prompt-actions">
      <button class="btn-copy btn-sm" onclick='copyText(${JSON.stringify(p.text)}, this)'>📋 Copy Prompt</button>
      <button class="fav-btn${isFav?' is-fav':''}" onclick="toggleFav('${p.id}',this)">${isFav?'★ Saved':'☆ Save'}</button>
    </div>
  </div>`;
}
 
// ─── SNIPPETS ─────────────────────────────────────────────────────────────────
 
function renderSnippets() {
  const q = (document.getElementById('snippet-search')?.value || '').toLowerCase();
  const filtered = SNIPPETS.filter(s =>
    !q || s.title.toLowerCase().includes(q) || s.lang.toLowerCase().includes(q) || s.tags.some(t => t.includes(q))
  );
  document.getElementById('snippets-container').innerHTML = filtered.map(snippetCard).join('');
}
 
function snippetCard(s) {
  const isFav = favorites.includes(s.id);
  return `<div class="snippet-card">
    <div class="snippet-header">
      <div class="flex-row">
        <span class="snippet-title">${s.title}</span>
        ${s.tags.map(t=>`<span class="snippet-tag">${t}</span>`).join('')}
      </div>
      <span class="snippet-lang">${s.lang}</span>
    </div>
    <div class="snippet-body">${escapeHtml(s.code)}</div>
    <div class="snippet-footer">
      <button class="fav-btn${isFav?' is-fav':''}" onclick="toggleFav('${s.id}',this)">${isFav?'★ Saved':'☆ Save'}</button>
      <button class="btn-copy" onclick='copyText(${JSON.stringify(s.code)}, this)'>📋 Copy Code</button>
    </div>
  </div>`;
}
 
function filterSnippets() { renderSnippets(); }
 
function escapeHtml(t) {
  return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
 
// ─── FAVORITES ────────────────────────────────────────────────────────────────
 
function toggleFav(id, btn) {
  const idx = favorites.indexOf(id);
  if (idx > -1) {
    favorites.splice(idx, 1);
    btn.textContent = '☆ Save';
    btn.classList.remove('is-fav');
  } else {
    favorites.push(id);
    btn.textContent = '★ Saved';
    btn.classList.add('is-fav');
  }
  localStorage.setItem('devlaunch_favs', JSON.stringify(favorites));
  showToast(idx > -1 ? 'Removed from favorites' : '★ Saved to favorites!');
  updateFavCount();
}
 
function renderFavorites() {
  const grid = document.getElementById('favorites-grid');
  const favPrompts = PROMPTS.filter(p => favorites.includes(p.id));
  const favSnippets = SNIPPETS.filter(s => favorites.includes(s.id));
  if (favPrompts.length + favSnippets.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;">
      <div style="font-size:48px;margin-bottom:16px;">☆</div>
      <div style="font-size:16px;font-weight:700;margin-bottom:8px;">No favorites yet</div>
      <div style="font-size:13px;color:var(--text-dim);margin-bottom:24px;line-height:1.7;">
        Hit the <strong style="color:#ffcc00;">☆ Save</strong> button on any prompt or snippet to pin it here for quick access.
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="showSection('prompts');document.querySelectorAll('.nav-btn')[5].click()">Browse Prompts →</button>
        <button class="btn btn-ghost" onclick="showSection('snippets');document.querySelectorAll('.nav-btn')[6].click()">Browse Snippets →</button>
      </div>
    </div>`;
    return;
  }
  let html = '';
  if (favPrompts.length) {
    html += `<div class="home-section-label" style="margin-bottom:14px;">Saved Prompts</div>`;
    html += `<div class="prompts-grid" style="margin-bottom:28px;">${favPrompts.map(p => promptCard(p)).join('')}</div>`;
  }
  if (favSnippets.length) {
    html += `<div class="home-section-label" style="margin-bottom:14px;">Saved Snippets</div>`;
    html += favSnippets.map(s => snippetCard(s)).join('');
  }
  grid.innerHTML = html;
}
 
// ─── INIT ─────────────────────────────────────────────────────────────────────
 
generatePalette();
updateGradient();
updateShadow();
generatePassword();
 
// Update fav count badge on home
function updateFavCount() {
  const el = document.getElementById('home-fav-count');
  if (el) el.textContent = favorites.length + ' saved';
}
updateFavCount();
 
// Init nav active state from first nav btn
document.querySelector('.nav-btn').classList.add('active');
 
// Wire nav btns properly
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});


// Objectif 18 — interface
'use strict';

const E = ENGINE;
let S = STORE.load();
const root = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const todayIso = () => E.iso(new Date());
const fmtDate = (iso) => { const d = E.toDate(iso); return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }); };
const mmss = (s) => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const secs = (s) => (Math.round(s * 10) / 10).toFixed(1).replace('.', ',');

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
}
function vibrate(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }

// ---------- Semaine courante ----------
function currentWeek() {
  const key = E.weekKey(new Date());
  if (!S.weeks[key]) {
    const keys = Object.keys(S.weeks).sort();
    const prev = keys.length ? S.weeks[keys[keys.length - 1]] : null;
    const target = prev ? prev.target : (S.profile.seances || 3);
    const carry = prev ? E.remaining(prev.plan, prev.done.map((d) => d.type)) : [];
    S.weeks[key] = { target, plan: E.weekPlan(target, carry), done: [], swim: [], carry };
    STORE.save({ silent: true });
  }
  return S.weeks[key];
}
function setTarget(n) {
  const w = currentWeek(); w.target = n; w.plan = E.weekPlan(n, w.carry || []); STORE.save();
}
function plan() { return E.planInfo(S.profile); }
function lastType() { const h = S.history; return h.length ? h[h.length - 1].type : null; }

// ---------- Router ----------
const routes = {};
function go(path) { location.hash = '#/' + path; }
function render() {
  stopTimers();
  if (!S.onboarded) { root.innerHTML = viewOnboarding(); bindOnboarding(); setNav(''); return; }
  const parts = (location.hash.replace(/^#\/?/, '') || 'accueil').split('/');
  const fn = routes[parts[0]] || routes.accueil;
  root.innerHTML = fn(...parts.slice(1));
  setNav(parts[0]);
  window.scrollTo(0, 0);
  if (after) { const f = after; after = null; f(); }
}
let after = null;
function setNav(name) {
  const map = { tuto: 'plus', accueil: 'accueil', seance: 'accueil', outils: 'outils', bip: 'outils', ppa: 'outils', nage: 'outils', jourj: 'outils', simu: 'outils', perfs: 'perfs', tete: 'tete', quiz: 'tete', texte: 'tete', entretien: 'tete', mental: 'tete', plus: 'plus', admin: 'plus', recup: 'plus', reglages: 'plus', exo: 'accueil', exos: 'plus' };
  document.querySelectorAll('nav.tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === map[name]));
  document.querySelector('nav.tabs').style.display = S.onboarded ? '' : 'none';
}
window.addEventListener('hashchange', render);

// ---------- Timers partagés ----------
let timers = [];
function every(ms, f) { const id = setInterval(f, ms); timers.push(() => clearInterval(id)); }
function stopTimers() { timers.forEach((f) => f()); timers = []; if (typeof Bip !== 'undefined') Bip.stop(true); releaseWake(); }
let wakeLock = null;
async function keepAwake() { try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {} }
function releaseWake() { try { wakeLock && wakeLock.release(); } catch (e) {} wakeLock = null; }

// ======================================================================
// ONBOARDING
// ======================================================================
function viewOnboarding() {
  const p = S.profile;
  return `
  <div class="onb">
    <img src="icons/icon-192.png" class="onb-logo" alt="">
    <h1>Objectif 18</h1>
    <p class="muted">Ta prépa au concours de caporal de sapeur-pompier professionnel. Quelques réglages et c'est parti.</p>
    <label>Ton prénom<input id="o-prenom" value="${esc(p.prenom)}"></label>
    <label>Date du concours (1re épreuve)<input id="o-date" type="date" value="${esc(p.concoursDate)}"></label>
    <p class="hint">Date estimée pour l'instant : mets la vraie date dès qu'elle est publiée, le plan se recalera tout seul.</p>
    <label>Voie visée
      <select id="o-voie"><option value="externe">Concours externe (1er concours)</option><option value="spv" ${p.voie === 'spv' ? 'selected' : ''}>Concours externe réservé aux SPV</option></select>
    </label>
    <label>Séances de salle par semaine (modifiable chaque semaine)
      <select id="o-seances">${[3, 4, 5, 6, 7].map((n) => `<option ${n === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select>
    </label>
    <label>Séances de piscine par semaine
      <select id="o-piscine">${[0, 1, 2, 3].map((n) => `<option ${n === p.piscine ? 'selected' : ''}>${n}</option>`).join('')}</select>
    </label>
    <label>Poids maximum de ton gilet lesté (kg, si tu le connais)<input id="o-gile" type="number" inputmode="decimal" placeholder="ex. 20" value="${p.gileMax ?? ''}"></label>
    <button class="btn big" id="o-go">C'est parti 🔥</button>
  </div>`;
}
function bindOnboarding() {
  document.getElementById('o-go').onclick = () => {
    const p = S.profile;
    p.prenom = document.getElementById('o-prenom').value.trim() || 'Val';
    p.concoursDate = document.getElementById('o-date').value || p.concoursDate;
    p.voie = document.getElementById('o-voie').value;
    p.seances = +document.getElementById('o-seances').value;
    p.piscine = +document.getElementById('o-piscine').value;
    const g = parseFloat(document.getElementById('o-gile').value); p.gileMax = isNaN(g) ? null : g;
    p.startDate = todayIso();
    S.onboarded = true; S.weeks = {};
    currentWeek(); setTarget(p.seances);
    STORE.save(); go('accueil');
  };
}

// ======================================================================
// ACCUEIL
// ======================================================================
routes.accueil = () => {
  const pi = plan(); const w = currentWeek(); const ph = E.PHASES[pi.phase];
  const doneTypes = w.done.map((d) => d.type);
  const left = E.remaining(w.plan, doneTypes);
  const next = E.pickToday(w.plan, doneTypes, lastType());
  const hasTests = S.perfs.leger.length && S.perfs.nage.length;
  const lastL = S.perfs.leger.at(-1), lastP = S.perfs.ppa.at(-1), lastN = S.perfs.nage.at(-1);
  let noteCard = '';
  if (lastL && lastP) {
    const nl = E.legerNote(lastL.palier, lastL.sec).note; const n = E.noteSport(lastP.score, nl);
    noteCard = `<div class="card ${n < 8 ? 'alert' : ''}"><div class="row"><div><div class="label">Note sport estimée</div><div class="big-num">${String(n).replace('.', ',')}<small>/20</small></div></div><div class="right muted small">PPA ${lastP.score}/20<br>Léger ${nl}/20${lastN ? `<br>50 m ${secs(lastN.time)} s` : ''}</div></div>${n < 8 ? '<p class="warn">⚠️ Sous 8/20 : éliminatoire. On met le paquet.</p>' : ''}</div>`;
  }
  const swimDone = w.swim.length;
  return `
  <header class="hero">
    <div class="hero-top"><img src="icons/icon-96.png" alt=""><div><div class="muted small">Salut ${esc(S.profile.prenom)}</div><h1>J-${pi.daysLeft}</h1></div></div>
    <div class="phase"><span class="chip">${ph.nom}</span>${pi.deload ? '<span class="chip soft">Semaine allégée</span>' : ''}<span class="muted small">Semaine ${pi.weekIndex}/${pi.totalWeeks}</span></div>
    <p class="muted small">${ph.desc}${pi.deload ? ' Cette semaine, volume réduit pour récupérer et progresser.' : ''}</p>
  </header>

  ${!hasTests ? `<div class="card accent"><h3>🎯 Fais tes tests de départ</h3><p class="small">Pour caler le plan sur ton niveau : un Luc Léger, un 50 m chronométré et un PPA (même incomplet).</p><div class="btns"><a class="btn sm" href="#/bip">Luc Léger</a><a class="btn sm" href="#/nage">50 m</a><a class="btn sm" href="#/ppa">PPA</a></div></div>` : ''}

  <a class="btn big" href="#/seance/${next}">${E.ICONS[next]} Je vais à la salle aujourd'hui</a>
  <p class="center muted small">Séance proposée : <b>${E.TITLES[next]}</b>${!left.length ? ' (bonus, ta semaine est bouclée 💪)' : ''}</p>

  <div class="card">
    <div class="row"><h3>Cette semaine</h3>
      <div class="stepper"><button onclick="A.target(-1)">−</button><span>${w.target} séances</span><button onclick="A.target(1)">+</button></div>
    </div>
    <ul class="plan">${planList(w)}</ul>
    ${w.carry && w.carry.length ? `<p class="hint">Séances ratées la semaine dernière remontées en priorité.</p>` : ''}
  </div>

  ${S.profile.piscine ? `<div class="card"><div class="row"><h3>🏊 Piscine</h3><span class="muted">${swimDone}/${S.profile.piscine}</span></div>
    <div class="dots">${Array.from({ length: S.profile.piscine }, (_, i) => `<span class="dot ${i < swimDone ? 'on' : ''}"></span>`).join('')}</div>
    <a class="btn sec" href="#/seance/NAGE">Je vais à la piscine</a></div>` : ''}

  ${noteCard}

  <div class="grid2">
    <a class="tile" href="#/tete"><span>🧮</span>Révisions</a>
    <a class="tile" href="#/entretien"><span>🎤</span>Entretien</a>
    <a class="tile" href="#/mental"><span>🧠</span>Mental</a>
    <a class="tile" href="#/admin"><span>📋</span>Checklist</a>
  </div>
  <a class="item" href="#/tuto"><span>🎬</span><div><b>Voir le tuto vidéo</b><small>Comment marche l'appli, en 6 min</small></div></a>`;
};
function planList(w) {
  const done = w.done.slice();
  return w.plan.map((t) => {
    const i = done.findIndex((d) => d.type === t); const d = i >= 0 ? done.splice(i, 1)[0] : null;
    return `<li class="${d ? 'done' : ''}"><a href="#/seance/${t}"><span class="ic">${E.ICONS[t]}</span>${E.TITLES[t]}${d ? `<span class="tag">✓ ${fmtDate(d.date)}</span>` : ''}</a></li>`;
  }).join('');
}

// ======================================================================
// SÉANCE
// ======================================================================
let seanceState = {};
routes.seance = (type = 'PPA') => {
  const pi = plan();
  const ses = E.buildSession(type, { phase: pi.phase, deload: pi.deload, adj: S.adj[type] || 0, gileMax: S.profile.gileMax });
  if (seanceState.type !== type) seanceState = { type, sets: {} };
  const types = ['PPA', 'CARDIO', 'FORCE', 'HAUT', 'FRACTION', 'CIRCUIT', 'MOBILITE', 'NAGE'];
  return `
  <div class="topbar"><a href="#/accueil" class="back">‹</a><h2>${ses.icon} ${ses.titre}</h2></div>
  <div class="card"><p>${esc(ses.focus)}</p><p class="muted small">≈ ${ses.duree} min · Phase ${E.PHASES[pi.phase].nom}${ses.deload ? ' · allégée' : ''}${S.adj[type] ? ` · niveau ${S.adj[type] > 0 ? '+' : ''}${S.adj[type]}` : ''}</p>
    <label class="small">Changer de séance <select onchange="go('seance/'+this.value)">${types.map((t) => `<option value="${t}" ${t === type ? 'selected' : ''}>${E.TITLES[t]}</option>`).join('')}</select></label>
  </div>
  ${type !== 'NAGE' ? `<a class="item" href="#/exo/bases"><span>🆕</span><div><b>Nouveau en salle ?</b><small>Séries, répétitions, choisir sa charge : les bases en 2 min</small></div></a>` : ''}
  ${type !== 'MOBILITE' ? `<details class="card"><summary>🔥 Échauffement (8 min)</summary><ul class="list">${DATA.ECHAUFFEMENT.map((x) => `<li>${esc(x)}${howBtns(x)}</li>`).join('')}</ul></details>` : ''}
  <div class="exos">${ses.exercices.map((x, i) => {
    const n = seanceState.sets[i] || 0;
    return `<div class="exo ${n >= x.sets ? 'ok' : ''}">
      <div class="exo-h"><b>${esc(x.nom)}</b><span class="muted small">${x.sets > 1 ? `${x.sets} séries` : ''}${x.repos && x.repos !== '—' ? ` · repos ${x.repos}` : ''}</span></div>
      ${x.detail ? `<p class="small">${esc(x.detail)}</p>` : ''}
      ${howBtns(x.nom, type)}
      <div class="sets">${Array.from({ length: x.sets }, (_, k) => `<button class="set ${k < n ? 'on' : ''}" onclick="A.set(${i},${k + 1})">${k + 1}</button>`).join('')}
      ${x.repos && x.repos !== '—' ? `<button class="set rest" onclick="A.rest('${x.repos}')">⏱</button>` : ''}</div>
    </div>`;
  }).join('')}</div>
  <div id="rest" class="rest-bar hidden"></div>
  <div class="card"><h3>Séance terminée ?</h3><p class="small muted">Ton ressenti ajuste le niveau des prochaines séances de ce type.</p>
    <div class="btns"><button class="btn sm sec" onclick="A.finish('${type}','facile')">😎 Facile</button><button class="btn sm sec" onclick="A.finish('${type}','ok')">👍 Bien</button><button class="btn sm sec" onclick="A.finish('${type}','dur')">🥵 Très dur</button></div>
  </div>`;
};

// ======================================================================
// OUTILS
// ======================================================================
routes.outils = () => `
  <h1 class="title">Outils</h1>
  <a class="item" href="#/bip"><span>📢</span><div><b>Bip Luc Léger</b><small>Bande sonore, paliers, navettes de 20 m</small></div></a>
  <a class="item" href="#/ppa"><span>🎒</span><div><b>Chrono PPA</b><small>Les 6 étapes, 4 min, score sur 20</small></div></a>
  <a class="item" href="#/nage"><span>🏊</span><div><b>Chrono 50 m</b><small>Objectif sous 50 s (éliminatoire)</small></div></a>
  <a class="item" href="#/simu"><span>🧮</span><div><b>Simulateur de note</b><small>PPA + Luc Léger, seuil de 8/20</small></div></a>
  <a class="item" href="#/jourj"><span>🚒</span><div><b>Simulation jour J</b><small>Les 3 épreuves avec 1 h de pause</small></div></a>`;

// ---------- Bip Luc Léger ----------
const Bip = (() => {
  let ctx = null, running = false, t0 = 0, startPalier = 1, sched = [], raf = null, onTick = null, lastShuttle = 0;
  function audio() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  function beep(at, freq = 880, dur = 0.12) { const c = audio(); const o = c.createOscillator(); const g = c.createGain(); o.frequency.value = freq; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.6, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + dur); o.start(at); o.stop(at + dur + 0.02); }
  // Programme : chaque palier dure 60 s ; navettes de 20 m à la vitesse du palier
  function buildSchedule(p0) {
    const ev = []; let t = 0;
    for (let p = p0; p <= 21; p++) {
      const v = DATA.legerSpeed(p) / 3.6; const dt = 20 / v; let n = 0; let tp = 0;
      ev.push({ t, p, n: 0, change: true });
      while (tp + dt <= 60 + 1e-6) { tp += dt; n++; ev.push({ t: t + tp, p, n, change: false }); }
      t += 60;
    }
    return ev;
  }
  function start(p0, tick) {
    const c = audio(); startPalier = p0; onTick = tick; sched = buildSchedule(p0); running = true; t0 = c.currentTime + 3; lastShuttle = 0;
    // décompte 3-2-1
    [0, 1, 2].forEach((k) => beep(c.currentTime + k, 600, 0.1));
    sched.forEach((e) => { e.queued = false; });
    loop();
  }
  function loop() {
    if (!running) return; const c = audio(); const now = c.currentTime;
    for (const e of sched) { if (!e.queued && t0 + e.t < now + 1.5) { e.queued = true; if (e.change && e.p !== startPalier) { beep(t0 + e.t, 1200, 0.1); beep(t0 + e.t + 0.18, 1200, 0.1); beep(t0 + e.t + 0.36, 1200, 0.1); } else beep(t0 + e.t, 880, 0.15); } }
    const el = now - t0;
    if (onTick) onTick(el);
    raf = requestAnimationFrame(loop);
  }
  function stop(silent) { running = false; cancelAnimationFrame(raf); if (ctx && silent) { try { ctx.close(); } catch (e) {} ctx = null; } }
  function state(el) {
    if (el < 0) return { countdown: Math.ceil(-el) };
    const pIdx = Math.floor(el / 60); const p = startPalier + pIdx; const inP = el - pIdx * 60; const v = DATA.legerSpeed(p); const dt = 20 / (v / 3.6);
    const total = sched.filter((e) => !e.change && e.t <= el).length;
    return { palier: p, sec: Math.floor(inP), vitesse: v, navette: Math.floor(inP / dt) + 1, navettes: Math.floor(60 / dt), total, nextIn: dt - (inP % dt) };
  }
  return { start, stop, state, isRunning: () => running };
})();

routes.bip = () => {
  after = () => {};
  return `
  <div class="topbar"><a href="#/outils" class="back">‹</a><h2>📢 Bip Luc Léger</h2></div>
  <div class="card center" id="bip-box">
    <div class="label">Palier</div><div class="giant" id="b-p">—</div>
    <div class="row3"><div><div class="label">Vitesse</div><b id="b-v">—</b></div><div><div class="label">Navette</div><b id="b-n">—</b></div><div><div class="label">Temps palier</div><b id="b-s">—</b></div></div>
    <div class="bar"><i id="b-bar"></i></div>
  </div>
  <div class="card">
    <label>Démarrer au palier <select id="b-start">${Array.from({ length: 14 }, (_, i) => `<option ${i === 0 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label>
    <p class="hint">Test complet : palier 1. Entraînement par blocs : démarre directement au palier visé. À faire dehors sur 20 m (parking, stade), pas en salle. Coupe le mode silencieux de l'iPhone, monte le son et pose le téléphone à une extrémité.</p>
    <div class="btns"><button class="btn" id="b-go" onclick="A.bipStart()">▶ Démarrer</button><button class="btn sec hidden" id="b-stop" onclick="A.bipStop()">■ Je m'arrête</button></div>
  </div>
  <div class="card small"><b>Règles du concours :</b> navettes de 20 m, être en bout de piste au bip, franchir la ligne d'au moins un pied. Le test s'arrête quand tu ne suis plus le rythme. <b>Objectif :</b> palier 11 = 10/20, palier 13 = 16/20, palier 14 = 20/20.</div>`;
};

// ---------- Chrono PPA ----------
let ppa = null;
routes.ppa = () => {
  const charge = E.gileNote(22, S.profile.gileMax);
  return `
  <div class="topbar"><a href="#/outils" class="back">‹</a><h2>🎒 Chrono PPA</h2></div>
  <div class="card center"><div class="giant" id="p-t">4:00</div><div class="muted small">temps restant</div><div class="big-num" id="p-score">0<small>/20</small></div></div>
  <div id="p-steps">${DATA.PPA_STEPS.map((s) => `<div class="step" id="st-${s.n}"><div><b>${s.n}. ${esc(s.titre)}</b><p class="small muted">${esc(s.detail)}</p></div>${s.n < 6 ? `<button class="btn sm" onclick="A.ppaStep(${s.n})" id="sb-${s.n}" disabled>Validée</button>` : `<button class="btn sm" onclick="A.ppaDist()" id="sb-6" disabled>+1 distance</button>`}</div>`).join('')}</div>
  <div class="card"><p class="small">${esc(charge)} Charge réglementaire : 22 kg sur dossard d'ARI, gants et genouillères interdits. En salle Basic-Fit : box ou step pour le banc et les marches, poulie basse pour la traction, bear crawl pour le tunnel, haltères pour les charges.</p>
    <div class="btns"><button class="btn" id="p-go" onclick="A.ppaStart()">▶ Départ</button><button class="btn sec hidden" id="p-stop" onclick="A.ppaEnd()">■ Terminer</button></div></div>`;
};

// ---------- Chrono natation ----------
let nage = null;
routes.nage = () => `
  <div class="topbar"><a href="#/outils" class="back">‹</a><h2>🏊 Chrono 50 m</h2></div>
  <div class="card center"><div class="giant" id="n-t">0,0</div><div class="muted small">secondes · limite 50 s</div></div>
  <div class="btns col"><button class="btn big" id="n-go" onclick="A.nageToggle()">▶ Départ</button></div>
  <div class="card"><label>Ou saisis un temps (s)<input id="n-manual" type="number" inputmode="decimal" placeholder="ex. 41,5"></label><button class="btn sm sec" onclick="A.nageManual()">Enregistrer</button></div>
  <div class="card small">50 m nage libre sans arrêt, départ plongé ou sauté. Slip de bain obligatoire (pas de short ni combinaison), bonnet seul autorisé. Au virage en bassin de 25 m, une partie du corps doit toucher le mur.</div>
  ${S.perfs.nage.length ? `<div class="card"><h3>Derniers temps</h3>${S.perfs.nage.slice(-5).reverse().map((n) => `<div class="row"><span>${fmtDate(n.date)}</span><b class="${n.time <= 50 ? 'good' : 'bad'}">${secs(n.time)} s</b></div>`).join('')}</div>` : ''}`;

// ---------- Simulateur ----------
routes.simu = () => {
  const lp = S.perfs.ppa.at(-1), ll = S.perfs.leger.at(-1);
  after = () => A.simu();
  return `
  <div class="topbar"><a href="#/outils" class="back">‹</a><h2>🧮 Simulateur de note</h2></div>
  <div class="card">
    <label>Score PPA (/20)<input id="s-ppa" type="number" min="0" max="20" value="${lp ? lp.score : 14}" oninput="A.simu()"></label>
    <div class="row2"><label>Palier Luc Léger<input id="s-pal" type="number" min="1" max="21" value="${ll ? ll.palier : 10}" oninput="A.simu()"></label>
    <label>+ secondes<select id="s-sec" onchange="A.simu()">${[0, 15, 30, 45].map((s) => `<option ${ll && ll.sec >= s && ll.sec < s + 15 ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
  </div>
  <div class="card center" id="s-res"></div>
  <div class="card small"><b>Barème Luc Léger hommes</b> (lignes officielles) : palier 10 = 8/20, palier 11 = 10/20, palier 12 + 30 s = 14/20, palier 13 = 16/20, palier 14 = 20/20. Les notes entre ces lignes sont des estimations.<br><br>Note sport = moyenne PPA et Luc Léger, coefficient 4. <b>Moyenne sous 8/20 : éliminatoire.</b> Natation non notée mais éliminatoire au-delà de 50 s.</div>`;
};

// ---------- Jour J ----------
let jj = null;
routes.jourj = () => `
  <div class="topbar"><a href="#/outils" class="back">‹</a><h2>🚒 Simulation jour J</h2></div>
  <div class="card small">Le jour du concours : 3 épreuves dans cet ordre, un seul essai chacune, au moins 1 h de pause entre deux. Fais une simulation complète 2 ou 3 fois dans la phase spécifique, pas plus.</div>
  ${[['1', '🏊 Natation 50 m', 'nage'], ['P1', '⏸ Pause 1 h', null], ['2', '🎒 Parcours professionnel adapté', 'ppa'], ['P2', '⏸ Pause 1 h', null], ['3', '📢 Luc Léger', 'bip']].map(([k, t, r]) => `
    <div class="step"><div><b>${t}</b>${r ? '' : `<p class="small muted" id="jj-${k}">60:00</p>`}</div>${r ? `<a class="btn sm" href="#/${r}">Ouvrir</a>` : `<button class="btn sm sec" onclick="A.jjPause('${k}')">Lancer</button>`}</div>`).join('')}
  <div class="card"><h3>Pendant les pauses</h3><ul class="list small">${DATA.ROUTINE_PRE_EPREUVE.slice(4).map((x) => `<li>${esc(x)}</li>`).join('')}<li>Reste au chaud, bois, grignote léger (banane, barre de céréales).</li></ul></div>`;

// ======================================================================
// PERFS
// ======================================================================
function chart(points, opts = {}) {
  if (points.length < 2) return '<p class="muted small center">Au moins 2 mesures pour voir la courbe.</p>';
  const W = 320, H = 140, P = 24; const ys = points.map((p) => p.y);
  let min = Math.min(...ys, opts.line ?? Infinity), max = Math.max(...ys, opts.line ?? -Infinity); if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.15; min -= pad; max += pad;
  const X = (i) => P + (i * (W - 2 * P)) / (points.length - 1); const Y = (v) => H - P - ((v - min) * (H - 2 * P)) / (max - min);
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">
    ${opts.line != null ? `<line x1="${P}" x2="${W - P}" y1="${Y(opts.line)}" y2="${Y(opts.line)}" class="ref"/><text x="${W - P}" y="${Y(opts.line) - 4}" text-anchor="end" class="reft">${opts.lineLabel || ''}</text>` : ''}
    <path d="${d}" class="ln"/>${points.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.y)}" r="3.5" class="pt"/>`).join('')}
    <text x="${P}" y="${H - 6}" class="ax">${fmtDate(points[0].date)}</text><text x="${W - P}" y="${H - 6}" text-anchor="end" class="ax">${fmtDate(points.at(-1).date)}</text>
  </svg>`;
}
routes.perfs = () => {
  const L = S.perfs.leger, N = S.perfs.nage, P = S.perfs.ppa;
  const lastL = L.at(-1), lastN = N.at(-1), lastP = P.at(-1);
  const hist = S.history.slice(-8).reverse();
  return `
  <h1 class="title">Perfs</h1>
  <div class="card"><div class="row"><h3>📢 Luc Léger</h3><b>${lastL ? `Palier ${lastL.palier}${lastL.sec ? ` + ${lastL.sec} s` : ''} · ${E.legerNote(lastL.palier, lastL.sec).note}/20` : '—'}</b></div>
    ${chart(L.map((x) => ({ date: x.date, y: (x.palier - 1) + x.sec / 60 + 1 })), { line: 11, lineLabel: 'palier 11 = 10/20' })}
    <div class="row2"><input id="pl-p" type="number" placeholder="Palier" inputmode="numeric"><select id="pl-s">${[0, 15, 30, 45].map((s) => `<option value="${s}">+${s} s</option>`).join('')}</select><button class="btn sm" onclick="A.addLeger()">+</button></div></div>
  <div class="card"><div class="row"><h3>🏊 50 m</h3><b class="${lastN && lastN.time <= 50 ? 'good' : ''}">${lastN ? secs(lastN.time) + ' s' : '—'}</b></div>
    ${chart(N.map((x) => ({ date: x.date, y: x.time })), { line: 50, lineLabel: 'limite 50 s' })}
    <a class="btn sm sec" href="#/nage">Chrono / saisie</a></div>
  <div class="card"><div class="row"><h3>🎒 PPA</h3><b>${lastP ? lastP.score + '/20' : '—'}</b></div>
    ${chart(P.map((x) => ({ date: x.date, y: x.score })), { line: 8, lineLabel: '8/20' })}
    <div class="row2"><input id="pp-s" type="number" placeholder="Score /20" inputmode="numeric"><button class="btn sm" onclick="A.addPPA()">+</button></div></div>
  <div class="card"><h3>Dernières séances</h3>${hist.length ? hist.map((h) => `<div class="row small"><span>${E.ICONS[h.type]} ${E.TITLES[h.type]}</span><span class="muted">${fmtDate(h.date)} · ${{ facile: '😎', ok: '👍', dur: '🥵' }[h.fb] || ''}</span></div>`).join('') : '<p class="muted small">Aucune séance pour l\'instant.</p>'}
  <p class="muted small">Total : ${S.history.length} séances.</p></div>`;
};

// ======================================================================
// TÊTE : révisions, entretien, mental
// ======================================================================
routes.tete = (sub) => {
  const q = S.quiz; const pct = (o) => (o.total ? Math.round((o.ok / o.total) * 100) + ' %' : '—');
  return `
  <h1 class="title">La tête</h1>
  <p class="muted small">QCM d'admissibilité : 2 × 1 h, coefficient 1 chacun, moyenne sous 10/20 éliminatoire. Entretien : coefficient 4, autant que le sport.</p>
  <a class="item" href="#/quiz/maths"><span>🧮</span><div><b>QCM maths</b><small>Fractions, règle de trois, vitesses, surfaces, volumes, densité · réussite ${pct(q.maths)}</small></div></a>
  <a class="item" href="#/texte"><span>📖</span><div><b>Analyse de texte</b><small>Méthode + textes d'entraînement · réussite ${pct(q.texte)}</small></div></a>
  <a class="item" href="#/quiz/culture"><span>🚒</span><div><b>Culture sapeur-pompier</b><small>${S.profile.voie === 'spv' ? 'Base pour le QCM équipier et ' : 'Pour '}l'entretien · réussite ${pct(q.culture)}</small></div></a>
  <a class="item" href="#/entretien"><span>🎤</span><div><b>Entretien</b><small>Fiche individuelle, présentation de 5 min, questions du jury</small></div></a>
  <a class="item" href="#/mental"><span>🧠</span><div><b>Prépa mentale</b><small>Respiration, visualisation, routine, journal</small></div></a>
  ${S.profile.voie === 'spv' ? '<div class="card small">Voie SPV : le 2e QCM porte sur les activités et compétences de l\'équipier. Révise tes cours de formation initiale (SUAP, incendie, opérations diverses) en plus de la culture SP.</div>' : ''}`;
};

let quiz = null;
routes.quiz = (kind = 'maths', theme) => {
  if (!quiz || quiz.kind !== kind) quiz = { kind, theme: null, i: 0, ok: 0, n: 10, cur: null, answered: false, pool: null };
  if (kind === 'culture' && !quiz.pool) quiz.pool = DATA.CULTURE.map((x) => E.shuffleQ({ q: x.q, opts: x.r, e: x.e })).sort(() => Math.random() - 0.5);
  if (kind === 'culture') quiz.n = Math.min(10, quiz.pool.length);
  if (!quiz.cur) quiz.cur = kind === 'maths' ? E.mathsQuestion(quiz.theme) : quiz.pool[quiz.i];
  const c = quiz.cur;
  if (quiz.i >= quiz.n) {
    return `<div class="topbar"><a href="#/tete" class="back">‹</a><h2>Résultat</h2></div>
    <div class="card center"><div class="giant">${quiz.ok}/${quiz.n}</div><p>${quiz.ok >= 8 ? 'Excellent 🔥' : quiz.ok >= 5 ? 'Pas mal, continue.' : 'À retravailler, c\'est normal au début.'}</p>
    <button class="btn" onclick="A.quizRestart()">Nouvelle série</button></div>`;
  }
  return `
  <div class="topbar"><a href="#/tete" class="back">‹</a><h2>${kind === 'maths' ? '🧮 Maths' : '🚒 Culture SP'}</h2></div>
  ${kind === 'maths' ? `<label class="small">Thème <select onchange="A.quizTheme(this.value)"><option value="">Tous les thèmes</option>${E.MATHS_THEMES.map((t) => `<option ${t === quiz.theme ? 'selected' : ''}>${t}</option>`).join('')}</select></label>` : ''}
  <div class="progress"><i style="width:${(quiz.i / quiz.n) * 100}%"></i></div>
  <div class="card"><div class="muted small">Question ${quiz.i + 1}/${quiz.n}${c.theme ? ' · ' + c.theme : ''}</div><h3 class="q">${esc(c.q)}</h3>
    <div class="opts">${c.opts.map((o, k) => `<button class="opt ${quiz.answered ? (k === c.a ? 'right' : k === quiz.picked ? 'wrong' : '') : ''}" ${quiz.answered ? 'disabled' : ''} onclick="A.answer(${k})">${esc(o)}</button>`).join('')}</div>
    ${quiz.answered ? `<p class="expl">${esc(c.e)}</p><button class="btn" onclick="A.nextQ()">Suivante ›</button>` : ''}
  </div>`;
};

let texteState = null;
routes.texte = (idx) => {
  if (idx === undefined) return `
    <div class="topbar"><a href="#/tete" class="back">‹</a><h2>📖 Analyse de texte</h2></div>
    <div class="card"><h3>La méthode</h3><ol class="list small">${DATA.TEXTE_METHODE.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>
    ${DATA.TEXTES.map((t, i) => `<a class="item" href="#/texte/${i}"><span>📄</span><div><b>${esc(t.titre)}</b><small>${t.questions.length} questions</small></div></a>`).join('')}
    <p class="hint">Pour t'entraîner davantage : lis un article de presse par jour et résume-le en 3 phrases (idée principale, arguments, conclusion).</p>`;
  const t = DATA.TEXTES[+idx];
  if (!texteState || texteState.idx !== +idx) texteState = { idx: +idx, qs: t.questions.map((q) => E.shuffleQ({ q: q.q, opts: q.r })), ans: {} };
  const done = Object.keys(texteState.ans).length === texteState.qs.length;
  const ok = texteState.qs.filter((q, i) => texteState.ans[i] === q.a).length;
  return `
  <div class="topbar"><a href="#/texte" class="back">‹</a><h2>${esc(t.titre)}</h2></div>
  <div class="card texte">${esc(t.texte)}</div>
  ${texteState.qs.map((q, i) => { const a = texteState.ans[i]; return `<div class="card"><h3 class="q">${i + 1}. ${esc(q.q)}</h3><div class="opts">${q.opts.map((o, k) => `<button class="opt ${a !== undefined ? (k === q.a ? 'right' : k === a ? 'wrong' : '') : ''}" ${a !== undefined ? 'disabled' : ''} onclick="A.texteAns(${i},${k})">${esc(o)}</button>`).join('')}</div></div>`; }).join('')}
  ${done ? `<div class="card center"><div class="big-num">${ok}/${texteState.qs.length}</div></div>` : ''}`;
};

// ---------- Entretien ----------
let pres = null;
routes.entretien = () => {
  const f = S.fiche;
  const q = DATA.ENTRETIEN_QUESTIONS[Math.floor(Math.random() * DATA.ENTRETIEN_QUESTIONS.length)];
  return `
  <div class="topbar"><a href="#/tete" class="back">‹</a><h2>🎤 Entretien</h2></div>
  <div class="card small">15 min devant le jury, dont 5 min max de présentation. Le jury part de ta fiche individuelle et évalue ta personnalité, ta motivation, ta capacité à être caporal et ta connaissance de l'environnement pro.</div>
  <div class="card center"><h3>Chrono présentation</h3><div class="giant" id="pr-t">5:00</div><div class="btns"><button class="btn" id="pr-go" onclick="A.presToggle()">▶ Je me lance</button></div><p class="hint">Vise 4 min 30. Au-delà de 5 min, le jury te coupe.</p></div>
  <div class="card"><h3>Question au hasard</h3><p class="q" id="eq">${esc(q)}</p><button class="btn sm sec" onclick="A.newQ()">Autre question</button>
    <p class="hint">Réponds à voix haute, en 1 à 2 min, avec un exemple concret.</p></div>
  <div class="card"><h3>Ma fiche individuelle</h3>${DATA.FICHE_CHAMPS.map((c) => `<label>${esc(c.label)}<textarea data-f="${c.id}" placeholder="${esc(c.ph)}" oninput="A.fiche(this)">${esc(f[c.id] || '')}</textarea></label>`).join('')}<p class="hint">Enregistré automatiquement.</p></div>
  <details class="card"><summary>Toutes les questions (${DATA.ENTRETIEN_QUESTIONS.length})</summary><ol class="list small">${DATA.ENTRETIEN_QUESTIONS.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details>
  <details class="card"><summary>Conseils</summary><ul class="list small">${DATA.ENTRETIEN_CONSEILS.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>
  <details class="card"><summary>À connaître sur le SDIS de l'Ain</summary><p class="small">Renseigne-toi (site du SDIS 01, CIS de Trévoux) et note-le dans ta fiche : nombre de centres et de pompiers, organisation en groupements, directeur, nombre d'interventions par an, risques du département (Rhône et Saône, autoroutes A40/A42/A6 à proximité, centrale du Bugey, zones de montagne, industries).</p></details>`;
};

// ---------- Mental ----------
let breath = null;
routes.mental = () => {
  const J = S.journal.slice(-5).reverse();
  return `
  <div class="topbar"><a href="#/tete" class="back">‹</a><h2>🧠 Prépa mentale</h2></div>
  <div class="card center"><h3>Respiration carrée</h3><div class="breath" id="br"><span id="br-t">Prêt</span></div><button class="btn sm" id="br-go" onclick="A.breath()">▶ 2 minutes</button><p class="hint">4 s inspire · 4 s bloque · 4 s expire · 4 s bloque. Avant une épreuve ou pour te calmer.</p></div>
  <details class="card"><summary>🎬 Visualisation du jour J (5 min)</summary><ol class="list small">${DATA.VISUALISATION.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="hint">À faire 2 fois par semaine, et la veille du concours.</p></details>
  <details class="card"><summary>🧭 Routine avant épreuve</summary><ul class="list small">${DATA.ROUTINE_PRE_EPREUVE.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>
  <div class="card"><h3>📓 Journal de bord</h3>
    <div class="mood">${['😫', '😕', '😐', '🙂', '💪'].map((m, i) => `<button onclick="A.mood(${i + 1})" id="md-${i + 1}">${m}</button>`).join('')}</div>
    <textarea id="jr" placeholder="Comment tu te sens ? Une victoire du jour ? Ce qui coince ?"></textarea>
    <button class="btn sm" onclick="A.journal()">Enregistrer</button>
    ${J.map((j) => `<div class="jr"><span>${['', '😫', '😕', '😐', '🙂', '💪'][j.mood] || ''} ${fmtDate(j.date)}</span><p class="small">${esc(j.txt)}</p></div>`).join('')}
  </div>`;
};

// ======================================================================
// PLUS
// ======================================================================
routes.plus = () => `
  <h1 class="title">Plus</h1>
  <a class="item" href="#/tuto"><span>🎬</span><div><b>Voir le tuto vidéo</b><small>Comment marche l'appli, en 6 min</small></div></a>
  <a class="item" href="#/exos"><span>📖</span><div><b>Exercices expliqués</b><small>Chaque mouvement animé, réglages, erreurs à éviter</small></div></a>
  <a class="item" href="#/admin"><span>📋</span><div><b>Checklist admin</b><small>Voie SPV, inscription, documents, jour J</small></div></a>
  <a class="item" href="#/recup"><span>🩹</span><div><b>Récup & prévention</b><small>Échauffement, mobilité, conseils</small></div></a>
  <a class="item" href="#/reglages"><span>⚙️</span><div><b>Réglages</b><small>Concours, gilet, piscine, rappels, synchro</small></div></a>`;

// ======================================================================
// FICHES EXERCICES
// ======================================================================
function howBtns(nom, type) {
  const ids = FICHES.match(nom, type);
  if (!ids.length) return '';
  const lab = ids.length === 1 ? '📖 Comment faire ?' : null;
  return `<div class="how">${ids.map((id) => `<a class="howbtn" href="#/exo/${id}">${lab || '📖 ' + esc(shortName(id))}</a>`).join('')}</div>`;
}
function shortName(id) { return FICHES.F[id].nom.replace(/ \(.*\)$/, '').replace(/ aux haltères.*| à la barre| avec un kettlebell| à la poulie basse.*/i, ''); }
function back() { if (history.length > 1) history.back(); else go('exos'); }

routes.exos = () => `
  <div class="topbar"><a href="#/plus" class="back">‹</a><h2>📖 Exercices expliqués</h2></div>
  <a class="item" href="#/exo/bases"><span>🆕</span><div><b>Les bases de la salle</b><small>Vocabulaire, choisir sa charge, règles d'or</small></div></a>
  ${FICHES.GROUPES.map(([g, ids]) => `<div class="card"><h3>${esc(g)}</h3>${ids.map((id) => `<a class="exo-link" href="#/exo/${id}"><span>${esc(FICHES.F[id].nom)}</span><span class="muted">›</span></a>`).join('')}</div>`).join('')}`;

routes.exo = (id) => {
  if (id === 'bases') {
    const B = FICHES.BASES;
    return `
  <div class="topbar"><a href="javascript:back()" class="back">‹</a><h2>🆕 Les bases</h2></div>
  <div class="card"><h3>Le vocabulaire</h3><dl class="lex">${B.lexique.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
  <div class="card"><h3>Les règles d'or</h3><ul class="list small">${B.regles.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <a class="btn sec" href="#/exos" style="width:100%">Voir tous les exercices</a>`;
  }
  const f = FICHES.F[id];
  if (!f) return routes.exos();
  const sec = (titre, arr, cls = 'list') => arr && arr.length ? `<div class="card"><h3>${titre}</h3><${cls === 'ol' ? 'ol' : 'ul'} class="list small">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</${cls === 'ol' ? 'ol' : 'ul'}></div>` : '';
  after = () => FIG.play(document.getElementById('fig'), f);
  return `
  <div class="topbar"><a href="javascript:back()" class="back">‹</a><h2>${esc(f.nom)}</h2></div>
  <div class="figbox"><div id="fig"></div><p class="hint center">${f.poses.length > 1 ? 'Le mouvement en boucle · touche pour mettre en pause' : 'La bonne position'}</p></div>
  <div class="card"><p class="small"><b>📍 Où :</b> ${esc(f.ou)}</p><p class="small"><b>💪 Travaille :</b> ${esc(f.muscles)}</p></div>
  ${sec('⚙️ Mise en place', f.reglage, 'ol')}
  ${sec('▶️ Le mouvement', f.etapes, 'ol')}
  ${sec('✅ Points clés', f.cles)}
  ${sec('❌ Erreurs fréquentes', f.erreurs)}
  <div class="card"><p class="small"><b>🌬️ Respiration :</b> ${esc(f.souffle)}</p><p class="small"><b>⚖️ Quelle charge :</b> ${esc(f.charge)}</p>
  ${f.facile && f.facile !== '—' ? `<p class="small"><b>🟢 Trop dur ?</b> ${esc(f.facile)}</p>` : ''}${f.dur && f.dur !== '—' ? `<p class="small"><b>🔴 Trop facile ?</b> ${esc(f.dur)}</p>` : ''}</div>
  <p class="hint">Un doute sur une machine ? Demande à un coach du club de te montrer le réglage la première fois.</p>`;
};

routes.tuto = () => `
  <div class="topbar"><a href="#/plus" class="back">‹</a><h2>🎬 Tuto vidéo</h2></div>
  <video src="tuto.mp4" controls playsinline preload="metadata" poster="icons/icon-512.png" style="width:100%;border-radius:16px;background:#000;margin-top:8px"></video>
  <p class="hint">Mets pause pour lire les sous-titres tranquillement.</p>`;

routes.admin = () => {
  const groups = [...new Set(DATA.CHECKLIST.map((c) => c.groupe))];
  const n = DATA.CHECKLIST.filter((c) => S.checklist[c.id]).length;
  return `
  <div class="topbar"><a href="#/plus" class="back">‹</a><h2>📋 Checklist</h2></div>
  <div class="progress"><i style="width:${(n / DATA.CHECKLIST.length) * 100}%"></i></div><p class="muted small">${n}/${DATA.CHECKLIST.length} fait</p>
  ${groups.map((g) => `<div class="card"><h3>${esc(g)}</h3>${DATA.CHECKLIST.filter((c) => c.groupe === g).map((c) => `<label class="check"><input type="checkbox" ${S.checklist[c.id] ? 'checked' : ''} onchange="A.check('${c.id}',this.checked)"><span>${esc(c.txt)}</span></label>`).join('')}</div>`).join('')}
  <p class="hint">Les dates et l'organisateur 2027 sont à confirmer dès la publication de l'arrêté d'ouverture.</p>`;
};

routes.recup = () => `
  <div class="topbar"><a href="#/plus" class="back">‹</a><h2>🩹 Récup & prévention</h2></div>
  <div class="card"><h3>Échauffement type</h3><ol class="list small">${DATA.ECHAUFFEMENT.map((x) => `<li>${esc(x)}${howBtns(x)}</li>`).join('')}</ol></div>
  <div class="card"><h3>Routine mobilité</h3><ol class="list small">${DATA.MOBILITE.map((x) => `<li>${esc(x)}${howBtns(x)}</li>`).join('')}</ol><a class="btn sm sec" href="#/seance/MOBILITE">Lancer comme séance</a></div>
  <div class="card"><h3>Conseils</h3><ul class="list small">${DATA.CONSEILS_RECUP.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

routes.reglages = () => {
  const p = S.profile; const fb = STORE.fb();
  const sync = !STORE.firebaseConfigured() ? '<p class="small muted">Synchro non configurée : les données restent sur ce téléphone. Pense à exporter une sauvegarde de temps en temps.</p>'
    : fb.user ? `<p class="small">Connecté : <b>${esc(fb.user.email)}</b> · sauvegarde automatique ☁️</p><button class="btn sm sec" onclick="A.logout()">Se déconnecter</button>`
      : `<p class="small muted">Connecte-toi pour sauvegarder en ligne et retrouver tes données si tu changes de téléphone.</p><input id="lg-e" type="email" placeholder="E-mail" autocomplete="email"><input id="lg-p" type="password" placeholder="Mot de passe (6 caractères min.)" autocomplete="current-password"><div class="btns"><button class="btn sm" onclick="A.login(false)">Connexion</button><button class="btn sm sec" onclick="A.login(true)">Créer le compte</button></div>`;
  return `
  <div class="topbar"><a href="#/plus" class="back">‹</a><h2>⚙️ Réglages</h2></div>
  <div class="card">
    <label>Prénom<input id="r-prenom" value="${esc(p.prenom)}"></label>
    <label>Date du concours (1re épreuve)<input id="r-date" type="date" value="${esc(p.concoursDate)}"></label>
    <label>Voie<select id="r-voie"><option value="externe">Concours externe</option><option value="spv" ${p.voie === 'spv' ? 'selected' : ''}>Concours réservé aux SPV</option></select></label>
    <label>Poids max du gilet (kg)<input id="r-gile" type="number" inputmode="decimal" value="${p.gileMax ?? ''}" placeholder="inconnu"></label>
    <label>Séances de piscine par semaine<select id="r-pisc">${[0, 1, 2, 3].map((n) => `<option ${n === p.piscine ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <button class="btn" onclick="A.saveSettings()">Enregistrer</button>
  </div>
  <div class="card"><h3>🔔 Rappels</h3><p class="small muted">Ajoute un rappel récurrent dans le calendrier de ton iPhone (il sonnera même appli fermée).</p>
    <label>Heure<input id="r-h" type="time" value="${esc(p.rappelHeure)}"></label>
    <label>Jours</label><div class="days">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => `<label class="day"><input type="checkbox" value="${['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'][i]}" ${[0, 2, 4].includes(i) ? 'checked' : ''}><span>${d}</span></label>`).join('')}</div>
    <button class="btn sm" onclick="A.ics()">Ajouter au calendrier</button></div>
  <div class="card"><h3>☁️ Synchro</h3>${sync}</div>
  <div class="card"><h3>💾 Sauvegarde</h3><div class="btns"><button class="btn sm sec" onclick="A.export()">Exporter</button><label class="btn sm sec">Importer<input type="file" accept=".json" hidden onchange="A.import(this)"></label></div>
    <button class="btn sm danger" onclick="A.reset()">Tout réinitialiser</button></div>
  <p class="center muted small">Objectif 18 · V1</p>`;
};

// ======================================================================
// ACTIONS
// ======================================================================
const A = {
  target(d) { const w = currentWeek(); const n = Math.min(7, Math.max(3, w.target + d)); if (n !== w.target) { setTarget(n); render(); } },
  set(i, k) { seanceState.sets[i] = seanceState.sets[i] === k ? k - 1 : k; vibrate(15); render(); },
  rest(txt) {
    const m = txt.match(/(\d+)\s*min(?:\s*(\d+))?/); const s = txt.match(/^(\d+)\s*s/);
    let sec = m ? (+m[1]) * 60 + (+(m[2] || 0)) : s ? +s[1] : 60;
    const bar = document.getElementById('rest'); bar.classList.remove('hidden');
    const end = Date.now() + sec * 1000; stopTimers();
    const tick = () => { const left = (end - Date.now()) / 1000; if (left <= 0) { bar.innerHTML = '✅ Repos terminé, c\'est reparti !'; vibrate([200, 100, 200]); stopTimers(); setTimeout(() => bar.classList.add('hidden'), 2500); return; } bar.innerHTML = `⏱ Repos ${mmss(left)} <button onclick="stopTimers();document.getElementById('rest').classList.add('hidden')">✕</button>`; };
    tick(); every(250, tick);
  },
  finish(type, fbk) {
    const pi = plan(); const w = currentWeek(); const d = todayIso();
    if (type === 'NAGE') w.swim.push(d); else w.done.push({ type, date: d, fb: fbk });
    S.history.push({ date: d, type, phase: pi.phase, fb: fbk, deload: pi.deload });
    // ajustement : 2 "facile" d'affilée → +1 ; "très dur" → -1
    const same = S.history.filter((h) => h.type === type).slice(-2);
    const cur = S.adj[type] || 0;
    if (fbk === 'dur') S.adj[type] = Math.max(-2, cur - 1);
    else if (fbk === 'facile' && same.length === 2 && same.every((h) => h.fb === 'facile')) S.adj[type] = Math.min(2, cur + 1);
    seanceState = {}; STORE.save(); toast('Séance enregistrée 💪'); go('accueil');
  },
  // Bip
  bipStart() {
    const p0 = +document.getElementById('b-start').value; keepAwake();
    document.getElementById('b-go').classList.add('hidden'); document.getElementById('b-stop').classList.remove('hidden');
    let lastP = 0;
    Bip.start(p0, (el) => {
      const s = Bip.state(el);
      if (s.countdown) { document.getElementById('b-p').textContent = s.countdown; return; }
      if (s.palier !== lastP) { lastP = s.palier; vibrate([100, 50, 100]); }
      document.getElementById('b-p').textContent = s.palier;
      document.getElementById('b-v').textContent = String(s.vitesse).replace('.', ',') + ' km/h';
      document.getElementById('b-n').textContent = `${s.navette}/${s.navettes}`;
      document.getElementById('b-s').textContent = s.sec + ' s';
      document.getElementById('b-bar').style.width = (s.sec / 60) * 100 + '%';
      A._bip = s;
    });
  },
  bipStop() {
    Bip.stop(true); releaseWake(); const s = A._bip; A._bip = null;
    document.getElementById('b-go').classList.remove('hidden'); document.getElementById('b-stop').classList.add('hidden');
    if (!s || !s.palier) return;
    const sec = Math.floor(s.sec / 15) * 15; const startP = +document.getElementById('b-start').value;
    if (startP !== 1) { toast(`Bloc arrêté au palier ${s.palier}`); return; }
    const n = E.legerNote(s.palier, sec);
    if (confirm(`Palier ${s.palier}${sec ? ' + ' + sec + ' s' : ''} → ${n.note}/20${n.officiel ? '' : ' (estimation)'}.\nEnregistrer ce test ?`)) { S.perfs.leger.push({ date: todayIso(), palier: s.palier, sec }); STORE.save(); toast('Test enregistré'); go('perfs'); }
  },
  // PPA
  ppaStart() {
    keepAwake(); ppa = { t0: Date.now(), step: 1, dist: 0, done: false };
    document.getElementById('p-go').classList.add('hidden'); document.getElementById('p-stop').classList.remove('hidden');
    A._ppaUI(); stopTimersKeep(); every(200, () => { const left = 240 - (Date.now() - ppa.t0) / 1000; document.getElementById('p-t').textContent = mmss(left); if (left <= 0) A.ppaEnd(); });
  },
  _ppaUI() {
    for (let n = 1; n <= 6; n++) { const b = document.getElementById('sb-' + n); const st = document.getElementById('st-' + n); b.disabled = !(ppa && !ppa.done && n === Math.min(ppa.step, 6)); st.classList.toggle('ok', ppa && n < ppa.step); st.classList.toggle('cur', ppa && n === ppa.step); }
    document.getElementById('p-score').innerHTML = `${E.ppaNote(ppa.step - 1, ppa.dist)}<small>/20</small>`;
    if (ppa.step === 6) document.getElementById('sb-6').textContent = `+1 distance (${ppa.dist})`;
  },
  ppaStep(n) { if (!ppa || n !== ppa.step) return; ppa.step++; vibrate(40); A._ppaUI(); },
  ppaDist() { if (!ppa || ppa.step !== 6) return; ppa.dist = Math.min(15, ppa.dist + 1); vibrate(30); A._ppaUI(); if (ppa.dist === 15) A.ppaEnd(); },
  ppaEnd() {
    if (!ppa || ppa.done) return; ppa.done = true; stopTimers(); A._ppaUI();
    const score = E.ppaNote(ppa.step - 1, ppa.dist); const t = Math.min(240, Math.round((Date.now() - ppa.t0) / 1000));
    if (confirm(`Score PPA : ${score}/20 en ${mmss(t)}.\nEnregistrer ?`)) { S.perfs.ppa.push({ date: todayIso(), score, time: t }); STORE.save(); toast('PPA enregistré'); }
    document.getElementById('p-go').classList.remove('hidden'); document.getElementById('p-stop').classList.add('hidden');
  },
  // Natation
  nageToggle() {
    const b = document.getElementById('n-go');
    if (!nage) { nage = { t0: performance.now() }; b.textContent = '■ Touche !'; b.classList.add('danger'); keepAwake(); every(100, () => { document.getElementById('n-t').textContent = secs((performance.now() - nage.t0) / 1000); }); return; }
    const t = (performance.now() - nage.t0) / 1000; nage = null; stopTimers();
    document.getElementById('n-t').textContent = secs(t);
    if (confirm(`${secs(t)} s ${t <= 50 ? '✅ validé' : '❌ au-dessus de 50 s'}.\nEnregistrer ?`)) { S.perfs.nage.push({ date: todayIso(), time: Math.round(t * 10) / 10 }); STORE.save(); }
    render();
  },
  nageManual() { const v = parseFloat(String(document.getElementById('n-manual').value).replace(',', '.')); if (!v || v < 15 || v > 180) return toast('Temps invalide'); S.perfs.nage.push({ date: todayIso(), time: v }); STORE.save(); toast('Temps enregistré'); render(); },
  simu() {
    const el = document.getElementById('s-res'); if (!el) return;
    const ppaS = Math.min(20, Math.max(0, +document.getElementById('s-ppa').value || 0)); const pal = +document.getElementById('s-pal').value || 1; const sec = +document.getElementById('s-sec').value;
    const l = E.legerNote(pal, sec); const n = E.noteSport(ppaS, l.note);
    el.className = 'card center ' + (n < 8 ? 'alert' : n >= 14 ? 'goodbg' : '');
    el.innerHTML = `<div class="label">Luc Léger</div><b>${l.note}/20${l.officiel ? '' : ' (estimation)'}</b><div class="label" style="margin-top:10px">Note sport</div><div class="giant">${String(n).replace('.', ',')}</div>${n < 8 ? '<p class="warn">Éliminatoire (sous 8/20)</p>' : '<p class="muted small">Coefficient 4 dans la moyenne générale</p>'}`;
  },
  jjPause(k) {
    const el = document.getElementById('jj-' + k); const end = Date.now() + 3600 * 1000; keepAwake();
    every(1000, () => { const left = (end - Date.now()) / 1000; el.textContent = left > 0 ? mmss(left) : 'Pause terminée ✅'; });
  },
  // Perfs
  addLeger() { const p = +document.getElementById('pl-p').value; const s = +document.getElementById('pl-s').value; if (!p || p > 21) return toast('Palier invalide'); S.perfs.leger.push({ date: todayIso(), palier: p, sec: s }); STORE.save(); render(); },
  addPPA() { const s = +document.getElementById('pp-s').value; if (isNaN(s) || s < 0 || s > 20) return toast('Score entre 0 et 20'); S.perfs.ppa.push({ date: todayIso(), score: s, time: null }); STORE.save(); render(); },
  // Quiz
  quizTheme(t) { quiz = { kind: 'maths', theme: t || null, i: 0, ok: 0, n: 10, cur: null, answered: false }; render(); },
  quizRestart() { const k = quiz.kind, t = quiz.theme; quiz = { kind: k, theme: t, i: 0, ok: 0, n: 10, cur: null, answered: false, pool: null }; render(); },
  answer(k) {
    if (quiz.answered) return; quiz.answered = true; quiz.picked = k; const good = k === quiz.cur.a; if (good) quiz.ok++;
    const st = S.quiz[quiz.kind]; st.total++; if (good) st.ok++;
    if (quiz.cur.theme) { const th = S.quiz.themes[quiz.cur.theme] || (S.quiz.themes[quiz.cur.theme] = { ok: 0, total: 0 }); th.total++; if (good) th.ok++; }
    vibrate(good ? 30 : [60, 40, 60]); STORE.save({ silent: true }); render();
  },
  nextQ() { quiz.i++; quiz.answered = false; quiz.picked = null; quiz.cur = quiz.kind === 'maths' ? E.mathsQuestion(quiz.theme) : quiz.pool[quiz.i]; render(); },
  texteAns(i, k) { if (texteState.ans[i] !== undefined) return; texteState.ans[i] = k; S.quiz.texte.total++; if (k === texteState.qs[i].a) S.quiz.texte.ok++; STORE.save({ silent: true }); render(); },
  // Entretien
  newQ() { document.getElementById('eq').textContent = DATA.ENTRETIEN_QUESTIONS[Math.floor(Math.random() * DATA.ENTRETIEN_QUESTIONS.length)]; },
  fiche(el) { S.fiche[el.dataset.f] = el.value; clearTimeout(A._ft); A._ft = setTimeout(() => STORE.save({ silent: true }), 600); },
  presToggle() {
    const b = document.getElementById('pr-go'); const t = document.getElementById('pr-t');
    if (pres) { pres = null; stopTimers(); b.textContent = '▶ Je me lance'; return; }
    pres = { t0: Date.now() }; b.textContent = '■ Stop'; keepAwake();
    every(250, () => { const el = (Date.now() - pres.t0) / 1000; const left = 300 - el; t.textContent = left >= 0 ? mmss(left) : '+' + mmss(-left); t.className = 'giant ' + (left < 0 ? 'bad' : left < 30 ? 'warnc' : ''); if (Math.abs(left - 30) < 0.13) vibrate(200); if (Math.abs(left) < 0.13) vibrate([300, 100, 300]); });
  },
  // Mental
  breath() {
    if (breath) return; breath = true; keepAwake(); const el = document.getElementById('br'); const txt = document.getElementById('br-t'); const phases = ['Inspire', 'Bloque', 'Expire', 'Bloque']; const t0 = Date.now();
    every(100, () => { const e = (Date.now() - t0) / 1000; if (e >= 128) { txt.textContent = 'Terminé 👌'; el.className = 'breath'; breath = null; stopTimers(); return; } const ph = Math.floor(e / 4) % 4; txt.textContent = `${phases[ph]} ${4 - Math.floor(e % 4)}`; el.className = 'breath ph' + ph; });
  },
  mood(m) { A._mood = m; document.querySelectorAll('.mood button').forEach((b, i) => b.classList.toggle('on', i + 1 === m)); },
  journal() { const t = document.getElementById('jr').value.trim(); if (!t && !A._mood) return; S.journal.push({ date: todayIso(), mood: A._mood || 3, txt: t }); A._mood = null; STORE.save(); toast('Noté'); },
  // Admin / réglages
  check(id, v) { S.checklist[id] = v; STORE.save({ silent: true }); },
  saveSettings() {
    const p = S.profile; p.prenom = document.getElementById('r-prenom').value.trim() || p.prenom; p.concoursDate = document.getElementById('r-date').value || p.concoursDate;
    p.voie = document.getElementById('r-voie').value; const g = parseFloat(document.getElementById('r-gile').value); p.gileMax = isNaN(g) ? null : g; p.piscine = +document.getElementById('r-pisc').value;
    STORE.save(); toast('Enregistré');
  },
  ics() {
    const h = document.getElementById('r-h').value || '18:00'; S.profile.rappelHeure = h; STORE.save({ silent: true });
    const days = [...document.querySelectorAll('.days input:checked')].map((i) => i.value); if (!days.length) return toast('Choisis au moins un jour');
    const d = new Date(); const z = (n) => String(n).padStart(2, '0'); const [hh, mm] = h.split(':');
    const dt = `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}T${hh}${mm}00`;
    const url = location.href.split('#')[0];
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Objectif18//FR', 'BEGIN:VEVENT', `UID:obj18-${Date.now()}@objectif18`, `DTSTAMP:${dt}`, `DTSTART:${dt}`, 'DURATION:PT1H', `RRULE:FREQ=WEEKLY;BYDAY=${days.join(',')}`, 'SUMMARY:🚒 Séance Objectif 18', `DESCRIPTION:Ouvre l'appli pour ta séance du jour : ${url}`, 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Séance Objectif 18', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics); a.download = 'rappel-objectif18.ics'; document.body.appendChild(a); a.click(); a.remove();
  },
  export() { const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `objectif18-${todayIso()}.json`; a.click(); },
  import(inp) { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { STORE.replace(JSON.parse(r.result)); S = STORE.get(); toast('Sauvegarde importée'); render(); } catch (e) { toast('Fichier invalide'); } }; r.readAsText(f); },
  reset() { if (confirm('Effacer toutes les données de l\'appli ? C\'est définitif.')) { STORE.reset(); S = STORE.get(); render(); } },
  async login(create) { const e = document.getElementById('lg-e').value.trim(), p = document.getElementById('lg-p').value; try { await STORE.login(e, p, create); toast('Connecté ☁️'); } catch (err) { toast(err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential' ? 'Identifiants incorrects' : err.code === 'auth/email-already-in-use' ? 'Compte déjà existant' : 'Erreur : ' + (err.code || err.message)); } },
  async logout() { await STORE.logout(); render(); },
};
function stopTimersKeep() { timers.forEach((f) => f()); timers = []; }
window.A = A; window.go = go; window.stopTimers = stopTimers;

// ---------- Démarrage ----------
STORE.onChange(() => { S = STORE.get(); });
STORE.initFirebase(() => { S = STORE.get(); if (location.hash.includes('reglages') || location.hash.includes('accueil') || !location.hash) render(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();

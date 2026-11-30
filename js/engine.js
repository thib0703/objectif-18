// Objectif 18 — moteur : phases, programme adaptatif, séances, barèmes, quiz maths
'use strict';

const ENGINE = (() => {
  const DAY = 86400000;

  // ---------- Dates / semaines ----------
  function toDate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  function iso(d) { const z = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }
  function mondayOf(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; }
  function weekKey(d) { return iso(mondayOf(d)); }
  function daysBetween(a, b) { return Math.round((mondayOf(b) - mondayOf(a)) / DAY) + ((b.getDay() + 6) % 7) - ((a.getDay() + 6) % 7); }

  // ---------- Phases ----------
  const PHASES = {
    base: { nom: 'Base', desc: 'Construire le moteur : technique, volume modéré, gilet léger.' },
    dev: { nom: 'Développement', desc: 'Plus lourd, plus intense : force, VMA, gilet qui monte.' },
    spe: { nom: 'Spécifique concours', desc: 'Simulations PPA à 22 kg, navettes, chronos à allure concours.' },
    affut: { nom: 'Affûtage', desc: 'Moins de volume, de l\'intensité courte : arriver frais le jour J.' },
  };

  function planInfo(profile, now = new Date()) {
    const start = toDate(profile.startDate);
    const exam = toDate(profile.concoursDate);
    const totalDays = Math.max(1, Math.round((exam - start) / DAY));
    const elapsed = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - start) / DAY));
    const daysLeft = Math.max(0, Math.round((exam - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / DAY));
    const ratio = Math.min(1, elapsed / totalDays);
    let phase;
    if (daysLeft <= 14) phase = 'affut';
    else if (ratio < 0.35) phase = 'base';
    else if (ratio < 0.72) phase = 'dev';
    else phase = 'spe';
    const weekIndex = Math.floor(elapsed / 7) + 1; // 1-based
    const deload = phase !== 'affut' && weekIndex % 4 === 0;
    return { phase, deload, weekIndex, daysLeft, totalWeeks: Math.ceil(totalDays / 7), ratio };
  }

  // ---------- Répartition hebdo ----------
  // Types : FORCE, PPA, CARDIO, HAUT, FRACTION, MOBILITE, CIRCUIT ; piscine à part : NAGE
  const ORDER_BY_COUNT = {
    3: ['PPA', 'CARDIO', 'FORCE'],
    4: ['PPA', 'CARDIO', 'FORCE', 'HAUT'],
    5: ['PPA', 'CARDIO', 'FORCE', 'FRACTION', 'HAUT'],
    6: ['PPA', 'CARDIO', 'FORCE', 'FRACTION', 'HAUT', 'MOBILITE'],
    7: ['PPA', 'CARDIO', 'FORCE', 'FRACTION', 'HAUT', 'CIRCUIT', 'MOBILITE'],
  };

  // Les séances ratées la semaine d'avant passent en tête
  function weekPlan(target, carry = []) {
    const base = ORDER_BY_COUNT[Math.min(7, Math.max(3, target))].slice();
    const first = carry.filter((t) => base.includes(t));
    return [...first, ...base.filter((t) => !first.includes(t))];
  }

  function remaining(plan, doneTypes) {
    const left = plan.slice();
    doneTypes.forEach((t) => { const i = left.indexOf(t); if (i >= 0) left.splice(i, 1); });
    return left;
  }

  // Séance du jour : la plus prioritaire, en évitant de répéter la séance de la veille si possible
  function pickToday(plan, doneTypes, lastType) {
    const left = remaining(plan, doneTypes);
    if (!left.length) return 'MOBILITE';
    if (left.length > 1 && left[0] === lastType) return left[1];
    // éviter deux séances "jambes chargées" d'affilée
    const heavy = ['PPA', 'FORCE'];
    if (left.length > 1 && heavy.includes(left[0]) && heavy.includes(lastType)) {
      const alt = left.find((t) => !heavy.includes(t));
      if (alt) return alt;
    }
    return left[0];
  }

  // ---------- Charge du gilet ----------
  function gileCharge(phase, adj = 0) {
    const base = { base: 10, dev: 16, spe: 22, affut: 22 }[phase];
    return Math.min(22, Math.max(6, base + adj * 2));
  }
  function gileNote(charge, gileMax) {
    if (!gileMax) return `Règle ton gilet à ${charge} kg.`;
    if (gileMax >= charge) return `Règle ton gilet à ${charge} kg.`;
    return `Gilet au max (${gileMax} kg) + ${charge - gileMax} kg en plus (haltère ou disque dans un sac à dos bien serré).`;
  }

  // ---------- Séances ----------
  const TITLES = {
    PPA: 'Parcours pro au gilet', CARDIO: 'Cardio Luc Léger', FORCE: 'Force & port de charge', HAUT: 'Haut du corps & gainage',
    FRACTION: 'Fractionné', MOBILITE: 'Mobilité & récup', CIRCUIT: 'Circuit fonctionnel', NAGE: 'Natation',
  };
  const ICONS = { PPA: '🎒', CARDIO: '🏃', FORCE: '🏋️', HAUT: '💪', FRACTION: '⚡', MOBILITE: '🧘', CIRCUIT: '🔁', NAGE: '🏊' };

  function S(sets, adj, deload) { let s = sets + (adj > 0 ? 1 : adj < 0 ? -1 : 0); if (deload) s = Math.max(1, Math.round(s * 0.6)); return Math.max(1, s); }

  function buildSession(type, ctx) {
    const { phase, deload = false, adj = 0, gileMax = null } = ctx;
    const ex = [];
    const add = (nom, sets, detail, repos) => ex.push({ nom, sets, detail, repos });
    let duree = 60, focus = '';

    // Programme pensé pour une salle Basic-Fit : machines guidées, poids libres (haltères, barres, multipower),
    // zone fonctionnelle (kettlebells, box, medecine ball), poulies, cardio (tapis, vélo, rameur selon les clubs).
    const vma = (p) => String(DATA_().legerSpeed(p)).replace('.', ',');
    if (type === 'PPA') {
      const c = gileCharge(phase, adj);
      focus = gileNote(c, gileMax) + ' Fais-la en zone fonctionnelle, là où il y a de la place pour marcher avec les haltères.';
      if (phase === 'base') {
        add('Suspension + translations de mains', S(3, adj, deload), "Barre de traction de la station dips/tractions (ou barre haute de la poulie vis-à-vis). Suspends-toi, déplace les mains de 4 à 6 prises et reviens. Sans gilet au début.", '1 min 30');
        add('Step-up sur box avec haltères', S(3, adj, deload), '10 montées-descentes sur une box ou un step de 30 à 40 cm, 2 × 12 kg, gilet porté.', '2 min');
        add('Touchers haut / sol avec un kettlebell de 10 kg', S(3, adj, deload), "10 touchers alternés : kettlebell (ou haltère de 10 kg) au-dessus de la tête puis au sol, gilet porté.", '1 min 30');
        add('Tirage à la poulie basse, main sur main', S(3, adj, deload), "Poulie basse avec la poignée corde : tire en reculant comme sur une corde (ou 12 tirages lents debout, dos droit).", '1 min 30');
        add('Farmer walk 2 × 16 kg', S(4, adj, deload), "Deux haltères de 16 kg, marche sur la longueur de la zone fonctionnelle, environ 36 m au total. Gilet porté.", '2 min');
        add('Bear crawl bas', S(3, adj, deload), "2 × 6 m à quatre pattes genoux décollés, le plus bas possible : simule le tunnel. Gilet porté.", '1 min');
      } else if (phase === 'dev') {
        add('Circuit étapes 1 à 4', S(3, adj, deload), "Enchaîne : suspension + translations à la barre, marche sur un banc de musculation aller-retour avec un haltère de 20 kg, 10 step-ups sur box avec 2 × 16 kg, 10 touchers avec 10 kg. Gilet porté.", '3 min');
        add('Tirage lourd à la poulie basse', S(3, adj, deload), "Poignée corde, charge lourde, 15 tirages main sur main en reculant (ou 10 rowings poulie basse très lourds).", '2 min');
        add('Farmer walk 2 × 20 kg', S(5, adj, deload), "Haltères de 20 kg, 6 longueurs de la zone fonctionnelle, posés seulement aux extrémités.", '2 min');
        add('Planche avec gilet', S(3, adj, deload), '45 s, sur un tapis de la zone stretch.', '1 min');
      } else if (phase === 'spe') {
        add('Simulation PPA version salle', deload ? 1 : 2, "Les 6 étapes adaptées, chronométrées avec l'outil PPA : barre + translations, banc avec 20 kg, 10 step-ups avec 2 × 20 kg, 10 touchers avec 10 kg, bear crawl + tirage poulie lourd, puis allers-retours avec 2 × 20 kg dans la zone fonctionnelle. Note ton score.", '6 min');
        add('Farmer walk 2 × 20 kg rapide', S(4, adj, deload), '5 longueurs le plus vite possible sans poser.', '2 min 30');
        add('Step-up sur box 2 × 20 kg', S(3, adj, deload), '10 montées-descentes, comptées à voix haute.', '2 min');
      } else {
        add('Simulation PPA légère', 1, "Une seule fois, à 80 % de l'intensité, pour garder les automatismes.", '—');
        add('Farmer walk 2 × 20 kg', 2, '3 longueurs tranquilles.', '2 min');
        duree = 35;
      }
    } else if (type === 'CARDIO') {
      focus = "Objectif : palier 11 minimum (10/20), viser 13 et plus. Sur tapis, mets 1 % d'inclinaison pour compenser l'absence de vent.";
      if (phase === 'base') { add('Footing sur tapis', 1, '35 à 45 min à 9-10 km/h, tu dois pouvoir parler.', '—'); add('Accélérations sur tapis', S(6, adj, deload), '30 s à 13-14 km/h, puis 1 min en marchant. Saute sur les bords du tapis pour récupérer si besoin.', '1 min'); }
      else if (phase === 'dev') { add('Échauffement tapis', 1, '12 min à 9-10 km/h.', '—'); add('30/30 sur tapis', S(2, adj, deload), "10 × (30 s vite / 30 s au pas). Vite = vitesse de ton dernier palier Léger (ex. palier 10 = 13 km/h, palier 11 = 13,5 km/h). Pieds sur les bords du tapis pendant la récup.", '3 min entre séries'); add('Retour au calme', 1, '8 min de vélo ou tapis lent.', '—'); }
      else if (phase === 'spe') { add('Échauffement', 1, '12 min de tapis facile.', '—'); add('Blocs à vitesse concours', S(4, adj, deload), `3 min sur tapis à la vitesse du palier visé (palier 12 = ${vma(12)} km/h, palier 13 = ${vma(13)} km/h). Une fois par semaine, fais plutôt ces blocs DEHORS avec l'outil Bip sur 20 m (parking, stade) : les demi-tours, ça ne se travaille pas sur tapis.`, '2 min'); add('Retour au calme', 1, '8 min lent.', '—'); }
      else { add('Footing tapis', 1, '25 min facile.', '—'); add('Accélérations', 5, '20 s à vitesse concours.', '1 min'); duree = 35; }
    } else if (type === 'FORCE') {
      focus = 'Jambes et dos solides pour porter 40 kg sans casser la posture.';
      const reps = { base: '10 répétitions, charge modérée (2 reps en réserve)', dev: '6 à 8 répétitions, lourd', spe: '5 répétitions, lourd et rapide', affut: '5 répétitions, charge moyenne' }[phase];
      const n = phase === 'affut' ? 2 : phase === 'base' ? 3 : 4;
      add('Squat au multipower', S(n, adj, deload), reps + '. Si ton club a un rack à squat en zone poids libres, fais-le à la barre libre.', '2 min');
      add('Soulevé de terre roumain aux haltères', S(n, adj, deload), reps + ', dos plat, haltères le long des cuisses.', '2 min');
      add('Presse à cuisses', S(3, adj, deload), '12 répétitions, pieds largeur d\'épaules.', '1 min 30');
      add('Fentes marchées haltères', S(3, adj, deload), '10 pas par jambe dans la zone fonctionnelle.', '1 min 30');
      add('Rowing haltère un bras', S(3, adj, deload), reps + ', appui sur un banc.', '1 min 30');
      add('Farmer walk lourd', S(3, adj, deload), '30 m avec les haltères les plus lourds que tu tiens.', '2 min');
      if (phase === 'affut') duree = 40;
    } else if (type === 'HAUT') {
      focus = 'Barre fixe, tirage de corde et grip : indispensables au PPA.';
      add('Tractions', S(4, adj, deload), phase === 'base' ? "À la station dips/tractions. Si tu n'en fais pas encore 5 propres : machine de traction assistée ou tirage vertical." : '6 à 10 répétitions ; si facile, ajoute ton gilet.', '2 min');
      add('Développé couché haltères', S(3, adj, deload), '8 à 10 répétitions (ou multipower).', '1 min 30');
      add('Tirage horizontal assis (poulie)', S(3, adj, deload), '10 répétitions, omoplates serrées.', '1 min 30');
      add('Développé épaules haltères assis', S(3, adj, deload), '10 répétitions.', '1 min 30');
      add('Suspension max à la barre', S(3, adj, deload), 'Tiens le plus longtemps possible (grip pour la barre et les charges).', '1 min 30');
      add('Gainage latéral', S(3, adj, deload), '40 s par côté, zone stretch.', '30 s');
    } else if (type === 'FRACTION') {
      focus = "Monter la VMA : c'est elle qui fait gagner des paliers.";
      if (phase === 'base') add('Seuil sur tapis', S(5, adj, deload), '3 min soutenu (difficile de parler, ≈ 11-12 km/h) / 1 min 30 au pas.', '1 min 30');
      else if (phase === 'dev') add('Intervalles courts sur tapis', S(10, adj, deload), "45 s à la vitesse de ton dernier palier + 0,5 km/h, récup 45 s pieds sur les bords.", '45 s');
      else if (phase === 'spe') add('Intervalles longs sur tapis', S(6, adj, deload), `1 min 30 à la vitesse du palier visé (palier 13 = ${vma(13)} km/h), récup 1 min 30 au pas.`, '1 min 30');
      else add('Rappels de vitesse', 6, '20 s vite sur tapis, récup complète.', '1 min 30');
      add('Finisher vélo ou rameur', 1, "6 min soutenu (rameur si ton club en a, sinon vélo ou elliptique).", '—');
      duree = 45;
    } else if (type === 'CIRCUIT') {
      focus = 'Endurance musculaire générale, sans trop taper dans les jambes. Zone fonctionnelle.';
      add('Circuit 5 tours', S(5, adj, deload), '12 kettlebell swings, 10 burpees, 12 lancers de medecine ball (ou squats-presse avec haltères), 12 box jumps bas, 30 jumping jacks.', '1 min 30 entre tours');
      add('Gainage dynamique', 3, '30 s mountain climbers / 30 s planche.', '30 s');
      duree = 45;
    } else if (type === 'MOBILITE') {
      focus = 'Récupérer et prévenir les blessures.';
      DATA_().MOBILITE.forEach((m) => add(m, 1, '', '—'));
      duree = 25;
    } else if (type === 'NAGE') {
      focus = 'Objectif : 50 m bien sous les 50 s, départ plongé ou sauté.';
      if (phase === 'base') { add('Échauffement', 1, '200 m souple, crawl et dos.', '—'); add('Éducatifs crawl', 4, '50 m : rattrapé, respiration tous les 3 temps.', '30 s'); add('50 m souples', S(6, adj, deload), 'Nage ample, glisse.', '30 s'); }
      else if (phase === 'dev') { add('Échauffement', 1, '300 m souple.', '—'); add('25 m vite', S(10, adj, deload), 'Départ du mur, vitesse maximale.', '30 s'); add('50 m chronométrés', S(4, adj, deload), 'Allure concours, note tes temps.', '1 min 30'); }
      else if (phase === 'spe') { add('Échauffement', 1, '300 m souple.', '—'); add('Départs plongés', 4, 'Plongeon + 15 m vite.', '1 min'); add('50 m départ plongé', S(5, adj, deload), 'Comme le jour J, chronométré.', '2 min'); add('Test 50 m', 1, 'Un 50 m à fond, enregistre-le avec le chrono natation.', '—'); }
      else { add('Échauffement', 1, '200 m souple.', '—'); add('50 m allure concours', 2, 'Chronométrés.', '2 min'); }
      duree = phase === 'affut' ? 25 : 45;
    }
    return { type, titre: TITLES[type], icon: ICONS[type], focus, duree: deload && duree > 30 ? Math.round(duree * 0.75) : duree, exercices: ex, deload };
  }

  function window_or_global() { return typeof window !== 'undefined' ? window : globalThis; }
  function DATA_() { return window_or_global().DATA; }

  // ---------- Barèmes ----------
  function legerNote(palier, sec) {
    const t = (palier - 1) * 60 + (sec || 0);
    const B = window_or_global().DATA.LEGER_BAREME;
    for (const l of B) { if (t >= (l.palier - 1) * 60 + l.sec) return { note: l.note, officiel: l.officiel }; }
    return { note: 0, officiel: false };
  }
  // Score PPA : étapes 1 à 5 validées = 1 pt chacune, étape 6 = 1 pt par distance (max 15)
  function ppaNote(etapes, distances) {
    const e = Math.min(5, Math.max(0, etapes));
    const d = e === 5 ? Math.min(15, Math.max(0, distances || 0)) : 0;
    return e + d;
  }
  function noteSport(ppa, leger) { return Math.floor(((ppa + leger) / 2) * 100) / 100; }

  // ---------- Quiz maths (génération) ----------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmt = (x) => { const r = Math.round(x * 100) / 100; return String(r).replace('.', ','); };
  function options(correct, unit, wrongs) {
    const set = new Set([fmt(correct)]);
    const out = [fmt(correct) + unit];
    for (const w of wrongs) { const f = fmt(w); if (w > 0 && !set.has(f)) { set.add(f); out.push(f + unit); } if (out.length === 4) break; }
    let k = 2; while (out.length < 4) { const w = correct * (1 + k * 0.1); const f = fmt(w); if (!set.has(f)) { set.add(f); out.push(f + unit); } k++; }
    return out;
  }

  const GEN = {
    fraction() { const d = pick([2, 3, 4, 5, 8, 10]); const n = rnd(1, d - 1); const N = d * rnd(4, 30); const c = (N * n) / d;
      return { theme: 'Fractions', q: `Combien font ${n}/${d} de ${N} ?`, opts: options(c, '', [c + d, N / d, c - n, (N * d) / n / 10]), e: `${N} ÷ ${d} = ${N / d}, puis × ${n} = ${c}.` }; },
    fraction2() { const d = pick([4, 6, 8, 10, 12]); const a = rnd(1, d - 2); const b = rnd(1, d - a - 1);
      const s = a + b; const g = gcd(s, d);
      const good = `${s / g}/${d / g}`; const w = [`${s}/${d * 2}`, `${a + b + 1}/${d}`, `${s}/${d + d}`.replace(/^/, ''), `${a * b}/${d}`];
      const opts = [good]; w.forEach((x) => { if (!opts.includes(x) && opts.length < 4 && x !== `${s}/${d}`) opts.push(x); }); while (opts.length < 4) opts.push(`${s + opts.length}/${d}`);
      return { theme: 'Fractions', q: `${a}/${d} + ${b}/${d} = ? (forme simplifiée)`, opts, e: `Même dénominateur : on additionne les numérateurs, ${a} + ${b} = ${s}, donc ${s}/${d}${g > 1 ? `, qui se simplifie par ${g} en ${good}` : ''}.` }; },
    regle3() { const debit = pick([250, 500, 750, 1000, 1500]); const t1 = pick([2, 4, 5]); const t2 = pick([3, 6, 7, 8, 12]); const v1 = debit * t1; const c = debit * t2;
      return { theme: 'Règle de trois', q: `Une lance débite ${v1} L en ${t1} min. Combien de litres en ${t2} min ?`, opts: options(c, ' L', [v1 * t2, c / 2, c + debit, v1 + t2]), e: `${v1} ÷ ${t1} = ${debit} L/min, puis × ${t2} = ${c} L.` }; },
    pourcent() { const p = pick([10, 15, 20, 25, 30, 40, 75]); const N = pick([40, 80, 120, 200, 240, 360, 400]); const c = (N * p) / 100;
      return { theme: 'Pourcentages', q: `Un SDIS compte ${N} engins, dont ${p} % de VSAV. Combien de VSAV ?`, opts: options(c, '', [c * 2, N / p, c + 10, N - c]), e: `${N} × ${p} ÷ 100 = ${c}.` }; },
    vitesse() { const v = pick([40, 50, 60, 72, 80, 90]); const m = pick([10, 15, 20, 30, 45]); const d = (v * m) / 60;
      return { theme: 'Vitesse moyenne', q: `Un engin roule à ${v} km/h pendant ${m} min. Quelle distance parcourt-il ?`, opts: options(d, ' km', [v / m, d * 2, (v * m) / 100, d + 5]), e: `${m} min = ${m}/60 h. ${v} × ${m}/60 = ${fmt(d)} km.` }; },
    vitesse2() { const d = pick([12, 18, 24, 30, 45]); const m = pick([15, 20, 30, 36]); const v = (d * 60) / m;
      return { theme: 'Vitesse moyenne', q: `Un véhicule parcourt ${d} km en ${m} min. Quelle est sa vitesse moyenne ?`, opts: options(v, ' km/h', [d / m, v / 2, d * m / 10, v + 10]), e: `v = d ÷ t = ${d} ÷ (${m}/60) = ${fmt(v)} km/h.` }; },
    conversion() { const v = pick([18, 36, 54, 72, 90, 108]); const c = v / 3.6;
      return { theme: 'Conversions', q: `${v} km/h correspondent à combien de m/s ?`, opts: options(c, ' m/s', [v * 3.6, v / 6, c * 2, v / 10]), e: `On divise par 3,6 : ${v} ÷ 3,6 = ${fmt(c)} m/s.` }; },
    volume() { const L = pick([2, 3, 4, 5]); const l = pick([1, 2, 3]); const h = pick([1, 2]); const m3 = L * l * h; const c = m3 * 1000;
      return { theme: 'Volumes', q: `Une citerne pavé de ${L} m × ${l} m × ${h} m contient combien de litres ?`, opts: options(c, ' L', [m3 * 100, m3 * 10, c * 2, m3 * 10000]), e: `${L} × ${l} × ${h} = ${m3} m³, et 1 m³ = 1 000 L, donc ${c} L.` }; },
    surface() { const L = rnd(5, 20); const l = rnd(3, 12); const c = L * l;
      return { theme: 'Surfaces', q: `Un entrepôt rectangulaire mesure ${L} m sur ${l} m. Quelle est sa surface ?`, opts: options(c, ' m²', [2 * (L + l), L + l, c * 2, c - L]), e: `Surface = longueur × largeur = ${L} × ${l} = ${c} m². (Le périmètre serait ${2 * (L + l)} m.)` }; },
    disque() { const r = pick([2, 3, 4, 5, 10]); const c = 3.14 * r * r;
      return { theme: 'Surfaces', q: `Quelle est la surface d'un disque de rayon ${r} m ? (π ≈ 3,14)`, opts: options(c, ' m²', [2 * 3.14 * r, 3.14 * r, c * 2, r * r]), e: `S = π × r² = 3,14 × ${r * r} = ${fmt(c)} m².` }; },
    densite() { const V = pick([2, 5, 10, 20, 50]); const dd = pick([0.7, 0.8, 0.9, 1.2]); const c = V * dd;
      return { theme: 'Densité', q: `Un liquide a une densité de ${fmt(dd)}. Combien pèsent ${V} L de ce liquide ? (1 L d'eau = 1 kg)`, opts: options(c, ' kg', [V / dd, V, c * 10, V + dd]), e: `Masse = volume × densité = ${V} × ${fmt(dd)} = ${fmt(c)} kg.` }; },
    partage() { const parts = [pick([1, 2, 3]), pick([2, 3, 4]), pick([1, 3, 5])]; const tot = parts.reduce((a, b) => a + b, 0); const unit = pick([10, 20, 30, 50]); const N = tot * unit; const c = parts[0] * unit;
      return { theme: 'Partage proportionnel', q: `${N} € sont partagés entre 3 centres proportionnellement à ${parts.join(', ')}. Combien reçoit le premier ?`, opts: options(c, ' €', [N / 3, parts[0] * 10, c + unit, N / parts[0]]), e: `Total des parts : ${tot}. Une part = ${N} ÷ ${tot} = ${unit} €. Premier : ${parts[0]} × ${unit} = ${c} €.` }; },
    temps() { const h = rnd(1, 3); const m = pick([15, 20, 30, 45]); const c = h * 60 + m;
      return { theme: 'Unités de temps', q: `${h} h ${m} min, cela fait combien de minutes ?`, opts: options(c, ' min', [h * 100 + m, h + m, c + 60, h * 60]), e: `${h} × 60 + ${m} = ${c} min.` }; },
  };
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function shuffleQ(item) {
    const idx = item.opts.map((_, i) => i).sort(() => Math.random() - 0.5);
    return { ...item, opts: idx.map((i) => item.opts[i]), a: idx.indexOf(0) };
  }
  function mathsQuestion(theme) {
    const keys = Object.keys(GEN).filter((k) => !theme || GEN[k]().theme === theme);
    return shuffleQ(GEN[pick(keys)]());
  }
  const MATHS_THEMES = [...new Set(Object.keys(GEN).map((k) => GEN[k]().theme))];

  return { toDate, iso, mondayOf, weekKey, daysBetween, PHASES, planInfo, weekPlan, remaining, pickToday, buildSession, gileCharge, gileNote, TITLES, ICONS, legerNote, ppaNote, noteSport, mathsQuestion, MATHS_THEMES, shuffleQ, GEN };
})();

if (typeof module !== 'undefined') module.exports = ENGINE;

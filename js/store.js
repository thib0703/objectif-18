// Objectif 18 — sauvegarde locale + synchro Firebase optionnelle
'use strict';

const STORE = (() => {
  const KEY = 'objectif18_state_v1';
  const listeners = [];
  let state = null;
  let fb = { ready: false, user: null, db: null, auth: null };
  let saveTimer = null;

  function defaults() {
    const today = ENGINE.iso(new Date());
    return {
      onboarded: false,
      profile: { prenom: 'Val', concoursDate: '2027-11-25', startDate: today, voie: 'externe', gileMax: null, piscine: 2, rappelHeure: '18:00' },
      weeks: {}, // weekKey -> { target, plan:[types], done:[{type,date,fb}], swim:[date] }
      history: [], // {date, type, phase, fb, deload}
      adj: {}, // type -> -2..2
      perfs: { leger: [], nage: [], ppa: [] },
      quiz: { maths: { ok: 0, total: 0 }, culture: { ok: 0, total: 0 }, texte: { ok: 0, total: 0 }, themes: {} },
      fiche: {},
      journal: [],
      checklist: {},
      updatedAt: 0,
    };
  }

  function merge(def, s) {
    if (!s || typeof s !== 'object') return def;
    const out = Array.isArray(def) ? s : { ...def };
    if (!Array.isArray(def)) for (const k of Object.keys(s)) {
      out[k] = def[k] && typeof def[k] === 'object' && !Array.isArray(def[k]) ? merge(def[k], s[k]) : s[k];
    }
    return out;
  }

  function load() {
    try { state = merge(defaults(), JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { state = defaults(); }
    return state;
  }
  function get() { return state; }
  function save(opts = {}) {
    state.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* stockage plein ou indisponible */ }
    if (!opts.silent) listeners.forEach((f) => f(state));
    if (fb.user && fb.db) { clearTimeout(saveTimer); saveTimer = setTimeout(pushRemote, 1200); }
  }
  function onChange(f) { listeners.push(f); }
  function replace(s) { state = merge(defaults(), s); save(); }
  function reset() { state = defaults(); save(); }

  // ---------- Firebase ----------
  function firebaseConfigured() {
    return typeof FIREBASE_CONFIG !== 'undefined' && FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey && typeof firebase !== 'undefined';
  }
  function initFirebase(onStatus) {
    if (!firebaseConfigured()) return false;
    try {
      firebase.initializeApp(FIREBASE_CONFIG);
      fb.auth = firebase.auth();
      fb.db = firebase.firestore();
      fb.ready = true;
      fb.auth.onAuthStateChanged(async (u) => {
        fb.user = u;
        if (u) await pullRemote();
        onStatus && onStatus();
      });
      return true;
    } catch (e) { console.warn('Firebase', e); return false; }
  }
  async function pullRemote() {
    try {
      const snap = await fb.db.collection('users').doc(fb.user.uid).get();
      if (snap.exists) {
        const remote = snap.data().state;
        if (remote && (remote.updatedAt || 0) > (state.updatedAt || 0)) { state = merge(defaults(), remote); localStorage.setItem(KEY, JSON.stringify(state)); listeners.forEach((f) => f(state)); }
        else await pushRemote();
      } else await pushRemote();
    } catch (e) { console.warn('pull', e); }
  }
  async function pushRemote() {
    if (!fb.user) return;
    try { await fb.db.collection('users').doc(fb.user.uid).set({ state: JSON.parse(JSON.stringify(state)), updatedAt: state.updatedAt }); } catch (e) { console.warn('push', e); }
  }
  async function login(email, pwd, create) {
    if (create) return fb.auth.createUserWithEmailAndPassword(email, pwd);
    return fb.auth.signInWithEmailAndPassword(email, pwd);
  }
  function logout() { return fb.auth && fb.auth.signOut(); }

  return { load, get, save, onChange, replace, reset, initFirebase, firebaseConfigured, login, logout, fb: () => fb, KEY };
})();

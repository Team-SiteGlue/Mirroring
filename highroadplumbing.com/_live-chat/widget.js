/*!
 * High Road Plumbing — staged live-chat widget (LOCAL PREVIEW ONLY)
 * Reads window.HRP_CHAT_DATA (set by chat-data.js). No network calls, no storage, no messages sent.
 * Offline answer matcher: answers only from knowledge-base.json FAQ items, else hands off.
 */
(function () {
  'use strict';
  if (window.__hrpChatLoaded) return;
  var D = window.HRP_CHAT_DATA;
  if (!D || !D.config || !D.kb || !Array.isArray(D.kb.faqs)) return;
  window.__hrpChatLoaded = true;

  var CFG = D.config;
  var FAQS = D.kb.faqs;
  var byId = {};
  FAQS.forEach(function (f) { byId[f.id] = f; });

  // ---------- Offline matcher (TF-IDF-like token coverage, no network) ----------
  var STOP = {};
  ('a an and are as at be been but by can could did do does for from had has have he her his how i if in into is it its me much my no not of on or our she should so some than that the their them then there these they this to too us was we were what when where which who will with would you your yours').split(' ').forEach(function (w) { STOP[w] = true; });
  var SYNONYMS = {
    emergency: 'urgent', emergencies: 'urgent', flooding: 'leak', flooded: 'leak', flood: 'leak',
    price: 'cost', pricing: 'cost', quote: 'cost', quotes: 'cost', estimate: 'cost', estimates: 'cost',
    fix: 'repair', fixing: 'repair', fixed: 'repair', fixes: 'repair',
    telephone: 'phone', location: 'located'
  };

  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 4 && /ed$/.test(w)) return w.slice(0, -2);
    if (w.length > 4 && /es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function tokenize(s) {
    var raw = String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    if (!raw) return [];
    var out = [], seen = {};
    raw.split(/\s+/).forEach(function (w) {
      if (!w || STOP[w]) return;
      w = SYNONYMS[w] || w;
      if (seen[w]) return;
      seen[w] = true;
      out.push(stem(w));
    });
    return out;
  }

  var docs = FAQS.map(function (f) {
    return { faq: f, q: tokenize(f.question), a: tokenize(f.answer) };
  });
  var df = {};
  docs.forEach(function (d) { d.q.forEach(function (t) { df[t] = (df[t] || 0) + 1; }); });
  var N = docs.length || 1;
  function idf(t) { return Math.log(1 + N / (1 + (df[t] || 0))); }
  docs.forEach(function (d) {
    d.qSet = {}; d.aSet = {}; d.qWeight = 0;
    d.q.forEach(function (t) { d.qSet[t] = true; d.qWeight += idf(t); });
    d.a.forEach(function (t) { d.aSet[t] = true; });
  });

  // Weighted-F1 over question tokens, with a smaller answer-token recall route.
  // We measure how much of the query is covered AND how much of the candidate question
  // the query covers, so "What is your address?" does not win "What is your email address?".
  function matchScore(query) {
    var qt = tokenize(query);
    if (!qt.length) return { kind: 'empty' };
    var total = 0;
    qt.forEach(function (t) { total += idf(t); });
    var best = [];
    docs.forEach(function (d) {
      var qs = 0, as = 0;
      qt.forEach(function (t) {
        if (d.qSet[t]) qs += idf(t);
        if (d.aSet[t]) as += idf(t);
      });
      var recall = qs / total;
      var precision = d.qWeight ? qs / d.qWeight : 0;
      var f1 = (precision + recall) ? (2 * precision * recall / (precision + recall)) : 0;
      var aRecall = as / total;
      var score = Math.max(f1, 0.6 * aRecall);
      if (score > 0) best.push({ faq: d.faq, score: score });
    });
    best.sort(function (x, y) { return y.score - x.score; });
    if (!best.length) return { kind: 'none' };
    var top = best[0], second = best[1];
    var margin = second ? top.score - second.score : top.score;
    if ((top.score >= 0.58 && margin >= 0.1) || (top.score >= 0.8 && margin >= 0.04) || top.score >= 0.9) return { kind: 'answer', faq: top.faq, score: top.score, margin: margin };
    if (top.score >= 0.45) return { kind: 'clarify', faq: top.faq, score: top.score, margin: margin };
    return { kind: 'none', score: top.score };
  }

  // ---------- DOM ----------
  var html = [
    '<button type="button" class="hrp-chat-launcher" id="hrp-chat-launcher" aria-label="Open High Road Plumbing chat (local preview)" aria-expanded="false" aria-controls="hrp-chat-panel">',
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 7 9zm5 0a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 12 9zm5 0a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 17 9z"/></svg>',
    '<span class="hrp-chat-launcher-badge" aria-hidden="true">PREVIEW</span>',
    '</button>',
    '<section class="hrp-chat-panel" id="hrp-chat-panel" role="dialog" aria-modal="false" aria-labelledby="hrp-chat-title" hidden>',
    '<header class="hrp-chat-header">',
    '<div class="hrp-chat-title-wrap"><span class="hrp-chat-avatar" aria-hidden="true">HR</span><div><h2 id="hrp-chat-title">High Road Plumbing</h2><p class="hrp-chat-subtitle">Chat preview · not installed</p></div></div>',
    '<button type="button" class="hrp-chat-close" id="hrp-chat-close" aria-label="Close chat">×</button>',
    '</header>',
    '<div class="hrp-chat-notice" id="hrp-chat-notice"></div>',
    '<div class="hrp-chat-log" id="hrp-chat-log" role="log" aria-live="polite" aria-relevant="additions" tabindex="0"></div>',
    '<div class="hrp-chat-chips" id="hrp-chat-chips" aria-label="Suggested questions"></div>',
    '<div class="hrp-chat-handoff" id="hrp-chat-handoff">',
    '<p class="hrp-chat-urgent" id="hrp-chat-urgent"></p>',
    '<p class="hrp-chat-handoff-title">Need a person?</p>',
    '<p class="hrp-chat-handoff-links" id="hrp-chat-handoff-links"></p>',
    '</div>',
    '<form class="hrp-chat-form" id="hrp-chat-form">',
    '<label class="hrp-chat-sr-only" for="hrp-chat-input">Ask a question</label>',
    '<input id="hrp-chat-input" name="hrp-chat-input" type="text" autocomplete="off" maxlength="400" placeholder="Ask about services, hours, or your plumbing issue">',
    '<button type="submit" class="hrp-chat-send" aria-label="Send question">Send</button>',
    '</form>',
    '<p class="hrp-chat-footnote">Local preview only. Nothing you type leaves this page.</p>',
    '</section>'
  ].join('');
  var root = document.createElement('div');
  root.id = 'hrp-chat-root';
  root.innerHTML = html;
  document.body.appendChild(root);

  var launcher = document.getElementById('hrp-chat-launcher');
  var panel = document.getElementById('hrp-chat-panel');
  var closeBtn = document.getElementById('hrp-chat-close');
  var logEl = document.getElementById('hrp-chat-log');
  var chipsEl = document.getElementById('hrp-chat-chips');
  var form = document.getElementById('hrp-chat-form');
  var input = document.getElementById('hrp-chat-input');
  var noticeEl = document.getElementById('hrp-chat-notice');
  var urgentEl = document.getElementById('hrp-chat-urgent');
  var handoffLinks = document.getElementById('hrp-chat-handoff-links');
  var titleEl = document.getElementById('hrp-chat-title');
  var subtitle = root.querySelector('.hrp-chat-subtitle');

  // Fill config-driven copy.
  titleEl.textContent = CFG.brand.name + ' chat';
  noticeEl.textContent = CFG.assistant.notice;
  urgentEl.textContent = CFG.handoff.urgentLine;
  (CFG.handoff.methods || []).forEach(function (m, i) {
    if (i) handoffLinks.appendChild(document.createTextNode(' · '));
    var a = document.createElement('a');
    a.href = m.href;
    a.textContent = m.label;
    if (m.type === 'contact_form') a.href = m.href; // root-relative — resolves on the preview & live host
    handoffLinks.appendChild(a);
  });

  // Quick-question chips.
  (CFG.quickQuestionIds || []).forEach(function (id) {
    var f = byId[id];
    if (!f) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'hrp-chat-chip';
    b.textContent = f.question;
    b.addEventListener('click', function () { ask(f.question); });
    chipsEl.appendChild(b);
  });

  var opened = false;

  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function sourceLabel(url) {
    try { var u = new URL(url, location.href); return u.hostname + (u.pathname === '/' ? '/' : u.pathname); }
    catch (e) { return url; }
  }

  function addMessage(role, text, sourceUrl) {
    var msg = node('div', 'hrp-chat-msg ' + role);
    msg.appendChild(node('div', 'hrp-chat-bubble', text));
    if (sourceUrl && CFG.assistant.showSource) {
      var src = node('div', 'hrp-chat-source');
      src.appendChild(document.createTextNode('Source: '));
      var a = document.createElement('a');
      a.href = sourceUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = sourceLabel(sourceUrl);
      src.appendChild(a);
      msg.appendChild(src);
    }
    logEl.appendChild(msg);
    logEl.scrollTop = logEl.scrollHeight;
    return msg;
  }

  function addBot(f) { addMessage('assistant', f.answer, f.source); }
  function addFallback(text) { addMessage('assistant', text || CFG.assistant.fallback, null); }

  var HANDOFF_RE = /\b(human|person|someone|agent|representative|operator|talk to|speak to|call me|real person)\b/i;

  function ask(question) {
    var q = String(question || '').trim();
    if (!q) return;
    addMessage('user', q);
    if (HANDOFF_RE.test(q)) { addFallback(CFG.handoff.reply); return; }
    var res = matchScore(q);
    if (res.kind === 'answer') { addBot(res.faq); return; }
    if (res.kind === 'clarify') { addFallback(CFG.assistant.clarify); return; }
    addFallback(CFG.assistant.fallback);
  }

  function openPanel() {
    opened = true;
    panel.hidden = false;
    launcher.hidden = true;
    launcher.setAttribute('aria-expanded', 'true');
    if (!logEl.childNodes.length) addMessage('assistant', CFG.assistant.greeting, null);
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 30);
  }
  function closePanel() {
    opened = false;
    panel.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute('aria-expanded', 'false');
    placeLauncher();
    try { launcher.focus(); } catch (e) {}
  }

  launcher.addEventListener('click', openPanel);
  closeBtn.addEventListener('click', closePanel);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && opened) closePanel(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value.trim(); if (!v) return; input.value = ''; ask(v); });

  // Debug hook for the offline test harness (harmless; preview only).
  window.__HRP_CHAT_DEBUG__ = { matchScore: matchScore, tokenize: tokenize };

  // ---------- Launcher placement: bottom-left, lifted above the CookieYes bottom bar ----------
  // The live theme's own fixed call/send dock sits bottom-right; we deliberately avoid it.
  // Measured: a bottom-right launcher overlaps that dock; a launcher stacked above it overlaps
  // the full-width phone CTA on /faq/ at 390x844. Bottom-left is clear on all sampled pages.
  function cookieBarTop() {
    var el = document.querySelector('.cky-consent-container.cky-banner-bottom');
    if (!el || el.classList.contains('cky-hide')) return null;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return null;
    var r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || r.top >= window.innerHeight) return null;
    return r.top;
  }
  function placeLauncher() {
    if (opened) return;
    var top = cookieBarTop();
    var bottom = 16;
    if (top !== null) bottom = Math.max(16, Math.round(window.innerHeight - top + 12));
    launcher.style.bottom = bottom + 'px';
  }
  placeLauncher();
  window.addEventListener('resize', placeLauncher);
  window.addEventListener('load', placeLauncher);
  setTimeout(placeLauncher, 400);
  setTimeout(placeLauncher, 1500);
  try {
    new MutationObserver(function () { placeLauncher(); }).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'], subtree: true });
  } catch (e) {}
  setInterval(placeLauncher, 1500);

})();

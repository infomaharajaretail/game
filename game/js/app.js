/* =====================================================================
 * Little Hands – application logic
 * Modules (plain objects): Store, Progress, Home, Lesson, Board,
 * Tracer, Coach, Celebrate. Lesson content lives in lessons.js.
 * ===================================================================== */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const COVER_RADIUS = 9;     // how close (grid units) a finger must pass to "cover" a guide point
  const COVER_NEEDED = 0.7;   // share of each stroke that must be covered – forgiving on purpose
  const FREE_DRAW_LENGTH = 180; // ink length that completes a placeholder (free practice) lesson

  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    if (parent) parent.appendChild(n);
    return n;
  };
  const Sound = window.LittleHandsSound || { play() {}, speak() {}, autoDemo: true };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------------- Progress (localStorage, optional) ---------------- */
  const Progress = {
    key: "littleHandsProgress",
    data: {},
    load() { try { this.data = window.LittleHandsConfig.migrateProgress(JSON.parse(localStorage.getItem(this.key)), LITTLE_HANDS_LANGUAGES); } catch (e) { this.data = {}; } this.save(); },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* file:// may block storage – fine */ } },
    lang(code) { return (this.data[code] = this.data[code] || { done: {}, last: null }); },
    markDone(code, idx) { const l = this.lang(code); const isNew = !l.done[idx]; l.done[idx] = true; this.save(); return isNew; },
    stars(code) { return Object.keys(this.lang(code).done).length; },
    totalStars() { return LITTLE_HANDS_LANGUAGES.reduce((s, L) => s + this.stars(L.code), 0); },
    setLast(code, idx) { this.lang(code).last = idx; this.save(); }
  };

  /* ---------------- App state ---------------- */
  const State = { language: null, category: null, index: 0, showDirections: true, colour: "purple" };
  const lesson = () => State.language.lessons[State.index];

  /* ---------------- Home screen ---------------- */
  const Home = {
    render() {
      const wrap = $("language-cards");
      wrap.innerHTML = "";
      [["alphabets", "🔤 Alphabets"], ["numbers", "🔢 Numbers"]].forEach(([cat, title]) => {
      const list = LITTLE_HANDS_LANGUAGES.filter((L) => (L.category || "alphabets") === cat);
      if (!list.length) return;
      const h = document.createElement("h2");
      h.className = "col-12 category-title"; h.textContent = title;
      wrap.appendChild(h);
      list.forEach((L) => {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-lg-4";
        const btn = document.createElement("button");
        btn.className = "lang-card theme-" + L.theme;
        btn.setAttribute("aria-label", "Learn " + L.name);
        btn.innerHTML =
          '<span class="glyph" style="font-family:' + L.fontFamily.replace(/"/g, "'") + '">' + L.sample + "</span>" +
          '<span class="native" style="font-family:' + L.fontFamily.replace(/"/g, "'") + '">' + L.nativeLabel + "</span>" +
          '<span class="name">' + L.icon + ' ' + L.name + "</span>" +
          '<div class="stars-mini">⭐ ' + Progress.stars(L.code) + " / " + L.lessons.length + "</div>";
        btn.addEventListener("click", () => App.openLanguage(L.code));
        col.appendChild(btn);
        wrap.appendChild(col);
      });
      });
    }
  };

  /* ---------------- Board: draws grid, guide, directions ---------------- */
  const Board = {
    svg: null, guidePaths: [],
    init() { this.svg = $("trace-svg"); this.drawGrid(); },
    drawGrid() {
      const g = $("layer-grid");
      [15, 85].forEach((y) => el("line", { x1: 4, x2: 96, y1: y, y2: y, class: "grid-line" }, g));
      el("line", { x1: 4, x2: 96, y1: 50, y2: 50, class: "grid-mid" }, g);
    },
    render(L) {
      ["layer-guide", "layer-directions", "layer-replay", "layer-ink"].forEach((id) => ($(id).innerHTML = ""));
      this.guidePaths = [];
      const guide = $("layer-guide");
      if (L.placeholder || !L.strokes.length) {
        // Faint reference glyph only – NOT used as writing instructions.
        const t = el("text", { x: 50, y: 50, "text-anchor": "middle", "dominant-baseline": "central", class: "ref-glyph", "font-size": 56 }, guide);
        t.style.fontFamily = State.language.fontFamily;
        t.textContent = L.letter;
        // Native conjuncts/signs vary in width; fit their actual rendered bounds.
        const fit = () => { if (!t.isConnected) return; const box = t.getBBox(); if (box.width > 84 || box.height > 76) t.setAttribute("font-size", 56 * Math.min(84 / box.width, 76 / box.height)); };
        fit(); if (document.fonts) document.fonts.ready.then(fit);
        return;
      }
      L.strokes.forEach((s) => el("path", { d: s.path, class: "guide-bg" }, guide));
      L.strokes.forEach((s) => this.guidePaths.push(el("path", { d: s.path, class: "guide-path" }, guide)));
      const dirs = $("layer-directions");
      L.strokes.forEach((s, i) => {
        const p = this.guidePaths[i];
        const len = p.getTotalLength();
        // Direction arrow: short dashed curve offset beside the start of the stroke.
        const a = p.getPointAtLength(Math.min(len * 0.15, 6));
        const b = p.getPointAtLength(Math.min(len * 0.45, 22));
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        const ox = (-dy / d) * 6, oy = (dx / d) * 6;
        el("path", { d: `M${a.x + ox} ${a.y + oy} L${b.x + ox} ${b.y + oy}`, class: "dir-arrow", "marker-end": "url(#arrowhead)" }, dirs);
      });
      // End dots first, then start dots on top, with stroke numbers.
      L.strokes.forEach((s) => el("circle", { cx: s.end.x, cy: s.end.y, r: 1.8, class: "end-dot" }, guide));
      L.strokes.forEach((s) => {
        el("circle", { cx: s.start.x, cy: s.start.y, r: 3.2, class: "start-dot" }, guide);
        el("text", { x: s.start.x, y: s.start.y, class: "stroke-num" }, guide).textContent = s.number;
      });
    },
    /** Animate each stroke being written, one after another. */
    replay() {
      const layer = $("layer-replay");
      layer.innerHTML = "";
      let delay = 0;
      this.guidePaths.forEach((gp) => {
        const len = gp.getTotalLength();
        const p = el("path", { d: gp.getAttribute("d"), class: "replay-path" }, layer);
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
        p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, delay, fill: "forwards", easing: "ease-in-out" });
        delay += 1000;
      });
      setTimeout(() => (layer.innerHTML = ""), delay + 800);
    }
  };

  /* ---------------- Tracer: pointer events + coverage ---------------- */
  const Tracer = {
    active: new Map(), // pointerId -> { path, d, last }
    samples: [],       // per stroke: [{x,y,hit}]
    inkLength: 0, completed: false,
    init() {
      const svg = Board.svg;
      svg.addEventListener("pointerdown", (e) => this.down(e));
      svg.addEventListener("pointermove", (e) => this.move(e));
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => svg.addEventListener(t, (e) => this.up(e)));
      // Stop page scroll / zoom gestures on iOS while tracing.
      svg.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
      svg.addEventListener("contextmenu", (e) => e.preventDefault()); // long-press menu on Android
      // Re-measure after rotation / resize so the finger stays under the ink.
      window.addEventListener("resize", () => { this.ctm = null; });
    },
    reset() {
      this.active.clear();
      this.inkLength = 0;
      this.completed = false;
      this.samples = Board.guidePaths.map((p) => {
        const len = p.getTotalLength(), n = Math.max(6, Math.round(len / 3)), pts = [];
        for (let i = 0; i <= n; i++) { const q = p.getPointAtLength((len * i) / n); pts.push({ x: q.x, y: q.y, hit: false }); }
        return pts;
      });
    },
    ctm: null,
    toSvg(e) {
      if (!this.ctm) { const matrix = Board.svg.getScreenCTM(); if (!matrix) return { x: 0, y: 0 }; this.ctm = matrix.inverse(); }
      const pt = Board.svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      return pt.matrixTransform(this.ctm);
    },
    down(e) {
      e.preventDefault();
      if (e.pointerType === "mouse" && e.button !== 0) return;
      // One finger at a time: a resting palm or second finger must not scribble.
      if (e.pointerType === "touch" && [...this.active.values()].some((a) => a.type === "touch")) return;
      this.ctm = null; // page may have scrolled since the last stroke
      Hints.onDraw();
      Board.svg.setPointerCapture(e.pointerId);
      Coach.stopHand();
      const p = this.toSvg(e);
      const d = `M${p.x.toFixed(1)} ${p.y.toFixed(1)} L${(p.x + 0.01).toFixed(2)} ${p.y.toFixed(1)}`;
      const path = el("path", { d, class: "ink ink-" + State.colour }, $("layer-ink"));
      this.active.set(e.pointerId, { path, d, last: p, type: e.pointerType });
      this.cover(p);
    },
    move(e) {
      const s = this.active.get(e.pointerId);
      if (!s) return;
      const coalesced = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      const events = coalesced.length ? coalesced : [e];
      events.forEach((ev) => {
        const p = this.toSvg(ev);
        const dist = Math.hypot(p.x - s.last.x, p.y - s.last.y);
        if (dist < 0.4) return;
        s.d += ` L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        this.inkLength += dist;
        s.last = p;
        this.cover(p);
      });
      s.path.setAttribute("d", s.d);
    },
    up(e) {
      // Keep the drawn path – only forget the live pointer.
      if (!this.active.has(e.pointerId)) return;
      this.active.delete(e.pointerId);
      this.check();
      if (!this.completed && !this.active.size) Hints.onPause();
    },
    cover(p) {
      this.samples.forEach((pts) => pts.forEach((q) => { if (!q.hit && Math.hypot(q.x - p.x, q.y - p.y) < COVER_RADIUS) q.hit = true; }));
    },
    /** Index of the first stroke not yet traced enough, or -1. */
    nextStroke() { return this.samples.findIndex((_, i) => !this.strokeDone(i)); },
    strokeDone(i) { const pts = this.samples[i]; return pts.filter((q) => q.hit).length / pts.length >= COVER_NEEDED; },
    check() {
      if (this.completed) return;
      const L = lesson();
      let finished;
      if (!this.samples.length) {
        finished = this.inkLength >= FREE_DRAW_LENGTH;
      } else {
        this.samples.forEach((_, i) => Board.guidePaths[i].classList.toggle("done", this.strokeDone(i)));
        finished = this.samples.every((_, i) => this.strokeDone(i));
      }
      if (finished) { this.completed = true; const id = lesson().id; clearTimeout(Celebrate.timer); Celebrate.timer = setTimeout(() => { if (Tracer.completed && lesson().id === id && $("learn-screen").classList.contains("active")) Celebrate.show(); }, 350); }
      else if (Math.random() < 0.35) { Coach.say(pick(State.language.ui.praise)); Sound.speak(); }
    }
  };

  /* ---------------- Coach: mascot + demo hand ---------------- */
  const Coach = {
    handTimer: null, anim: null,
    say(msg, hint) { const b = $("mascot-bubble"); b.textContent = msg; b.classList.toggle("hint", !!hint); b.classList.remove("say"); void b.offsetWidth; b.classList.add("say"); },
    /** Show a pointing hand travelling along stroke 1..n, one at a time. */
    demo() {
      this.stopHand();
      if (!Board.guidePaths.length) { this.say(State.language.ui.freeDraw); return; }
      const layer = $("layer-hand");
      const hand = el("text", { class: "hand" }, layer);
      hand.textContent = "👆";
      let i = 0, t0 = null;
      const step = (ts) => {
        const p = Board.guidePaths[i];
        if (!p) { this.stopHand(); return; }
        if (t0 === null) t0 = ts;
        const k = Math.min(1, (ts - t0) / 1400);
        const q = p.getPointAtLength(p.getTotalLength() * k);
        // Offset so the fingertip (not the emoji body) sits on the line.
        hand.setAttribute("x", q.x - 4); hand.setAttribute("y", q.y + 10);
        if (k >= 1) { i++; t0 = ts + 400; }
        this.anim = requestAnimationFrame((n) => (n < t0 ? (this.anim = requestAnimationFrame(step)) : step(n)));
      };
      this.anim = requestAnimationFrame(step);
    },
    stopHand() { cancelAnimationFrame(this.anim); clearTimeout(this.handTimer); $("layer-hand").innerHTML = ""; },
    /** Show the hand once, shortly after a lesson opens, only if the child hasn't started. */
    scheduleDemo() {
      clearTimeout(this.handTimer);
      this.handTimer = setTimeout(() => { if (Sound.autoDemo && !$("layer-ink").childNodes.length && !Tracer.active.size) this.demo(); }, 2200);
    }
  };

  /* ---------------- Hints: gentle AI prompt when a child pauses ---------------- */
  const HINT_PAUSE_MS = 4500;   // stillness after lifting the finger before a hint
  const HINT_IDLE_MS = 9000;    // no drawing at all after a lesson opens
  const HINT_GAP_MS = 15000;    // never hint more often than this
  const HINT_MAX = 3;           // per lesson visit
  const Hints = {
    key: "littleHandsHints", on: true, timer: null, last: 0, count: 0, seq: 0,
    load() { try { this.on = localStorage.getItem(this.key) !== "off"; } catch (e) { /* fine */ } this.sync(); },
    toggle() {
      this.on = !this.on;
      try { localStorage.setItem(this.key, this.on ? "on" : "off"); } catch (e) { /* fine */ }
      this.sync();
      if (!this.on) this.cancel();
    },
    sync() { $("btn-hints").setAttribute("aria-pressed", String(this.on)); },
    cancel() { clearTimeout(this.timer); this.seq++; document.querySelectorAll(".start-dot.nudge").forEach((d) => d.classList.remove("nudge")); },
    startLesson() { this.cancel(); this.count = 0; this.arm(HINT_IDLE_MS); },
    onDraw() { this.cancel(); },
    onPause() { this.arm(HINT_PAUSE_MS); },
    arm(ms) {
      clearTimeout(this.timer);
      if (!this.on) return;
      this.timer = setTimeout(() => this.fire(), ms);
    },
    fire() {
      if (!this.on || Tracer.completed || Tracer.active.size || !$("celebrate").hidden) return;
      if (this.count >= HINT_MAX || Date.now() - this.last < HINT_GAP_MS) return;
      this.count++; this.last = Date.now();
      const L = lesson(), Lang = State.language;
      const free = !Tracer.samples.length;
      const idx = free ? -1 : Math.max(0, Tracer.nextStroke());
      if (idx >= 0) { const dot = document.querySelectorAll("#layer-guide .start-dot")[idx]; if (dot) dot.classList.add("nudge"); }
      const mySeq = ++this.seq;
      const fallback = this.local(Lang, idx);
      (location.hostname.endsWith("lovable.app") || location.hostname === "localhost" ? fetch("/api/hint", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: Lang.name, letter: L.letter, word: L.word, strokeNumber: idx + 1, strokeCount: Tracer.samples.length, free: free })
      }) : Promise.resolve(null))
        .then((r) => (r && r.ok ? r.json() : null))
        .catch(() => null) // offline or GitHub Pages: no hint service
        .then((res) => {
          if (mySeq !== this.seq || Tracer.completed) return; // child started drawing again
          Coach.say(res && res.hint ? res.hint : fallback, true);
        });
    },
    local(Lang, idx) {
      if (idx < 0) return Lang.ui.freeDraw;
      return Lang.code === "en" ? "Find green dot number " + (idx + 1) + " and slide along!" : Lang.ui.instructions;
    }
  };

  /* ---------------- Celebration ---------------- */
  const Celebrate = {
    show() {
      const ui = State.language.ui;
      const isNew = Progress.markDone(State.language.code, lesson().id);
      $("celebrate-title").textContent = pick(ui.praise);
      $("celebrate-sub").textContent = ui.done + " " + ui.another;
      $("celebrate").hidden = false;
      $("btn-celebrate-next").focus();
      this.confetti();
      Sound.play("success");
      setTimeout(() => { if (!$("celebrate").hidden) { Sound.play("stars"); Sound.speak(Math.random() < 0.5 ? 0 : 3); } }, 900);
      if (isNew) { const sc = document.querySelector(".star-counter"); sc.classList.remove("bump"); void sc.offsetWidth; sc.classList.add("bump"); }
      Lesson.updateHeader();
    },
    hide() { clearTimeout(this.timer); $("celebrate").hidden = true; $("confetti").innerHTML = ""; },
    confetti() {
      const box = $("confetti"); box.innerHTML = "";
      const bits = ["⭐", "🌟", "✨", "🎈", "💖", "🎉"];
      for (let i = 0; i < 28; i++) {
        const s = document.createElement("span");
        s.className = "confetti"; s.textContent = pick(bits);
        s.style.left = Math.random() * 100 + "vw";
        s.style.animationDuration = 2 + Math.random() * 2 + "s";
        s.style.animationDelay = Math.random() * 0.8 + "s";
        box.appendChild(s);
      }
    }
  };

  /* ---------------- Lesson screen rendering ---------------- */
  const Lesson = {
    render() {
      const Lang = State.language, L = lesson();
      Celebrate.hide(); Sound.stopPronunciation(); $("colour-palette").hidden = true; $("btn-colour").setAttribute("aria-expanded", "false"); $("pronunciation-status").textContent = "";
      const font = Lang.fontFamily;
      document.documentElement.lang = Lang.code;
      $("big-letter").textContent = L.letter; $("big-letter").style.fontFamily = font;
      $("word-image").textContent = L.image;
      $("word-image").classList.toggle("many", Array.from(L.image).length > 2);
      const wt = $("word-text"); wt.style.fontFamily = font; wt.innerHTML = "";
      if (Lang.code === "en" && L.word.startsWith(L.letter)) {
        const f = document.createElement("span"); f.className = "first"; f.textContent = L.word[0];
        wt.append(f, L.word.slice(1));
      } else wt.textContent = L.word;
      $("word-meaning").textContent = (L.exampleMode === "family" ? "Family word · " : "") + (L.meaning !== L.word ? L.meaning : "");
      const free = L.placeholder || !L.strokes.length;
      $("instructions-text").textContent = free ? Lang.ui.freeDraw : Lang.ui.instructions;
      $("instructions-text").style.fontFamily = font;
      const note = $("placeholder-note"); note.hidden = !free || !Lang.ui.placeholderNote; note.textContent = Lang.ui.placeholderNote;
      $("trace-svg").setAttribute("aria-label", "Writing area for letter " + L.letter + ". Trace it with your finger or mouse.");
      Board.render(L);
      Tracer.reset();
      Coach.say(pick(Lang.ui.praise.slice(2)) );
      $("btn-prev").disabled = State.category.lessonIds.indexOf(L.id) === 0;
      $("btn-replay").disabled = free; $("btn-arrows").disabled = free;
      Progress.setLast(Lang.code, L.id);
      this.updateHeader();
      Coach.scheduleDemo();
      Hints.startLesson();
      Sound.pronounce(Lang, L);
    },
    updateHeader() {
      const Lang = State.language, total = State.category.lessonIds.length;
      $("lang-badge").textContent = Lang.nativeLabel;
      $("lesson-label").textContent = "Lesson " + (State.category.lessonIds.indexOf(lesson().id) + 1) + " / " + total;
      const done = State.category.lessonIds.filter((id) => Progress.lang(Lang.code).done[id]).length;
      const pct = Math.round((done / total) * 100);
      $("progress-bar").style.width = pct + "%";
      $("progress-bar").setAttribute("aria-valuenow", pct);
      $("star-count").textContent = Progress.stars(Lang.code);
    },
    go(delta) {
      const ids = State.category.lessonIds, n = ids.length;
      const id = ids[(ids.indexOf(lesson().id) + delta + n) % n];
      State.index = State.language.lessons.findIndex((l) => l.id === id);
      Coach.stopHand();
      this.render();
    }
  };

  /* ---------------- App controller ---------------- */
  const App = {
    show(screenId) {
      document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === screenId));
      window.scrollTo(0, 0);
    },
    openLanguage(code) {
      State.language = LITTLE_HANDS_LANGUAGES.find((l) => l.code === code);
      if (!State.language) return;
      this.leaveLesson();
      $("category-heading").textContent = State.language.nativeLabel;
      $("category-heading").style.fontFamily = State.language.fontFamily;
      const wrap = $("category-cards"); wrap.innerHTML = "";
      State.language.categories.forEach((category) => {
        const b = document.createElement("button"); b.className = "selection-card theme-" + State.language.theme;
        const title = document.createElement("strong"); title.textContent = category.name; title.style.fontFamily = State.language.fontFamily;
        const subtitle = document.createElement("span"); subtitle.textContent = category.english;
        const count = document.createElement("small"); count.textContent = category.lessonIds.length + " characters";
        b.append(title, subtitle, count); b.onclick = () => this.openCategory(category.id); wrap.append(b);
      });
      this.show("category-screen"); $("category-back").focus();
    },
    openCategory(id) {
      const c = State.language.categories.find((category) => category.id === id); if (!c) return;
      if (c.language) { State.language = LITTLE_HANDS_LANGUAGES.find((l) => l.code === c.language); return this.openCategory("numbers"); }
      State.category = c; this.leaveLesson();
      $("letters-heading").textContent = c.name; $("letters-heading").style.fontFamily = State.language.fontFamily;
      $("letters-count").textContent = c.lessonIds.length + " characters";
      const wrap = $("letter-grid"); wrap.innerHTML = "";
      const groups = c.families || [{ label: "", lessonIds: c.lessonIds }];
      groups.forEach((group) => {
        if (group.label) { const h = document.createElement("h3"); h.className = "family-heading"; h.textContent = group.label; h.style.fontFamily = State.language.fontFamily; wrap.append(h); }
        group.lessonIds.forEach((lessonId) => {
          const l = State.language.lessons.find((item) => item.id === lessonId);
          const b = document.createElement("button"); b.className = "letter-tile"; b.style.fontFamily = State.language.fontFamily;
          b.textContent = l.letter; b.setAttribute("aria-label", "Practise " + l.letter); b.dataset.lessonId = l.id;
          if (Progress.lang(State.language.code).done[l.id]) { const star = document.createElement("span"); star.className = "tile-star"; star.textContent = "⭐"; b.append(star); }
          b.onclick = () => this.openLesson(l.id); wrap.append(b);
        });
      }); this.show("letters-screen"); $("letters-back").focus();
    },
    openLesson(id) {
      State.index = State.language.lessons.findIndex((l) => l.id === id); if (State.index < 0) return;
      this.show("learn-screen"); Lesson.render(); $("btn-letters").focus();
    },
    leaveLesson() { Hints.cancel(); Coach.stopHand(); Celebrate.hide(); Sound.stopPronunciation(); Tracer.active.clear(); },
    goHome() { this.leaveLesson(); document.documentElement.lang = "en"; Home.render(); this.show("home-screen"); },
    colours() {
      try { const saved = localStorage.getItem("littleHandsColour"); if (window.LittleHandsConfig.colours.includes(saved)) State.colour = saved; } catch (e) { /* storage optional */ }
      window.LittleHandsConfig.colours.forEach((colour) => {
        const b = document.createElement("button"); b.className = "colour-swatch ink-choice-" + colour; b.title = colour; b.setAttribute("aria-label", colour + " drawing colour");
        b.setAttribute("aria-pressed", String(State.colour === colour));
        b.onclick = () => { State.colour = colour; try { localStorage.setItem("littleHandsColour", colour); } catch (e) { /* optional */ }
          $("colour-palette").querySelectorAll("button").forEach((btn) => btn.setAttribute("aria-pressed", String(btn === b)));
          $("colour-palette").hidden = true; $("btn-colour").setAttribute("aria-expanded", "false"); };
        $("colour-palette").append(b);
      });
    },
    bindControls() {
      $("btn-home").onclick = () => this.goHome();
      $("btn-letters").onclick = () => this.openCategory(State.category.id);
      $("category-back").onclick = () => this.goHome();
      $("letters-back").onclick = () => this.openLanguage(State.language.code);
      $("btn-pronounce").onclick = () => Sound.pronounce(State.language, lesson());
      $("btn-colour").onclick = () => { const palette = $("colour-palette"); palette.hidden = !palette.hidden; $("btn-colour").setAttribute("aria-expanded", String(!palette.hidden)); };
      $("btn-prev").onclick = () => { Sound.play("back"); Lesson.go(-1); };
      $("btn-next").onclick = () => { Sound.play("click"); Lesson.go(1); };
      $("btn-clear").onclick = () => { Sound.play("clear"); $("layer-ink").innerHTML = ""; Tracer.reset(); Hints.startLesson(); Board.guidePaths.forEach((p) => p.classList.remove("done")); Coach.say(State.language.ui.praise[2]); };
      $("btn-replay").onclick = () => { Coach.stopHand(); Board.replay(); };
      $("btn-help").onclick = () => Coach.demo();
      $("btn-hints").onclick = () => Hints.toggle();
      $("btn-arrows").onclick = (e) => {
        State.showDirections = !State.showDirections;
        e.currentTarget.setAttribute("aria-pressed", String(State.showDirections));
        Board.svg.classList.toggle("hide-directions", !State.showDirections);
      };
      $("btn-again").onclick = () => { Celebrate.hide(); Lesson.render(); };
      $("btn-celebrate-next").onclick = () => { Sound.play("click"); Celebrate.hide(); Lesson.go(1); };
      document.addEventListener("keydown", (e) => {
        if (!$("learn-screen").classList.contains("active")) return;
        if (e.key === "Escape" && !$("celebrate").hidden) Celebrate.hide();
        if (!$("celebrate").hidden) return;
        if (!$("settings").hidden) return;
        if (e.key === "ArrowRight") { Sound.play("click"); Lesson.go(1); }
        if (e.key === "ArrowLeft") { Sound.play("back"); Lesson.go(-1); }
      });
    },
    init() {
      Progress.load();
      Board.init();
      Tracer.init();
      this.bindControls();
      this.colours();
      Hints.load();
      Home.render();
    }
  };

  document.addEventListener("DOMContentLoaded", () => App.init());
})();

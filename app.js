(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) document.documentElement.classList.add("static");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const inv = (a, b, p) => clamp((p - a) / (b - a));
  const eInOut = t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  const mix = (a, b, t) => a + (b - a) * t;
  const progress = el => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));

  const track = window.gspTrack; // medición y consentimiento de cookies: medicion.js

  /* ---------- Volti ---------- */
  const VOLTI = `<svg viewBox="0 0 300 400" aria-hidden="true">
  <defs>
    <linearGradient id="vFrame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F9FB"/><stop offset="1" stop-color="#AFBECA"/></linearGradient>
    <linearGradient id="vCell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2C7DA8"/><stop offset="1" stop-color="#12476A"/></linearGradient>
    <linearGradient id="vHead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B5B82"/><stop offset="1" stop-color="#0A334B"/></linearGradient>
    <radialGradient id="vScreen" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#0F4462"/><stop offset="1" stop-color="#041722"/></radialGradient>
    <radialGradient id="vHand" cx=".35" cy=".3"><stop offset="0" stop-color="#FFD866"/><stop offset="1" stop-color="#F3A10E"/></radialGradient>
    <clipPath id="vPanelClip"><rect x="80" y="176" width="140" height="124" rx="10"/></clipPath>
    <filter id="vGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <ellipse class="v-shadow" cx="150" cy="388" rx="80" ry="9" fill="#061F2E" opacity=".22"/>
  <g class="v-body">
    <g class="v-leg v-leg-l"><rect x="112" y="296" width="24" height="54" rx="10" fill="#2C6E94"/><rect x="112" y="318" width="24" height="6" fill="#3A7CA5"/><rect x="98" y="344" width="50" height="24" rx="12" fill="#FAB91C"/><rect x="104" y="347" width="26" height="6" rx="3" fill="#fff" opacity=".45"/></g>
    <g class="v-leg v-leg-r"><rect x="164" y="296" width="24" height="54" rx="10" fill="#2C6E94"/><rect x="164" y="318" width="24" height="6" fill="#3A7CA5"/><rect x="152" y="344" width="50" height="24" rx="12" fill="#FAB91C"/><rect x="158" y="347" width="26" height="6" rx="3" fill="#fff" opacity=".45"/></g>
    <g class="v-arm v-arm-l"><path d="M84 198 Q64 230 58 262" stroke="#3A7CA5" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M80 204 Q64 230 60 254" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".25"/><circle cx="57" cy="270" r="16" fill="url(#vHand)"/><circle cx="52" cy="264" r="4" fill="#fff" opacity=".6"/><circle cx="84" cy="198" r="11" fill="#2C6E94"/></g>
    <g class="v-arm v-arm-r"><path d="M216 198 Q236 230 242 262" stroke="#3A7CA5" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M212 204 Q228 230 232 254" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".25"/><circle cx="243" cy="270" r="16" fill="url(#vHand)"/><circle cx="238" cy="264" r="4" fill="#fff" opacity=".6"/><circle cx="216" cy="198" r="11" fill="#2C6E94"/></g>
    <rect x="134" y="148" width="32" height="24" rx="4" fill="#5B6B75"/><path d="M134 156h32M134 164h32" stroke="#4A5963" stroke-width="2"/>
    <rect x="70" y="166" width="160" height="144" rx="18" fill="url(#vFrame)"/>
    <rect x="80" y="176" width="140" height="124" rx="10" fill="#0A334B"/>
    <g clip-path="url(#vPanelClip)">
      ${[0, 1, 2, 3].map(c => [0, 1, 2].map(r => `<rect x="${84 + c * 34}" y="${180 + r * 40}" width="31" height="37" rx="3" fill="url(#vCell)"/><path d="M${99.5 + c * 34} ${180 + r * 40}v37M${84 + c * 34} ${198.5 + r * 40}h31" stroke="#0A334B" stroke-width="1.2" opacity=".5"/>`).join("")).join("")}
      <polygon class="v-sheen" points="120,170 160,170 110,306 70,306" fill="#fff" opacity=".16"/>
    </g>
    <g fill="#FAB91C"><polygon points="190,168 198,168 193,175 185,175"/><polygon points="202,168 210,168 205,175 197,175"/><polygon points="214,168 222,168 217,175 209,175"/></g>
    <g class="v-charge"><rect x="131" y="302" width="11" height="5" rx="2" fill="#1F5F82"/><rect x="145" y="302" width="11" height="5" rx="2" fill="#1F5F82"/><rect x="159" y="302" width="11" height="5" rx="2" fill="#1F5F82"/></g>
    <g class="v-head">
      <line x1="150" y1="40" x2="150" y2="22" stroke="#0A334B" stroke-width="5" stroke-linecap="round"/>
      <circle class="v-bulb-glow" cx="150" cy="18" r="16" fill="#FAB91C" opacity=".35"/>
      <circle cx="150" cy="18" r="9" fill="#FAB91C"/><circle cx="147" cy="15" r="3" fill="#fff" opacity=".7"/>
      <rect x="56" y="78" width="18" height="42" rx="8" fill="#FAB91C"/><rect x="226" y="78" width="18" height="42" rx="8" fill="#FAB91C"/>
      <rect x="66" y="38" width="168" height="120" rx="38" fill="url(#vHead)" stroke="#3A7CA5" stroke-width="2.5"/>
      <path d="M90 50 Q120 42 160 44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".16"/>
      <rect x="82" y="56" width="136" height="84" rx="26" fill="url(#vScreen)"/>
      <path d="M96 70 Q104 62 116 61" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".14"/>
      <g class="v-eyes" filter="url(#vGlow)">
        <rect class="v-eye" x="110" y="78" width="24" height="32" rx="12" fill="#FAB91C"/>
        <rect class="v-eye" x="166" y="78" width="24" height="32" rx="12" fill="#FAB91C"/>
        <path class="v-eyes-happy" d="M108 100 Q122 82 136 100 M164 100 Q178 82 192 100" stroke="#FAB91C" stroke-width="7" fill="none" stroke-linecap="round"/>
      </g>
      <circle cx="100" cy="122" r="6" fill="#F39200" opacity=".55"/><circle cx="200" cy="122" r="6" fill="#F39200" opacity=".55"/>
      <g filter="url(#vGlow)">
        <path class="v-mouth" d="M132 120 Q150 134 168 120" stroke="#FAB91C" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse class="v-mouth-open" cx="150" cy="124" rx="13" ry="9" fill="#FAB91C"/>
      </g>
    </g>
  </g></svg>`;
  $$("[data-volti]").forEach(el => (el.innerHTML = VOLTI));

  // Un solo Volti viaja por toda la página. volti3d.js lee este estado y lo dibuja en 3D;
  // si no hay WebGL o se pide menos movimiento, queda el dibujo (SVG) en el mismo lugar.
  const POSES = ["pose-wave", "pose-point", "pose-cheer", "pose-think", "pose-present"];
  const VS = (window.VS = { talk: false, pose: "wave", happy: false, sunny: true, side: 1, move: 0, look: null, off: reduce });
  const vstage = $("#vstage"), drawn = $(".volti", vstage);
  function setPose(name, { happy = false, charging = false } = {}) {
    VS.pose = name; VS.happy = happy;
    drawn.classList.remove(...POSES);
    drawn.classList.add("pose-" + name);
    drawn.classList.toggle("is-happy", happy);
    drawn.classList.toggle("is-charging", charging);
  }

  /* ---------- Voz (audios de ElevenLabs) y subtítulos ---------- */
  // Cada frase busca assets/voz/<clave>.mp3 (ver GUION-VOZ.md). Si el archivo no existe, Volti la muestra escrita al ritmo de lectura.
  // Una sola voz a la vez: cada frase nueva reemplaza a la anterior.
  let sayF = 0; // cuánto va de la frase en curso (0 a 1)
  let voiceOn = true, unlocked = false, unlockedAt = 0, unlocking = false, endVoice = null, voiceTok = 0, sayTok = 0, cur = null, speaking = false, restT;
  const player = new Audio(), clips = new Map();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  try { navigator.audioSession.type = "playback"; } catch {} // iPhone: que suene aunque el botón lateral esté en silencio
  // Deja los audios en la memoria del navegador antes de que toquen. Suenan desde su dirección normal: es lo que mejor aguanta Safari.
  const vozUrl = k => `assets/voz/${k}.mp3`, tibios = new Set();
  function warm(keys) { keys.forEach(k => { if (k && !tibios.has(k)) { tibios.add(k); fetch(vozUrl(k)).catch(() => tibios.delete(k)); } }); }
  // Une las piezas de una cifra (assets/voz/n/) en un solo audio. Son MP3 sin cabeceras: se pueden pegar byte a byte.
  function warmNum(keys) {
    const id = "n:" + keys.join("+");
    if (!clips.has(id)) clips.set(id, Promise.all(keys.map(k => fetch(`assets/voz/n/${k}.mp3`).then(r => (r.ok ? r.arrayBuffer() : Promise.reject()))))
      .then(bs => URL.createObjectURL(new Blob(bs, { type: "audio/mpeg" }))).catch(() => null));
    return id;
  }
  function stopVoice() { voiceTok++; unlocking || player.pause(); /* pausar aquí cortaría el permiso de sonido que se está pidiendo */ endVoice?.(false); }
  // Resuelve true si el audio sonó completo.
  function playVoice(key) {
    stopVoice();
    const tok = voiceTok;
    return new Promise(res => {
      let pos = -1, fijo = 0;
      const vigila = setInterval(() => { // si el audio se queda pegado (mala señal, llamada, Siri), Volti sigue por escrito y no se traba
        if (document.hidden) return;
        if (player.currentTime !== pos) { pos = player.currentTime; fijo = 0; }
        else if (++fijo > 5) { player.pause(); endVoice?.(false); }
      }, 1000);
      endVoice = ok => { endVoice = null; speaking = false; clearInterval(vigila); res(ok); };
      if (!voiceOn || !unlocked || !key) return endVoice(false);
      Promise.resolve(key.startsWith("n:") ? clips.get(key) : vozUrl(key)).then(url => {
        if (tok !== voiceTok) return;
        if (!url) return endVoice(false);
        player.src = url;
        player.onended = () => tok === voiceTok && endVoice?.(true);
        player.play().then(() => (speaking = tok === voiceTok)).catch(e => tok === voiceTok && noSuena(e));
      });
    });
  }
  // El navegador quitó el permiso de sonido: el próximo toque lo vuelve a pedir.
  function noSuena(e) {
    if (e.name === "NotAllowedError") { unlocked = false; GESTURES.forEach(g => addEventListener(g, unlock, true)); capUI(); }
    endVoice?.(false);
  }

  const cap = $("#cap"), capText = $("#capText"), capSr = $("#capSr"), capFx = $("#capFx"), capCue = $("#capCue"), capCueT = $("#capCueT");
  const helloBtn = $("#helloBtn"), hello = $("#hello");
  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  // El audio dice los números en palabras; en pantalla se leen mejor en cifras.
  const SHOW = [[/mil setecientos quince/g, "1715"], [/veinte por ciento/g, "20 %"], [/treinta días/g, "30 días"], [/veinticinco años/g, "25 años"],
    [/cinco años/g, "5 años"], [/estrato cinco o seis/g, "estrato 5 o 6"], [/tres a cuatro meses/g, "3 a 4 meses"], [/kilovatios hora/g, "kWh"]];
  // "*énfasis*" y "**clave**" marcan las palabras que se destacan en el subtítulo.
  function mark(text) {
    let cls = "";
    const out = [];
    text.split(/(\*\*|\*)/).forEach(part => {
      if (part === "**") cls = cls === "key" ? "" : "key";
      else if (part === "*") cls = cls === "em" ? "" : "em";
      else part.split(/\s+/).filter(Boolean).forEach(w => (/^[.,;:!?)»]+$/.test(w) && out.length ? (out[out.length - 1].w += w) : out.push({ w, cls })));
    });
    return out;
  }
  // Lo que Volti está señalando en la página mientras habla.
  let spotEl = null;
  function spot(sel) {
    spotEl?.classList.remove("spot");
    spotEl = !sel ? null : typeof sel !== "string" ? sel : $(sel, zoneEl(guideOpen ? null : zone)) || $(sel);
    spotEl?.classList.add("spot");
    lookAt();
  }
  function lookAt() {
    const r = spotEl?.getBoundingClientRect();
    VS.look = r && r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
  }
  // Dice una frase: las palabras aparecen al ritmo de la voz. Devuelve false si otra frase la interrumpió.
  async function say(l) {
    const t = ++sayTok, raw = typeof l.t === "function" ? l.t() : l.t;
    const text = SHOW.reduce((s, [a, b]) => s.replace(a, b), raw), ws = mark(text), plain = text.replace(/\*/g, "");
    let total = 0;
    const at = ws.map(o => { const a = total; total += o.w.length + 1; return a; });
    capText.innerHTML = ws.map(o => `<span class="w${o.cls ? " " + o.cls : ""}">${esc(o.w)}</span>`).join(" ");
    capSr.textContent = plain;
    capFx.innerHTML = l.fx ? l.fx() : "";
    if (l.pose) setPose(...l.pose);
    spot(l.spot);
    glideNow();
    const spans = [...capText.children], est = raw.length * 62 + 300;
    const reveal = f => spans.forEach((s, i) => s.classList.toggle("in", at[i] / total <= f));
    let mode = voiceOn && unlocked && l.k ? "audio" : "read", r0 = performance.now();
    reveal(reduce ? 1 : 0);
    VS.talk = true; drawn.classList.add("is-talking");
    sayF = 0;
    const timer = reduce ? 0 : setInterval(() => t === sayTok && reveal(sayF = clamp(mode === "read" ? (performance.now() - r0) / est
      : speaking && player.duration ? (player.currentTime + 0.12) / player.duration : 0)), 70);
    const nk = l.num && mode === "audio" ? warmNum(l.num()) : null; // la cifra se prepara mientras suena la frase
    const played = await playVoice(l.k);
    if (played && nk && t === sayTok) {
      clearInterval(timer); reveal(1);
      l.heard = await playVoice(nk);
      if (!l.heard && t === sayTok) for (const k of l.num()) if (!(l.heard = await playVoice("n/" + k))) break; // la cifra unida no sonó: pieza por pieza
    }
    if (!played && t === sayTok) { // sin audio: tiempo para leer
      if (mode === "audio") { mode = "read"; r0 = performance.now(); }
      await wait(Math.max(0, est - (performance.now() - r0)));
    }
    clearInterval(timer);
    if (t !== sayTok) return false;
    reveal(1);
    VS.talk = false; drawn.classList.remove("is-talking");
    return true;
  }
  // Dice varias frases seguidas; se detiene si empieza otra narración.
  // Cada frase es { k: audio, t: texto, on: acción, spot: qué señala, pose, fx: gráfico del subtítulo }.
  // opt: { cue: texto del botón al terminar, go: qué hace ese botón, end: acción al terminar }.
  // Lo que ya se oyó completo no se repite al volver a pasar: Volti queda ahí, callado, con su botón.
  const oidas = new Set(), clave = () => (guideOpen ? "guia" : zone === "calculadora" ? zone + calcStep : zone);
  let repaso = false;
  async function narrate(lines, opt = {}, from = 0) {
    const me = (cur = { lines, opt, i: from, done: false }), cual = clave();
    sayF = 0; // que la animación no arranque con el avance de la frase anterior
    warm(lines.map(l => l.k));
    if (repaso) { me.i = from = lines.length; const u = lines.at(-1); u.pose && setPose(...u.pose); }
    capUI();
    autoRun(me);
    for (let i = from; i < lines.length; i++) {
      me.i = i;
      lines[i].on?.();
      if (!(await say(lines[i])) || cur !== me) return;
      await wait(250 + (lines[i].heard ? 350 : lines[i].hold || 0)); // "hold": pausa para leer la cifra cuando la voz no la dijo
      if (cur !== me) return;
    }
    me.done = true;
    spot();
    capUI();
    if (repaso) return cap.classList.add("rest");
    if (cual === clave() && (unlocked || !voiceOn)) oidas.add(cual);
    opt.end?.();
    zoneFrame(); // si el visitante ya bajó a otra sección mientras Volti hablaba, sigue allá
  }
  function hush() { cur = null; sayTok++; stopVoice(); VS.talk = false; drawn.classList.remove("is-talking"); spot(); capUI(); }
  const resume = () => { if (cur && !cur.done) { avF = 0; narrate(cur.lines, cur.opt, cur.i); } }; // la frase vuelve a empezar, y su animación con ella

  // Los navegadores solo dejan sonar audio tras un toque o una tecla: el primero, en cualquier parte, activa la voz de toda la página.
  const SILENCE = vozUrl("silencio"); // un archivo real: Safari rechaza los audios vacíos o escritos dentro del código
  const GESTURES = ["pointerdown", "touchend", "click", "keydown"];
  // Si el navegador no deja sonar solo, sale la entrada (#hola): ahí cualquier toque, o intentar bajar, arranca a Volti con voz.
  const hola = $("#hola");
  let enHola = false;
  function abreHola() { enHola = true; hush(); hola.hidden = false; setPose("wave", { happy: true }); place(true); if (!reduce) { V.y += T.h; glideNow(); } hola.focus({ preventScroll: true }); }
  function cierraHola() {
    if (!enHola) return;
    enHola = false;
    hola.classList.add("bye"); // sigue atajando toques mientras se desvanece: el mismo toque no debe caer en un botón de abajo
    setTimeout(() => (hola.hidden = true), 450);
    place();
    enterZone();
  }
  hola.addEventListener("wheel", e => e.preventDefault(), { passive: false });
  hola.addEventListener("click", e => { if (e.target.closest("#holaMudo")) setVoice(false); cierraHola(); });
  let pide = 0;
  function unlock(e) {
    if (unlocked || e?.target.closest?.("#holaMudo")) return;
    if (e?.type === "pointerdown" && e.pointerType !== "mouse") return; // con el dedo, el permiso llega al levantarlo
    const n = ++pide; // cada gesto vuelve a pedir: en iPhone el primero puede no valer y el siguiente sí
    unlocking = true;
    player.src = SILENCE;
    // Si el navegador no contesta: sin toque sale la entrada; con toque ya hay permiso y se sigue.
    Promise.race([player.play(), wait(2000).then(() => e || Promise.reject())]).then(() => {
      if (n !== pide || unlocked) return;
      unlocking = false;
      unlocked = true;
      unlockedAt = e ? performance.now() : 0;
      GESTURES.forEach(g => removeEventListener(g, unlock, true));
      capUI();
      if (enHola) return cierraHola();
      if (!voiceOn) return;
      cur && !cur.done ? resume() : zone && !e?.target.closest?.("a,.cap-cue") && enterZone();
    }).catch(() => { if (n === pide) { unlocking = false; e || abreHola(); } });
  }
  GESTURES.forEach(g => addEventListener(g, unlock, true));
  document.addEventListener("visibilitychange", () => (document.hidden ? player.pause() : endVoice && unlocked && player.play().catch(noSuena)));

  function setVoice(on) {
    voiceOn = on;
    capUI();
    on ? resume() : stopVoice();
  }
  // El botón bajo el subtítulo dice qué toca: esperar mientras Volti explica, o seguir.
  function capUI() {
    const busy = !!cur && !cur.done, o = cur?.opt || {};
    $$(".voice-toggle").forEach(b => b.setAttribute("aria-pressed", voiceOn && unlocked));
    cap.classList.toggle("on", !!cur);
    cap.classList.toggle("rest", false);
    cap.classList.toggle("mute", busy && voiceOn && !unlocked);
    clearTimeout(restT);
    if (cur && !busy) restT = setTimeout(() => { cap.classList.add("rest"); glideNow(); }, innerWidth < 821 ? 3000 : 5000); // ya lo dijo: deja ver la página
    capCueT.textContent = busy ? (voiceOn && unlocked ? (innerWidth < 821 ? "Explicando…" : "Espera, te estoy explicando") : voiceOn ? "Toca para oír a Volti" : "Volti te lo cuenta por escrito") : o.cue || "Sigue bajando";
    capCue.classList.toggle("go", !busy);
    capCue.classList.toggle("act", !busy && !!o.go);
    helloBtn.setAttribute("aria-pressed", busy && cur.lines === ZONES.hero && voiceOn && unlocked);
  }
  capCue.addEventListener("click", () => cur?.done && (cur.opt.go || goNext)());
  // El toque que activa la voz no debe apagarla al llegar al botón.
  $$(".voice-toggle").forEach(b => b.addEventListener("click", () => setVoice(!(voiceOn && unlocked) || performance.now() - unlockedAt < 800)));

  /* ---------- Gráficos que acompañan lo que dice ---------- */
  const IC = {
    recibo: '<path d="M7 3h10v18l-2.5-1.6L12 21l-2.5-1.6L7 21z"/><path d="M10 8h4M10 12h4"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    panel: '<path d="M5 18L8 6h11l-3 12z"/><path d="M6.6 12h11M13.5 6l-2 12"/>',
    casa: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
    plata: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.4c-.6-.8-1.5-1.2-2.5-1.2-1.5 0-2.6.7-2.6 1.9s1 1.6 2.6 1.9 2.6.8 2.6 2-1.1 1.9-2.6 1.9c-1.1 0-2-.5-2.6-1.3M12 6.4v1.8M12 15.9v1.8"/>',
    wa: '<path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z"/>',
  };
  const chip = (ic, t) => `<span class="fx-chip"><svg viewBox="0 0 24 24">${IC[ic]}</svg>${t}</span>`;
  const arrow = '<i class="fx-arrow"></i>';
  const fxRow = (label, val, red) => `<span class="fx-row${red ? " red" : ""}"><span>${label}</span><b>${val}</b></span>`;
  // Vuelve a hacer crecer unas barras, para que se vea de qué habla.
  function regrow(sel) {
    $$(sel).forEach(i => { const w = i.style.getPropertyValue("--w"); i.style.setProperty("--w", "0%"); setTimeout(() => i.style.setProperty("--w", w), 80); });
  }

  /* ---------- Qué dice Volti en cada sección (GUION-VOZ.md tiene los mismos textos, sin los asteriscos) ---------- */
  const L = (k, t, o) => ({ k, t, ...o });
  const ZONES = {
    hero: [
      L("bienvenida-1", "Hola, soy **Volti**, el asistente de *Generación Solar del Pacífico*. Te explico en **un minuto** qué hay en esta página.", { pose: ["wave", { happy: true }] }),
      L("bienvenida-2", "Aquí calculas, con tu recibo de *EMCALI o CELSIA*, cuánta plata le vas a pagar a la red en los próximos **cinco años**.",
        { pose: ["point"], spot: ".bill-bars", on: () => regrow(".bill-bars i"), fx: () => chip("recibo", "Tu recibo") + arrow + chip("plata", "5 años de pagos") }),
      L("bienvenida-3", "Después te muestro, **paso a paso**, cómo ese mismo dinero puede pagar una *planta solar propia* en tu techo.",
        { pose: ["present", { charging: true }], spot: ".hero-actions .btn-sun", fx: () => chip("sol", "Sol") + arrow + chip("panel", "Tu planta") + arrow + chip("casa", "Tu techo") }),
      L("bienvenida-4", "Y cuando quieras, nos mandas tu recibo por **WhatsApp** y un asesor confirma tus números, **sin costo**.",
        { pose: ["present", { happy: true }], spot: ".hero-actions [data-wa]", fx: () => chip("wa", "WhatsApp") + arrow + chip("recibo", "Asesor revisa tu recibo") }),
    ],
    historia: [L("historia", "Fíjate en esto: **no es un gasto nuevo**. Esa plata *ya sale de tu caja* cada treinta días. Con nosotros, ese mismo flujo **paga tu planta**.", { pose: ["think"] })],
    ventana: [L("ventana", "Por eso decimos que **no vendemos paneles**: convertimos un *gasto* en un **activo**. Lo que ves es una *planta real*, instalada por nosotros en Cali.", { pose: ["present"] })],
    obra: [
      L("obra-1", "Esta es una **obra real** en Cali. Empezamos con una placa libre, llegaron los *paneles* y todo el material subió con polea y *personal asegurado*.", { pose: ["present"] }),
      L("obra-2", "Después anclamos la *estructura*, montamos la parte eléctrica con **norma RETIE** y el operador revisó la conexión. Así quedó la **planta terminada**.", { pose: ["point"] }),
    ],
    socio: [L("socio", "Piénsalo así: tu negocio tiene un **socio invisible**. No abre la reja ni arriesga inventario, pero *cobra cada mes* y **se sube el sueldo** cada enero.", { pose: ["think"] })],
    empresas: [
      L("empresas-1", "Si tu negocio trabaja *de día*, como una bodega, un cuarto frío o un comercio, el sol produce **justo cuando tú más consumes**.", { pose: ["present"] }),
      L("empresas-2", "Míralo como la oferta de un proveedor: pagas hoy **mucho menos** de lo que gastarías en cinco años, y la planta sigue produciendo **veinte más**.", { pose: ["point"] }),
    ],
    hogar: [
      L("hogar-1", "Si tienes una casa de *alto consumo* o una finca, **tu techo puede trabajar para ti**. Y lo hacemos *sin perforar* tu teja de barro.", { pose: ["present"] }),
      L("hogar-2", "Puedes conectarte a la red, que es lo que **más rápido se paga**, o sumar *baterías* para seguir con luz cuando hay apagones.", { pose: ["point"] }),
    ],
    transparencia: [L("transparencia", "Un detalle que casi nadie revisa: si tu recibo es *comercial* o de *estrato cinco o seis*, por cada cinco pesos de luz pagas **uno más de contribución**.",
      { pose: ["think"], fx: () => coins })],
    financiacion: [
      L("financiacion-1", "Tu recibo es una **cuota que nunca termina**. Aquí puedes pagar de contado *por hitos*, y el último pago lo haces **cuando queda el medidor**.", { pose: ["present"] }),
      L("financiacion-2", "También hay *financiación*. Y con la **Ley mil setecientos quince** hay beneficios tributarios: te acompañamos en el trámite.", { pose: ["point"] }),
    ],
    estandar: [L("estandar", "Desde la calle, una planta barata y una certificada **se ven iguales**. La diferencia está en la *estructura*, los *paneles*, el *cableado* y la **norma RETIE**.", { pose: ["think"] })],
    cupo: [L("cupo", "No lo dejes para después: cada transformador acepta solar **solo hasta la mitad** de su capacidad. Mándanos tu factura y revisamos **gratis** si hay cupo.", { pose: ["point"] })],
    contacto: [
      L("contacto", "¿Me envías una **foto de tu recibo**? Un asesor revisa tus números y el cupo de tu transformador, **sin costo**.", { pose: ["point", { happy: true }], spot: "#leadForm" }),
      L("contacto-2", "Y cuentas claras: *agua, aseo y alumbrado* siguen aparte. El último pago lo haces **solo cuando** el operador instala el medidor.", { pose: ["present"], spot: ".locks" }),
    ],
  };
  const coins = '<span class="fx-coins"><i></i><i></i><i></i><i></i><i></i><em>+</em><i class="x"></i><b>20 % extra</b></span>';

  /* ---------- En qué sección está el visitante ---------- */
  let zone = null, zoneT;
  const zoneEls = $$("main > section[id]");
  const si = z => { const m = /^e(\d+)$/.exec(z || ""); return m ? +m[1] : -1; }; // "e3" = etapa 4 del recorrido
  const zoneEl = z => (!z ? document.body : /^(hero|historia|ventana)$/.test(z) ? story : si(z) >= 0 ? stgs[si(z)] : document.getElementById(z));
  const DARK = new Set(["ventana", "obra", "socio", "empresas"]);
  const isDark = z => DARK.has(z) || (si(z) >= 0 && stgs[si(z)].classList.contains("dark"));
  const keysOf = z => (si(z) >= 0 ? [LINES[si(z)].key, LINES[si(z)].key + "b", ...(LINES[si(z)].extra || []).map(x => x.key)] : z === "calculadora" ? CALC[calcStep]().map(l => l.k) : (ZONES[z] || []).map(l => l.k));
  // El inicio son tres pantallas pegadas: en cuál va (0 a 2) y hacia dónde se mueve la persona. Un gesto corto basta para pasar.
  let dir = 1, lastY = scrollY;
  const enStory = () => -story.getBoundingClientRect().top / (story.offsetHeight / 3);
  function zoneAt() {
    const mid = innerHeight * 0.5;
    const hit = els => els.find(s => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
    const sec = hit(zoneEls);
    if (!sec) return null;
    if (sec.id === "inicio") return reduce ? "hero" : ["hero", "historia", "ventana"][clamp(dir > 0 ? Math.ceil(enStory() - 0.07) : Math.floor(enStory() + 0.07), 0, 2)];
    if (sec.id === "recorrido") { const s = hit(stgs); return s ? "e" + s.dataset.st : null; }
    return sec.id;
  }
  function enterZone() {
    if (guideOpen || enHola) return;
    repaso = oidas.has(clave());
    if (si(zone) >= 0) speakStation(si(zone));
    else if (zone === "calculadora") calcSay();
    else narrate(ZONES[zone], zone === "contacto" ? { cue: "Escribir mi nombre", go: () => $("#leadForm input").focus() }
      : zone === "ventana" ? { cue: "Calcular mi ahorro" } : zone === "hero" || zone === "historia" ? { end: sigue } : {});
    repaso = false;
  }
  function zoneFrame() {
    const z = guideOpen ? null : zoneAt();
    if (!z || z === zone) return;
    // Si Volti va a media frase y su sección sigue a la vista, termina antes de cambiar: bajar un poco no lo corta.
    if (zone && cur && !cur.done && zoneEl(z) !== zoneEl(zone)) {
      const r = zoneEl(zone).getBoundingClientRect();
      if ((Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / innerHeight > 0.35) return;
    }
    avF = z === "ventana" && ORDER.indexOf(zone) > ORDER.indexOf(z) ? 1 : 0; // al devolverse, la ventana ya está abierta
    zone = z;
    place();
    warm(keysOf(z).concat(keysOf(ORDER[ORDER.indexOf(z) + 1])));
    clearTimeout(zoneT);
    zoneT = setTimeout(enterZone, 150); // al pasar rápido por varias secciones no arranca en cada una
  }
  // Cuánto va de lo que Volti dice en esta sección (0 a 1): con eso avanzan las animaciones. Nunca retrocede dentro de la misma sección.
  let avF = 0;
  function avance() {
    if (zone) avF = Math.max(avF, !cur ? +!enHola : cur.lines !== ZONES[zone] ? 0 : cur.done ? 1 : (cur.i + sayF) / cur.lines.length);
    return avF;
  }
  // El inicio es una sola historia de tres pantallas: al terminar una, pasa sola a la que sigue.
  function sigue() {
    const me = cur, z = zone;
    if (!reduce) setTimeout(() => cur === me && zone === z && !document.hidden && performance.now() - mano > 2500 && goNext(), 1200); // si la persona está moviendo la página, manda ella
  }
  // El botón "Sigue bajando" lleva a la sección que sigue.
  function goNext() {
    const n = ORDER[ORDER.indexOf(zone) + 1];
    if (!n) return;
    const top = el => el.getBoundingClientRect().top + scrollY, sp = i => top(story) + (i * story.offsetHeight) / 3;
    scrollToY(n === "historia" || n === "ventana" ? (reduce ? top(zoneEl("calculadora")) : sp(n === "historia" ? 1 : 2)) : top(zoneEl(n)));
  }

  /* ---------- Dónde se para Volti en cada sección, y el subtítulo a su lado ---------- */
  let V = null, T = {}, vRaf = 0, vLast = 0;
  function anchor() {
    const W = innerWidth, H = innerHeight, m = W < 821, s = si(zone);
    // En celular Volti va abajo y el subtítulo a su lado, no encima: tapa la mitad. "sube" levanta el globo hasta su cara cuando Volti es grande.
    const lado = (x, h, sube = 0) => ({ x, y: H - 4, h, cap: "side", sube, cw: Math.min(310, (x > W / 2 ? x : W - x) - h * 0.3 - 10) });
    const corner = right => (m ? lado(42, 106) : { x: right ? W - 166 : 104, y: H - 10, h: 180, cap: "side" });
    if (guideOpen) return m ? corner(true) : { x: W * 0.8, y: H - 14, h: Math.min(H * 0.42, 340), cap: "up" };
    if (enHola) { // Volti gigante: al lado de las letras en computador, debajo en celular
      const p = $("#holaMudo"), top = m ? hola.firstElementChild.offsetTop + p.offsetTop + p.offsetHeight : 0;
      return { x: W * (m ? 0.5 : 0.75), y: H * 1.05, h: m ? Math.min((H - top) * 1.16, W * 1.3) : Math.min(H * 1.16, W * 0.66), cap: "up" };
    }
    if (zone === "hero") {
      if (!m) return { x: W * 0.77, y: H * 0.98, h: Math.min(H * 0.6, 520, W * 0.42), cap: "up" }; // en pantallas angostas no invade la columna del texto
      const h = clamp(H - 12 - (heroBottom || H - 300), 170, 400); // en celular, todo el alto que queda bajo el botón
      return lado(W - h * 0.3, h, 0.36);
    }
    if (s >= 0) return m ? corner(s % 2 === 1) : { x: W * (s % 2 ? 0.84 : 0.16), y: H * 0.97, h: Math.min(H * 0.4, 340), cap: "up" };
    if (zone === "socio") { // Volti grande, del lado contrario a la frase
      const izq = beats[pBeat].classList.contains("r");
      return m ? lado(izq ? 74 : W - 74, Math.min(H * 0.32, 250), 0.3) : { x: W * (izq ? 0.2 : 0.8), y: H * 0.97, h: Math.min(H * 0.6, 540), cap: "up" };
    }
    if (zone === "historia" && !m) return { x: W * 0.8, y: H * 0.97, h: Math.min(H * 0.5, 440), cap: "up" }; // a la izquierda va el dibujo
    if (zone === "calculadora") return m ? corner(false) : { x: W - 176, y: H - 10, h: 230, cap: "side" };
    return corner(ORDER.indexOf(zone) % 2 === 0);
  }
  // El inicio se encoge lo justo para caber en pantallas bajas: en celular deja sitio a Volti grande bajo el botón; en computador, a las fotos del borde.
  let heroBottom = 0;
  function fitHero() {
    heroCopy.style.setProperty("--hz", 1);
    heroBottom = 0;
    if (reduce) return; // sin animaciones el inicio no está fijo a la pantalla
    const m = innerWidth < 821, last = m ? $(".hero-actions") : hello;
    // el margen de arriba (bajo el menú) no se encoge; el resto sí
    const pad = parseFloat(getComputedStyle(heroCopy).paddingTop), nat = last.offsetTop + last.offsetHeight - pad;
    const k = clamp((innerHeight - (m ? 270 : 72) - pad) / nat, m ? 0.8 : 0.72, 1);
    heroCopy.style.setProperty("--hz", k);
    heroBottom = pad + nat * k;
  }
  function place(snap) {
    T = anchor();
    const antes = vstage.offsetHeight; // en la entrada el lienzo 3D crece de verdad; si solo se escalara, Volti saldría borroso
    vstage.style.setProperty("--vb", enHola ? T.h + "px" : ""); // vacío = la medida normal
    if (V) V.s *= antes / vstage.offsetHeight;
    T.s = T.h / vstage.offsetHeight;
    cap.style.setProperty("--capw", (T.cw || 0) + "px"); // solo lo usa el celular
    VS.side = T.x < innerWidth / 2 ? 1 : -1;
    VS.sunny = !isDark(zone);
    if (!V || snap || reduce) V = { x: T.x, y: T.y, s: T.s };
    glideNow();
  }
  function glideNow() { if (!vRaf) { vLast = performance.now(); vRaf = requestAnimationFrame(glide); } }
  function glide(now) {
    vRaf = 0;
    if (!V) return;
    const k = 1 - Math.exp(-Math.min(50, now - vLast) / 190);
    vLast = now;
    V.x += (T.x - V.x) * k; V.y += (T.y - V.y) * k; V.s += (T.s - V.s) * k;
    const far = Math.abs(T.x - V.x) + Math.abs(T.y - V.y) > 0.6 || Math.abs(T.s - V.s) > 0.002;
    if (!far) V = { x: T.x, y: T.y, s: T.s };
    VS.move = clamp((T.x - V.x) / 260, -1, 1);
    const W = innerWidth, w = vstage.offsetWidth, h = vstage.offsetHeight, vw = w * V.s, vh = h * V.s;
    vstage.style.transform = `translate(${V.x - w / 2}px,${V.y - h}px) scale(${V.s})`;
    // el subtítulo: encima de Volti cuando hay espacio reservado; si no, a su lado
    const up = T.cap === "up", m = T.cw > 0, left = V.x > W / 2, cw = cap.offsetWidth;
    const x = m ? V.x + (left ? -0.3 : 0.3) * vh : up ? clamp(V.x - cw / 2, 12, W - cw - 12) : left ? V.x - vw / 2 - 6 : V.x + vw / 2 + 6;
    cap.dataset.pos = up ? "up" : left ? "left" : "right";
    cap.style.setProperty("--tail", clamp(V.x - x, 28, cw - 28) + "px");
    cap.style.transform = `translate(${x}px,${up ? V.y - vh * 0.9 : V.y - vh * (m ? T.sube : 0.34) - (m ? 6 : 0)}px)`;
    if (far) vRaf = requestAnimationFrame(glide);
  }

  /* ---------- Formato ---------- */
  const num = (v, d = 0) => v.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = v => "$" + Math.round(v).toLocaleString("es-CO");
  const cop = v => (Math.abs(v) >= 1e7 ? "$" + num(v / 1e6, v < 1e8 ? 1 : 0) + "M" : money(v)); // cifras grandes en millones, como el brief
  const OPN = { emcali: "EMCALI", celsia: "CELSIA", otro: "tu operador" };

  /* ---------- Calculadora de fuga: Volti la explica campo por campo ---------- */
  const kwhIn = $("#kwh"), kwhRange = $("#kwhRange"), tarifaIn = $("#tarifa"), contribIn = $("#contrib");
  const state = { operador: "emcali", kwh: 1821, tarifa: 915, contribucion: true };
  let R = calcular(state), touched = false;

  const OUT = {
    operador: r => OPN[r.operador], kwh: r => num(r.kwh), gastoMes: r => money(r.gastoMes),
    tarifaBase: r => money(r.tarifaBase), tarifaReal: r => money(r.tarifaReal), sobrecosto5: r => cop(r.sobrecosto5),
    subtotal: r => money(r.kwh * r.tarifaBase), contribMes: r => money(r.gastoMes - r.kwh * r.tarifaBase),
    fuga5: r => cop(r.fuga5), fuga5M: r => cop(r.fuga5), fuga1M: r => cop(r.gastoMes * 12),
    hace5: r => money(r.hace5), en5: r => money(r.en5), alza: () => num(CONFIG.alzaTarifa * 100, 2) + " %",
    inversion: r => cop(r.inversion), inversionM: r => cop(r.inversion), inversionFin: r => cop(r.inversionFin),
    libera: r => cop(Math.max(0, r.libera)), liberaPct: r => Math.max(0, Math.round(r.liberaPct * 100)) + "%",
    retorno: r => num(r.retorno, 1), añosLibres: r => num(r.añosLibres),
    paneles: r => num(r.paneles), kwp: r => num(r.kwp, 1), area: r => num(r.area), cobertura: r => Math.round(r.cobertura * 100) + "%",
    ahorroMes: r => money(r.ahorroMes), conSolar: r => money(Math.max(0, r.gastoMes - r.ahorroMes)),
    ahorroVida: r => cop(r.ahorroVida), ganancia: r => cop(r.ganancia),
  };
  const setW = (sel, v) => $$(sel).forEach(el => el.style.setProperty("--w", clamp(v, 0.03, 1) * 100 + "%"));

  function syncRange() {
    const { min, max } = kwhRange;
    kwhRange.value = clamp(state.kwh, +min, +max);
    kwhRange.style.setProperty("--p", ((kwhRange.value - min) / (max - min)) * 100 + "%");
  }
  function update() {
    R = calcular(state);
    $$("[data-out]").forEach(el => (el.textContent = OUT[el.dataset.out](R)));
    $$("[data-if]").forEach(el => (el.hidden = (el.dataset.if === "contrib") !== state.contribucion));
    $$("[data-op-name]").forEach(el => (el.textContent = OPN[state.operador]));
    setW('[data-bar="fuga"]', 1);
    setW('[data-bar="inv"]', R.inversion / R.fuga5);
    setW('[data-bar="fuga1"]', (R.gastoMes * 12) / R.fuga5);
    setW('[data-bar="hace5"]', R.hace5 / R.en5);
    setW('[data-bar="hoy5"]', R.gastoMes / R.en5);
    $("#otroHelp").hidden = state.operador !== "otro";
    setW('[data-bar="conSolar"]', 1 - R.ahorroMes / R.gastoMes);
    $(".pb-bar").style.setProperty("--w", clamp(R.retorno / 25) * 100 + "%");
    $("#noCalifica").hidden = R.califica;
    $$("[data-wa]").forEach(a => (a.href = wa(WA[a.dataset.wa]())));
  }
  let simT;
  function changed() {
    update();
    oidas.forEach(z => si(z) >= 0 && oidas.delete(z)); // cambiaron las cifras: el recorrido se vuelve a contar
    touched = true;
    clearTimeout(simT);
    simT = setTimeout(() => simulated("calculadora"), 1500);
  }
  let simSent = false;
  function simulated(place) {
    if (simSent) return;
    simSent = true;
    track("simulacion_completada", { place, operador: state.operador, kwh: Math.round(state.kwh), contribucion: state.contribucion, fuga5: Math.round(R.fuga5), califica: R.califica });
    if (R.califica) track("factura_calificada", { kwh: Math.round(state.kwh) });
  }

  // Pasos: 1 operador · 2 consumo · 3 tarifa · 4 contribución · 5 resultado. Volti explica cada uno antes de pasar al siguiente.
  let calcStep = 1, stepT;
  const stepEls = $$("[data-step]"), step = n => `[data-step="${n}"]`;
  const CALC = {
    1: () => [L("calc-inicio", "Empecemos. **Elige tu operador**, escribe los *kilovatios* que aparecen en tu recibo y **yo hago las cuentas**.", { pose: ["point"], spot: step(1) })],
    2: () => [L("calc-" + state.operador, `Listo${state.operador === "otro" ? "" : `, **${OPN[state.operador]}**`}. Ahora busca en tu recibo el *consumo del mes*, en **kilovatios hora**, y escríbelo aquí.`,
      { pose: ["point"], spot: step(2), fx: () => fxRow("Consumo del periodo", num(state.kwh) + " kWh") })],
    3: () => [L("calc-tarifa", "Bien. Ahora la **tarifa**: es lo que te cobran por *cada kilovatio*. En tu recibo sale como **valor unitario**. Si no la sabes, deja la que puse.",
      { pose: ["point"], spot: step(3), fx: () => fxRow("Valor unitario", money(R.tarifaBase) + " /kWh") })],
    4: () => [
      L("calc-contribucion", "Ojo: si tu recibo es *comercial* o de *estrato cinco o seis*, pagas un **veinte por ciento extra**. Con solar, ese cobro desaparece.", { pose: ["think"], spot: step(4), fx: () => coins }),
      L("calc-contribucion-2", "Se llama **contribución**: con ella ayudas a pagar el subsidio de otros hogares. Si tu recibo la trae, deja *activada* esta casilla.",
        { pose: ["point"], spot: step(4), fx: () => fxRow("Contribución 20%", OUT.contribMes(calcular({ ...state, contribucion: true })), true) }),
    ],
    5: () => [
      L("calc-resultado", () => `Listo. Esto es lo que le vas a pagar a la red en *cinco años*: **${cop(R.fuga5)}**.`, { pose: ["present"], spot: ".res-fuga", on: () => regrow(".res-bars i"), hold: 1600, num: () => diceCop(R.fuga5) }),
      L("calc-grafico", "Si quieres te lo explico **gráficamente**: *sigue bajando*, o toca **este botón**.", { pose: ["point"], spot: "#goJourney" }),
    ],
  };
  const CALC_CUE = ["", "Tu turno: elige tu operador", "Tu turno: escribe tus kWh", "Dejar esa tarifa y seguir", "Listo, ver mi resultado"];
  function calcSay() {
    stepEls.forEach(el => { el.classList.toggle("now", +el.dataset.step === calcStep); el.classList.toggle("later", +el.dataset.step > calcStep); });
    narrate(CALC[calcStep](), calcStep === 5 ? {} : {
      cue: CALC_CUE[calcStep],
      go: [0, () => $("input[name=operador]:checked").focus(), () => kwhIn.focus(), () => calcGo(4), () => calcGo(5)][calcStep],
    });
  }
  function calcGo(n) {
    clearTimeout(stepT);
    if (n <= calcStep) return;
    calcStep = n;
    if (zone !== "calculadora") return;
    calcSay();
    // en celular, el campo que sigue sube a la parte libre de la pantalla (abajo están Volti y su subtítulo)
    const r = $(n === 5 ? ".res-fuga" : step(n)).getBoundingClientRect();
    if (innerWidth < 821 && (r.bottom > innerHeight - 170 || r.top < 70)) scrollToY(scrollY + r.top - 84);
  }
  const later = n => { clearTimeout(stepT); stepT = setTimeout(() => calcGo(n), 1300); }; // deja terminar de escribir

  // click y no change: elegir el operador que ya estaba marcado también cuenta como respuesta
  $$("input[name=operador]").forEach(r => r.addEventListener("click", () => {
    state.operador = r.value; changed();
    calcStep === 1 ? calcGo(2) : calcStep === 2 && zone === "calculadora" && calcSay();
  }));
  kwhIn.addEventListener("input", () => {
    const v = parseInt(kwhIn.value.replace(/\D/g, ""), 10) || 0;
    kwhIn.value = v ? num(v) : "";
    state.kwh = clamp(v, 10, 1e6);
    syncRange(); changed(); later(3);
  });
  kwhIn.addEventListener("change", () => calcGo(3));
  kwhRange.addEventListener("input", () => { state.kwh = +kwhRange.value; kwhIn.value = num(state.kwh); syncRange(); changed(); later(3); });
  tarifaIn.addEventListener("input", () => {
    const v = parseInt(tarifaIn.value.replace(/\D/g, ""), 10) || 0;
    tarifaIn.value = v ? num(v) : "";
    state.tarifa = clamp(v || CONFIG.tarifaBase[state.operador], 100, 5000);
    changed(); later(4);
  });
  tarifaIn.addEventListener("change", () => calcGo(4));
  contribIn.addEventListener("change", () => { state.contribucion = contribIn.checked; changed(); calcGo(5); });
  $("#calcForm").addEventListener("submit", e => e.preventDefault());
  $("#goJourney").addEventListener("click", () => {
    simulated("recorrido");
    scrollToY(stationTop(0));
  });

  /* ---------- Cómo leer el recibo: Volti recorre un recibo de ejemplo y acerca cada renglón ---------- */
  const guide = $("#guide"), paper = $("#paper");
  let guideOpen = false, guideBack = null;
  function focusPaper(p, name) {
    const row = name ? $(`[data-r="${name}"]`, p) : null, ok = row && row.offsetParent;
    $$("[data-r]", p).forEach(r => r.classList.toggle("hl", r === row && !!ok));
    p.style.transform = ok ? `scale(1.5) translateY(${p.offsetHeight / 2 - row.offsetTop - row.offsetHeight / 2}px)` : ""; // la ventana es 1,5 veces el recibo: el renglón cabe entero
  }
  // El recibo de la etapa cambia de fecha: el mismo consumo hace 5 años (-1), hoy (0) y dentro de 5 (1), con el alza anual de la calculadora.
  function epoca(k) {
    const total = [R.hace5, R.gastoMes, R.en5][k + 1], sello = $("[data-epoca]", paper2);
    const r = { ...R, gastoMes: total, tarifaBase: total / (state.contribucion ? 1 + CONFIG.contribucion : 1) / R.kwh };
    $$("[data-out]", paper2).forEach(el => (el.textContent = OUT[el.dataset.out](r)));
    sello.textContent = ["Hace 5 años", "Hoy", "En 5 años"][k + 1];
    sello.hidden = false;
    focusPaper(paper2, "total");
  }
  function hoy() { // el recibo vuelve a las cifras de hoy
    $$("[data-out]", paper2).forEach(el => (el.textContent = OUT[el.dataset.out](R)));
    $("[data-epoca]", paper2).hidden = true;
    focusPaper(paper2);
  }
  const RECIBO = [
    L("recibo-1", "Este es un **recibo de ejemplo**. El tuyo puede verse distinto, pero trae *estos mismos datos*.", { pose: ["present"], on: () => focusPaper(paper) }),
    L("recibo-2", "Busca primero el **consumo del periodo**: son los *kilovatios hora* que gastaste en el mes.", { pose: ["point"], on: () => focusPaper(paper, "kwh") }),
    L("recibo-3", "Al lado está el **valor unitario**: lo que te cobran por *cada kilovatio*. Esa es tu tarifa.", { pose: ["point"], on: () => focusPaper(paper, "tarifa") }),
    L("recibo-4", "Si tu recibo es comercial o de estrato alto, verás la **contribución**: un *veinte por ciento* más sobre la energía.", { pose: ["think"], on: () => focusPaper(paper, "contrib") }),
    L("recibo-5", "Y ojo: *agua, aseo y alumbrado* se cobran **aparte**. La planta solar baja solo la energía.", { pose: ["present"], on: () => focusPaper(paper, "otros") }),
  ];
  function openGuide(btn) {
    guideOpen = true; guideBack = btn;
    guide.hidden = false;
    document.documentElement.classList.add("guide-on");
    $("[data-guide-x]").focus();
    place();
    narrate(RECIBO, { cue: "Volver a la calculadora", go: closeGuide, end: () => focusPaper(paper) });
  }
  function closeGuide() {
    if (!guideOpen) return;
    guideOpen = false;
    guide.hidden = true;
    document.documentElement.classList.remove("guide-on");
    focusPaper(paper);
    hush(); place();
    guideBack?.focus();
    if (zone === "calculadora") calcSay();
  }
  $("[data-guide]").addEventListener("click", e => openGuide(e.currentTarget));
  $("[data-guide-x]").addEventListener("click", closeGuide);
  guide.addEventListener("click", e => e.target === guide && closeGuide());
  addEventListener("keydown", e => e.key === "Escape" && closeGuide());

  /* ---------- WhatsApp ---------- */
  const wa = t => gspWa(t); // medicion.js; el número se cambia en ajustes.js
  const opWA = () => (state.operador === "otro" ? "otro operador" : OPN[state.operador]);
  const proyecto = () => [
    `• Operador: ${opWA()}`,
    `• Consumo: ${num(state.kwh)} kWh/mes${state.contribucion ? " (con contribución del 20%)" : ""}`,
    `• Pago mensual: ${money(R.gastoMes)}`,
    `• Fuga a 5 años: ${cop(R.fuga5)}`,
    `• Planta sugerida: ${R.paneles} paneles de 725 W (${num(R.kwp, 1)} kWp)`,
    `• Inversión de referencia: ${cop(R.inversion)} · retorno ${num(R.retorno, 1)} años`,
  ].join("\n");
  const resumen = () => `Hola GSP, hice la simulación en la web:\n${proyecto()}\nQuiero validar estos números con un asesor.`;
  const WA = {
    recibo: () => `Hola GSP, quiero enviarles la foto de mi recibo de ${opWA()} para saber cuánto puedo liberar con energía solar.`,
    simulacion: resumen,
    cupo: () => "Hola GSP, quiero validar gratis el cupo de mi transformador. Les envío la foto de mi factura (código del transformador o NIU).",
    visita: () => "Hola GSP, vi su obra en la web y quiero una planta así para mi techo.",
    financiacion: () => "Hola GSP, quiero conocer la financiación de una planta solar.",
  };
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-track]");
    if (!a || a.id === "goJourney") return;
    if (a.getAttribute("aria-disabled") === "true") return e.preventDefault();
    track(a.dataset.track, { place: a.dataset.place || "", califica: R.califica });
    if (a.dataset.wa || a.id === "waGo") { a.target = "_blank"; a.rel = "noopener"; }
    if (a.dataset.wa === "simulacion") window.gspGuardar?.({ origen: "calculo", lugar: a.dataset.place, ...calcFila() }).catch(() => {}); // cálculo sin datos personales
  });
  // Los números de la calculadora, como los guarda la tabla "solicitudes" (datos.js).
  const calcFila = () => ({ operador: state.operador, kwh: state.kwh, tarifa: state.tarifa, contribucion: state.contribucion, gasto_mes: R.gastoMes, fuga5: R.fuga5, inversion: R.inversion, paneles: R.paneles });

  // Botón flotante con autorización de datos (Habeas Data)
  const fab = $("#waFab"), sheet = $("#waSheet"), waOk = $("#waOk"), waGo = $("#waGo");
  function sheetMsg() { const t = touched ? resumen() : WA.recibo(); $("#waMsg").textContent = t; waGo.href = wa(t); }
  fab.addEventListener("click", () => {
    sheet.hidden = !sheet.hidden;
    fab.setAttribute("aria-expanded", !sheet.hidden);
    if (!sheet.hidden) { sheetMsg(); waOk.focus(); }
  });
  waOk.addEventListener("change", () => waGo.setAttribute("aria-disabled", !waOk.checked));
  addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) { sheet.hidden = true; fab.setAttribute("aria-expanded", false); fab.focus(); } });

  // Formulario corto: guarda el contacto con sus números en Supabase (datos.js) y abre WhatsApp con el mensaje armado.
  const lf = $("#leadForm"), msg = $(".form-msg", lf);
  lf.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("input", lf).forEach(i => {
      const bad = !i.checkValidity() || (i.required && i.type !== "checkbox" && !i.value.trim());
      i.setAttribute("aria-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) {
      msg.className = "form-msg err";
      msg.textContent = "Revisa los campos marcados y acepta el tratamiento de datos.";
      $("[aria-invalid=true]", lf)?.focus();
      return;
    }
    const f = Object.fromEntries(new FormData(lf));
    track("whatsapp_click", { place: "formulario", califica: R.califica });
    gspAbreWa(gspMensaje(f, proyecto(), touched));
    msg.className = "form-msg ok";
    msg.textContent = "Listo. Abrimos WhatsApp con tu mensaje para que lo envíes.";
    window.gspGuardar?.({ origen: "contacto", lugar: "formulario", nombre: f.nombre, telefono: f.telefono.trim(), acepto: true, ...(touched ? calcFila() : {}) })
      .then(() => (msg.textContent = "Listo. Guardamos tu solicitud y abrimos WhatsApp con tu mensaje para que lo envíes."), () => {});
    setPose("cheer", { happy: true });
  });
  $$("input", lf).forEach(i => i.addEventListener("input", () => i.removeAttribute("aria-invalid")));

  // Pestañas red / híbrido
  const tabs = $$("[role=tab]");
  function selectTab(t) {
    tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; selectTab(n); n.focus(); }
    });
  });

  /* ---------- 1 · Inicio: abanico de fotos → montón → ventana con video ---------- */
  const story = $("#inicio"), fan = $("#fan"), heroCopy = $("#heroCopy"), win = $("#window"), winVid = $("#windowVid");
  const midWords = $$("#storyMid .w"), t1 = $$(".window .t1 .w"), t2 = $$(".window .t2 .w");
  const IMGS = ["c-terminado-1", "edificio-antes", "edificio-paneles", "c-cubierta-15", "finca-teja", "tablero", "c-cubierta-9", "transformador", "c-cubierta-21"];
  fan.innerHTML = IMGS.map(n => `<span class="card" style="background-image:url(assets/obra/${n}.webp)"></span>`).join("");
  const cards = $$(".card", fan), NC = cards.length;
  const jitter = cards.map((_, i) => [((i * 37) % 11) - 5, ((i * 53) % 9) - 4, ((i * 29) % 15) - 7]);
  function words(list, a, b, p) { list.forEach((w, i) => w.style.setProperty("--o", inv(a + ((b - a) * i) / list.length * 0.6, a + ((b - a) * (i + 4)) / list.length * 0.6 + (b - a) * 0.4, p))); }
  // La historia no la mueve el dedo sino la voz: al llegar a cada pantalla, "vp" avanza despacio hasta dejarla completa.
  const flujo = $("#flujo"), planta = $("#flPlanta"), stage = $("#storyStage");
  let vidOn = false, vp = 0, sRaf = 0, sLast = 0;
  function meta() {
    const f = avance();
    if (!zone || zone === "hero") return clamp(enStory(), 0, 0.1);
    if (zone === "historia") return 0.3 + 0.22 * f;
    if (zone === "ventana") return f < 0.2 ? 0.52 + 1.2 * f : 0.76 + 0.24 * clamp((f - 0.2) / 0.4);
    return 1;
  }
  function storyFrame() { if (!reduce && !sRaf) { sLast = performance.now(); sRaf = requestAnimationFrame(storyStep); } }
  function storyStep(now) {
    sRaf = 0;
    const to = meta(), left = to - vp;
    vp = Math.abs(left) < 0.0005 ? to : vp + left * (1 - Math.exp(-Math.min(60, now - sLast) / 380));
    sLast = now;
    drawStory(vp);
    navFrame();
    if (vp !== to || ((zone === "historia" || zone === "ventana") && cur && !cur.done)) sRaf = requestAnimationFrame(storyStep);
  }
  function drawStory(p) {
    const W = innerWidth, H = innerHeight, mobile = W < 821;
    const cw = mobile ? 92 : clamp(W * 0.12, 130, 190), ch = cw * 1.333;
    fan.style.setProperty("--cw", cw + "px");
    const k = inv(0.03, 0.2, p);
    heroCopy.style.opacity = 1 - k;
    heroCopy.style.transform = `translateY(${-90 * eInOut(k)}px)`;
    heroCopy.style.visibility = hello.style.visibility = k >= 1 ? "hidden" : "";
    hello.style.opacity = 1 - k;
    const s1 = eInOut(inv(0.02, 0.3, p)), s2 = eInOut(inv(0.16, 0.34, p)), s3 = inv(0.52, 0.78, p);
    const R0 = mobile ? W * 1.25 : W * 0.95, step = mobile ? 0.17 : 0.12;
    // las fotos se juntan en la tarjeta "Tu planta" del dibujo
    const pr = planta.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    const px = pr.left + pr.width / 2 - W / 2, py = pr.top - sr.top + pr.height / 2 - H / 2, PS = (pr.height * 0.88) / ch;
    fan.style.opacity = mix(1, 0.35, inv(0.28, 0.34, p) - inv(0.43, 0.46, p));
    flujo.style.opacity = inv(0.24, 0.32, p);
    flujo.classList.toggle("hoy", p > 0.32 && p < 0.435);
    flujo.classList.toggle("gsp", p >= 0.435);
    cards.forEach((c, i) => {
      const a = (i - (NC - 1) / 2) * step * mix(1, 1.35, s1);
      const fx = R0 * Math.sin(a), fy = H / 2 + ch * 0.18 + R0 * (1 - Math.cos(a)) - mix(0, H * 0.5, s1);
      const [jx, jy, jr] = jitter[i];
      const x = mix(fx, px + jx * 3, s2), y = mix(fy, py + jy * 3, s2), r = mix((a * 180) / Math.PI, jr, s2), sc = mix(1, PS, s2);
      c.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${sc})`;
      c.style.opacity = 1 - clamp(s3 * 5);
    });
    words(midWords, 0.28, 0.4, p);
    $(".mid-p").style.opacity = inv(0.42, 0.46, p);
    $("#storyMid").style.opacity = 1 - inv(0.52, 0.58, p);
    // la ventana crece desde el montón hasta ocupar la pantalla
    const e3 = eInOut(s3);
    win.classList.toggle("open", s3 > 0);
    const half = (ch * PS) / 2, cy = H / 2 + py;
    win.style.setProperty("--ci", `${mix(cy - half, 0, e3)}px ${mix(W / 2 - px - (cw * PS) / 2, 0, e3)}px ${mix(H - cy - half, 0, e3)}px ${mix(W / 2 + px - (cw * PS) / 2, 0, e3)}px`);
    win.style.setProperty("--cr", mix(18, 0, e3) + "px");
    words(t1, 0.7, 0.82, p);
    words(t2, 0.82, 0.95, p);
    const wantVid = s3 > 0 && sr.bottom > 0;
    if (wantVid !== vidOn) {
      vidOn = wantVid;
      if (vidOn) { if (!winVid.src) winVid.src = winVid.dataset.src; winVid.play().catch(() => {}); } else winVid.pause();
    }
  }

  helloBtn.addEventListener("click", () => {
    const playing = helloBtn.getAttribute("aria-pressed") === "true" && performance.now() - unlockedAt > 800;
    if (playing) return hush();
    voiceOn = true;
    narrate(ZONES.hero);
  });

  /* ---------- Socio silencioso: el texto corre con el scroll ---------- */
  // Cinco frases a pantalla completa, una a la vez. Cada una entra cuando Volti la dice (PB: en qué parte de su frase) o al bajar.
  const partner = $("#socio"), beats = $$(".beat", partner), bdots = $$(".beat-dots i", partner);
  const PB = [0, 0.3, 0.55, 0.68, 0.9], PPOSE = [["think"], ["point"], ["present"], ["think"], ["point"]];
  let pBeat = 0;
  $$(".bg-meses i,.bg-sube i", partner).forEach(el => el.style.setProperty("--i", [...el.parentNode.children].indexOf(el)));
  function partnerFrame() {
    if (reduce) return;
    const r = partner.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (zone !== "socio" && beats[pBeat].classList.contains("on")) return;
    const p = zone !== "socio" ? 0 : avance() < 1 ? avF * 0.88 : 1, k = PB.filter(t => p >= t).length - 1;
    if (k === pBeat && beats[k].classList.contains("on")) return;
    pBeat = k;
    beats.forEach((b, i) => { b.classList.toggle("on", i === k); b.classList.toggle("was", i < k); });
    bdots.forEach((d, i) => d.classList.toggle("on", i <= k));
    if (zone === "socio") { setPose(...PPOSE[k]); place(); } // Volti cambia de lado y de gesto con cada frase
  }

  /* ---------- Así lo hacemos: carrete horizontal (escritorio) y videos perezosos ---------- */
  const obra = $("#obra"), reel = $("#reel");
  function obraSize() {
    obra.style.height = reduce || innerWidth < 821 ? "" : innerHeight + Math.max(0, reel.scrollWidth - innerWidth) + "px";
    if (innerWidth < 821) reel.style.transform = "";
  }
  function obraFrame() {
    if (reduce || innerWidth < 821) return;
    reel.style.transform = `translateX(${-progress(obra) * Math.max(0, reel.scrollWidth - innerWidth)}px)`;
  }
  // Mientras Volti habla, cada animación avanza sola a su ritmo: la historia, las frases del socio y el carrete de la obra.
  // En el carrete, la rueda, el dedo o una tecla le devuelven el control al visitante; si suelta, sigue solo.
  function autoRun(me) {
    storyFrame();
    if (zone === "socio") (function step() { partnerFrame(); cur === me && !me.done && requestAnimationFrame(step); })();
    const el = zone === "obra" && obra;
    if (reduce || !el || me.lines !== ZONES[zone]) return;
    const id = ++glideId, root = document.documentElement, cards = [...reel.children], swipe = innerWidth < 821;
    let shown = swipe ? cards.filter(c => c.offsetLeft - 20 < reel.scrollLeft + 2).length - 1 : 0, last = performance.now();
    const desde = swipe ? 0 : progress(obra);
    if (!swipe) root.classList.add("gliding");
    (function step(t) {
      if (id !== glideId) return;
      if (cur !== me) return root.classList.remove("gliding");
      const np = Math.max(desde, avance());
      if (swipe) { // en celular el carrete se desliza de lado: pasa de tarjeta en tarjeta
        const k = Math.min(cards.length - 1, Math.floor(np * cards.length));
        if (k > shown || !k && shown < 0) reel.scrollTo({ left: cards[(shown = k)].offsetLeft - 20, behavior: "smooth" });
        if (me.done) return;
      } else {
        const d = el.getBoundingClientRect().top + np * (el.offsetHeight - innerHeight);
        if (Math.abs(d) > 1) scrollTo({ top: scrollY + d * (1 - Math.exp((last - t) / 220)), behavior: "instant" }); // sigue a la voz igual a 60 que a 10 cuadros por segundo
        else if (me.done) return root.classList.remove("gliding");
      }
      last = t;
      requestAnimationFrame(step);
    })(last);
  }
  // Enter hace lo mismo que el botón del subtítulo: seguir a la sección que sigue.
  addEventListener("keydown", e => e.key === "Enter" && !e.target.closest?.("a,button,input,textarea,select,summary") && capCue.click());
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const li = e.target;
    let v = $("video", li);
    if (e.isIntersecting && !v) {
      v = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "none", src: li.dataset.src });
      v.setAttribute("aria-hidden", "true");
      v.poster = $("img", li)?.src || "";
      ($(".clip-media", li) || li).append(v);
    }
    if (!v || reduce) return;
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { rootMargin: "0px 200px" });
  $$("[data-src]:not(video)").forEach(li => vio.observe(li)); // carrete, galería y fondo de Empresas

  // De Empresas hacia abajo, cada bloque entra y dibuja sus gráficos cuando aparece en pantalla (estilos .rv / .vis).
  if (!reduce) {
    const rio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("vis"), rio.unobserve(e.target))), { rootMargin: "0px 0px -12% 0px" });
    $$("#empresas,#hogar,#transparencia,#financiacion,#estandar,#cupo,#contacto").forEach(s => [...$(".wrap", s).children].forEach(b => { b.classList.add("rv"); rio.observe(b); }));
  }

  /* ---------- Recorrido con Volti: cada etapa es una sección de pantalla completa con su propia escena ---------- */
  const journey = $("#recorrido"), stgs = $$(".stg"), stCards = $$(".stg .st"), steps = $$(".track li"), N = stgs.length;
  const ORDER = ["hero", "historia", "ventana", "calculadora", ...stgs.map((_, i) => "e" + i), "obra", "socio", "empresas", "hogar", "transparencia", "financiacion", "estandar", "cupo", "contacto"];
  let current = -1;

  // Colina que baja de izquierda a derecha hasta la casa.
  const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  const hillY = x => 440 - 112 * (1 - smooth((x - 110) / 430));
  let hill = "M-400 520";
  for (let x = -400; x <= 1200; x += 20) hill += ` L${x} ${hillY(x).toFixed(1)}`;
  hill += " L1200 520Z";
  const stars = Array.from({ length: 34 }, (_, i) =>
    `<circle cx="${(i * 97) % 800}" cy="${20 + ((i * 53) % 260)}" r="${i % 3 ? 1.3 : 2.1}" style="animation-delay:${(i % 7) * 0.35}s"/>`).join("");

  // Cada etapa: [qué enfoca la cámara (x), zoom, borde inferior, qué muestra la escena] dentro del dibujo de 800 × 520.
  const STG = [[600, 1, 520, "grid-in fuga"], [620, 0.95, 520, "grid-in"], [635, 0.62, 478, "explain"], [600, 0.8, 512, "grid-out"], [505, 0.62, 488, "grid-in cupo"], [635, 0.66, 470, "show-count"],
    [635, 0.8, 520, "show-count"], [635, 0.74, 505, "flow ahorro"], [620, 0.95, 520, "flow"], [635, 0.72, 482, "flow"], [560, 1, 520, "flow"], [620, 0.95, 520, "grid-in night"]];
  const PANELES_DESDE = 2, ARBOLES_DESDE = 10;
  const FONDOS = 12; // cuántas etapas (desde la 1) ya tienen foto en assets/fondos/etapa-NN.webp; las demás usan la escena dibujada
  // Por dónde corre la energía sobre cada foto (trazos en 1280 × 720). El 1 inicial la pinta en rojo: energía que se le paga a la red.
  const FLUJO = [
    [1, "M300 0L682 192L548 200"],
    [1, "M838 170L712 352", "M276 286V378", "M211 405a34 34 0 1 0 68 0a34 34 0 1 0-68 0"],
    [0, "M640 0L420 470", "M470 0L290 500", "M820 40L540 520"],
    [0, "M150 540L395 470L425 290", "M470 90L600 400"],
    [0, "M40 30L556 310", "M549 270a58 58 0 1 0 116 0a58 58 0 1 0-116 0"],
    [0, "M560 0L470 235", "M330 0L360 250", "M520 300V470"],
    [0, "M620 0L430 440", "M440 0L340 425"],
    [0, "M420 0L300 45", "M640 0L560 185", "M110 0L150 215"],
    [0, "M900 250L520 520", "M760 150L330 470"],
    [0, "M990 325L330 450", "M990 325L160 520"],
    [0, "M250 80L268 185V380", "M520 90L682 190"],
    [0, "M300 0L682 192L548 200"],
  ];
  const tpl = $("#sceneTpl").content;
  const fotos = []; // las fotos de las etapas (1,2 MB) se piden cuando la persona empieza a bajar, no al abrir la página
  stgs.forEach((s, i) => {
    const sc = $(".scene", s), p = (i + 0.5) / N;
    sc.append(tpl.cloneNode(true));
    if (i < FONDOS) {
      const src = `assets/fondos/etapa-${String(i + 1).padStart(2, "0")}.webp`, ph = new Image();
      ph.onload = () => s.classList.add("foto"); // si la foto no carga, queda la escena dibujada
      const [paga, ...ds] = FLUJO[i];
      fotos.push(() => { ph.src = src; $(".stg-photo image", sc).setAttribute("href", src); });
      sc.insertAdjacentHTML("beforeend", `<svg class="stg-photo${paga ? " paga" : ""}" viewBox="0 0 1280 720" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><image width="1280" height="720"/>${ds.map(d => `<path class="fl-base" d="${d}"/><path class="fl" d="${d}"/>`).join("")}</svg>`);
    }
    sc.className = "scene " + STG[i][3];
    s.classList.toggle("dark", i === 0 || i >= 8);
    s.classList.toggle("flip", i % 2 === 1); // Volti a la derecha y el contenido a la izquierda
    // hora del día: amanecer → día → tarde → noche
    sc.style.setProperty("--day", smooth((p - 0.03) / 0.2) * (1 - smooth((p - 0.6) / 0.16)));
    sc.style.setProperty("--dusk", smooth((p - 0.55) / 0.16) * (1 - smooth((p - 0.8) / 0.1)));
    sc.style.setProperty("--night", smooth((p - 0.8) / 0.1));
    const a = Math.PI * (0.95 - 0.9 * Math.min(1, p / 0.84)), m = smooth((p - 0.8) / 0.2);
    $(".sun", sc).setAttribute("transform", `translate(${400 + 340 * Math.cos(a)} ${440 - 340 * Math.sin(a) + (p > 0.84 ? (p - 0.84) * 900 : 0)})`);
    $(".moon", sc).setAttribute("transform", `translate(${170 + 120 * m} ${420 - 300 * m})`);
    $(".hill", sc).setAttribute("d", hill);
    $(".stars", sc).innerHTML = stars;
    $$(".tree-pos", sc).forEach(g => g.setAttribute("transform", `translate(${g.dataset.x} ${hillY(+g.dataset.x) + 4})`));
  });
  const pedirFotos = () => fotos.splice(0).forEach(f => f());
  scrollY > 0 ? pedirFotos() : addEventListener("scroll", pedirFotos, { once: true, passive: true });
  const svgs = stgs.map(s => $(".scene-svg", s));
  // La etapa del recibo muestra el mismo recibo de ejemplo, y Volti lo acerca mientras lo explica.
  const paper2 = paper.cloneNode(true);
  paper2.removeAttribute("id");
  $(".scene", stgs[1]).insertAdjacentHTML("afterend", '<div class="recibo-view stg-recibo" aria-hidden="true"></div>');
  $(".stg-recibo").append(paper2);
  // Las escenas que no están en pantalla no animan.
  const sio = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("vis", e.isIntersecting);
    const v = $(".scene-svg", e.target);
    e.isIntersecting ? v.unpauseAnimations() : v.pauseAnimations();
  }));
  stgs.forEach(s => sio.observe(s));

  // "say" es exactamente el texto del audio (GUION-VOZ.md); "val" es la cifra que la página agrega después de los dos puntos.
  // "spot" y "spot2" son lo que Volti señala en la etapa con cada frase.
  const LINES = [
    { key: "etapa-1", say: "Empecemos por lo que pasa hoy: cada mes, **esta plata sale de tu caja** hacia la red", val: () => money(R.gastoMes), num: () => dicePesos(R.gastoMes), spot: ".big",
      more: "Y *sube con el tiempo*. Al final de cinco años toda esa plata se fue, y a ti **no te quedó nada** en activos.", spot2: ".compare" },
    { key: "etapa-2", say: "Ahora mira tu recibo *por dentro*. Con todos los cargos, esto pagas **de verdad** por cada kilovatio", val: () => money(R.tarifaReal), num: () => dicePesos(R.tarifaReal), spot: ".trio", on: () => { hoy(); focusPaper(paper2, "tarifa"); },
      more: "Si pagas *contribución*, a la tarifa le suman un **veinte por ciento**. La energía que produces en tu techo **no paga** ese sobrecosto.", spot2: ".tip", on2: () => focusPaper(paper2, "contrib"),
      extra: [ // el mismo recibo en el tiempo
        { key: "etapa-2c", say: "Y mira cómo ha subido. **Hace cinco años**, este mismo consumo te costaba cerca de", val: () => money(R.hace5), num: () => dicePesos(R.hace5), spot: '[data-ep="-1"]', on: () => epoca(-1) },
        { key: "etapa-2d", say: "**Hoy**, por lo mismo, pagas", val: () => money(R.gastoMes), num: () => dicePesos(R.gastoMes), spot: '[data-ep="0"]', on: () => epoca(0) },
        { key: "etapa-2e", say: "Y si sigue subiendo igual, **en cinco años** vas a pagar cerca de", val: () => money(R.en5), num: () => dicePesos(R.en5), spot: '[data-ep="1"]', on: () => epoca(1) },
      ] },
    { key: "etapa-3", say: "¿Cómo funciona? El **sol** cae en los *paneles*, el *inversor* la convierte y tu casa o negocio la usa **al instante**.", spot: ".how",
      more: "No usa combustible ni hace ruido. Un techo que hoy *no hace nada* pasa a **producir energía todos los días**." },
    { key: "etapa-4", say: "**De día produces**, y lo que te sobra se entrega a la red. **De noche**, la red te respalda. Un *medidor* lleva la cuenta.", spot: ".duo",
      more: "Así lo regula la *CREG*. Sigues conectado como siempre: si se nubla o cae la noche, tomas de la red **la energía que te falte**." },
    { key: "etapa-5", say: "Algo importante: cada transformador tiene un **cupo limitado** para energía solar. *Quien llega primero*, lo usa.", spot: ".big",
      more: "Ese cupo alcanza para **muy pocos predios** grandes por cuadra. Por eso lo primero que hacemos es revisar el tuyo, **gratis**.", spot2: ".cuadra" },
    { key: "etapa-6", say: "Con el sol de Cali, **esta es la planta** que necesita tu techo para cubrir tu consumo", val: () => `${R.paneles} paneles de 725 W`, num: () => [...decir(R.paneles), "paneles"], spot: ".trio",
      more: "No es un kit igual para todos: la calculamos con *tu consumo* y con el **espacio que de verdad tienes** en el techo." },
    { key: "etapa-7", say: "Y tú **no te preocupas por nada**: hacemos el *diagnóstico*, el *diseño*, la *instalación* y el *trámite* con tu operador.", spot: ".timeline",
      more: "El medidor nuevo tarda de *tres a cuatro meses*. Mientras tanto, con nuestro **Smart Meter** ahorras **desde la primera semana**." },
    { key: "etapa-8", say: "Este es el dinero que **deja de salir de tu caja** cada mes, desde que la planta empieza a producir", val: () => money(R.ahorroMes), num: () => dicePesos(R.ahorroMes), spot: ".big",
      more: "Eso sí, *cuentas claras*: agua, aseo y alumbrado siguen aparte en tu recibo. La planta reduce **solo la energía**.", spot2: ".compare" },
    { key: "etapa-9", say: "Piénsalo como un **billete**: pagas *mucho menos* de lo que ibas a gastar en luz. En cinco años liberas", val: () => cop(Math.max(0, R.libera)), num: () => diceCop(Math.max(0, R.libera)), spot: ".compare",
      more: "Es **la misma plata** que ya ibas a gastar, pero ahora compra *algo tuyo* que se queda en tu techo.", spot2: ".big" },
    { key: "etapa-10", say: "Y tu planta **se paga sola**, con tu propio ahorro. Retorno estimado", val: () => `${num(R.retorno, 1)} años`, num: () => diceDec(Math.round(R.retorno * 10), ["anos"]), spot: ".big",
      more: "Si eres empresa, la **Ley mil setecientos quince** puede acortar ese tiempo con *beneficios tributarios*. Te ayudamos con el trámite.", spot2: ".payback" },
    { key: "etapa-11", say: "Después tienes **energía propia casi gratis** por muchos años más. Ganancia en veinticinco años", val: () => cop(R.ganancia), num: () => diceCop(R.ganancia), spot: ".summary",
      more: "Los paneles tienen una vida útil de **más de veinticinco años**. Cada mes después del retorno es *plata que se queda en tu caja*.", spot2: ".big" },
    { key: "etapa-12", say: "Cae la noche, y tu techo **ya trabajó todo el día** para ti. ¿Validamos tus números? **Escríbenos por WhatsApp**.", spot: ".btn-sun",
      more: "Este es *tu plan* en resumen. Si quieres cambiar un dato, toca **cambiar mis datos** y lo recalculo al instante.", spot2: "[data-edit]",
      extra: [{ key: "etapa-12c", say: "Ahora **ingresa tus datos** y conoce lo que puedes lograr *en tus condiciones*. **Mejora tu futuro** con *Generación Solar del Pacífico*.", spot: ".btn-sun" }] },
  ];
  // Cómo dice Volti cada cifra, igual a como se muestra: pesos exactos, millones con un decimal, años con un decimal.
  const diceDec = (t, fin) => [...decir(Math.floor(t / 10)), ...(t % 10 ? ["coma", t % 10 === 1 ? "uno" : String(t % 10)] : []), ...fin]; // t = valor × 10
  const dicePesos = v => [...decir(v), v >= 1e6 && Math.round(v) % 1e6 === 0 ? "de-pesos" : "pesos"];
  function diceCop(v) { return Math.abs(v) >= 1e7 ? diceDec(v < 1e8 ? Math.round(v / 1e5) : Math.round(v / 1e6) * 10, ["millones", "de-pesos"]) : dicePesos(v); }
  const lineText = l => (l.val ? `${l.say}: **${l.val()}**.` : l.say);
  const stPoses = [["think"], ["point"], ["present", { charging: true }], ["point"], ["think"], ["present", { charging: true }],
    ["present", { happy: true }], ["point", { happy: true, charging: true }], ["present", { happy: true }], ["point", { happy: true }], ["present", { happy: true }], ["wave", { happy: true }]]; // "cheer" (salta) queda solo para cuando alguien envía sus datos

  function countUp(el) {
    const key = el.dataset.out, to = R[key === "fuga5M" ? "fuga5" : key === "inversionM" ? "inversion" : key];
    if (reduce || typeof to !== "number") return;
    const t0 = performance.now() + 350, dur = 1000;
    (function tick(t) {
      const k = clamp((t - t0) / dur);
      el.textContent = OUT[key]({ ...R, [key]: to * (1 - (1 - k) ** 3), fuga5: key === "fuga5M" ? to * (1 - (1 - k) ** 3) : R.fuga5, inversion: key === "inversionM" ? to * (1 - (1 - k) ** 3) : R.inversion });
      if (k < 1) requestAnimationFrame(tick);
    })(performance.now());
  }

  // Lo que se ve en la etapa que está en pantalla: los paneles se instalan, crecen los árboles y los números cuentan.
  function setStation(i) {
    if (i === current) return;
    current = i;
    stgs.forEach((s, k) => s.classList.toggle("on", k === i));
    stCards.forEach((c, k) => c.classList.toggle("on", k === i));
    steps.forEach((s, k) => { s.classList.toggle("done", k < i); s.classList.toggle("now", k === i); });
    journey.style.setProperty("--tp", i / (N - 1));
    const rps = $$(".rp", stgs[i]), shown = i >= PANELES_DESDE ? Math.min(R.paneles, rps.length) : 0;
    rps.forEach(p => p.classList.remove("on"));
    requestAnimationFrame(() => requestAnimationFrame(() => rps.forEach((p, k) => p.classList.toggle("on", k < shown))));
    $(".panel-count", stgs[i]).textContent = "× " + R.paneles;
    $$(".tree", stgs[i]).forEach(t => t.classList.toggle("on", i >= ARBOLES_DESDE));
    $$("[data-out]", stCards[i]).forEach(countUp);
    hoy();
  }
  // Primero la idea principal; si la persona se queda en la etapa, sigue el detalle.
  function speakStation(i) {
    const l = LINES[i], [p, o] = stPoses[i];
    narrate([
      { k: l.key, t: () => lineText(l), spot: l.spot, pose: [p, o], on: l.on, hold: l.val ? 1600 : 0, num: l.num },
      { k: l.key + "b", t: l.more, spot: l.spot2 || l.spot, pose: [p === "present" ? "point" : "present", o], on: l.on2 },
      ...(l.extra || []).map(x => ({ k: x.key, t: () => lineText(x), spot: x.spot, pose: ["point", o], on: x.on, hold: x.val ? 1600 : 0, num: x.num })),
    ], i === N - 1 ? { cue: "Ver mi plan y contactos", go: abrirPlan, end: finRecorrido } : {});
  }
  // Al terminar el recorrido se abre tu-plan.html con los números de la persona: ahí deja sus datos y se le avisa a Meta (lead_calificado).
  function abrirPlan() {
    try {
      sessionStorage.setItem("gsp_plan", JSON.stringify({ nuevo: true, propio: touched, califica: R.califica, fila: calcFila(), proyecto: proyecto(),
        ver: { planta: R.paneles + " paneles", ahorro: money(R.ahorroMes), inversion: cop(R.inversion), retorno: num(R.retorno, 1) + " años" } }));
    } catch {}
    location.href = "tu-plan.html";
  }
  $("#aMiPlan").addEventListener("click", e => { e.preventDefault(); abrirPlan(); });
  // Se abre sola una vez por visita: si la persona se devuelve a la página, no la vuelve a sacar.
  function finRecorrido() {
    const me = cur;
    let ya = false;
    try { ya = !!sessionStorage.getItem("gsp_plan"); } catch {}
    if (!ya) setTimeout(() => cur === me && zone === "e" + (N - 1) && !document.hidden && !dedo && abrirPlan(), 1500);
  }
  // La cámara de cada escena se acerca mientras la etapa entra en pantalla.
  function camera(i, q) {
    const [f, z0, b] = STG[i], m = innerWidth < 821, z = (m ? 0.6 : z0) * (1.16 - 0.16 * smooth(q));
    const cx = m ? f : f + (i % 2 ? -96 : 96) * z;
    svgs[i].setAttribute("viewBox", `${cx - 400 * z} ${b - 520 * z} ${800 * z} ${520 * z}`);
    stgs[i].style.setProperty("--pz", 1.14 - 0.14 * smooth(q)); // la foto de fondo también se acerca
  }
  function journeyFrame() {
    const H = innerHeight, r = journey.getBoundingClientRect();
    journey.classList.toggle("in", r.top < H * 0.5 && r.bottom > H * 0.5);
    if (r.bottom < 0 || r.top > H) return;
    stgs.forEach((s, i) => {
      const b = s.getBoundingClientRect();
      if (b.bottom < 0 || b.top > H) return;
      camera(i, reduce ? 1 : clamp(1 - b.top / H));
      if (b.top <= H * 0.5 && b.bottom > H * 0.5) setStation(i);
    });
  }

  /* ---------- Ir a una etapa ---------- */
  let glideId = 0, mano = -1e9; // "mano": última vez que la persona movió la página
  const stationTop = i => stgs[i].getBoundingClientRect().top + scrollY;
  function scrollToY(y) {
    if (dedo) return; // con el dedo en la pantalla nunca se mueve sola
    const from = scrollY, dist = y - from, id = ++glideId, root = document.documentElement;
    const dur = reduce ? 0 : Math.min(2600, Math.max(1100, Math.abs(dist) * 1.1));
    const t0 = performance.now();
    root.classList.add("gliding"); // sin imán de secciones mientras la página viaja sola
    return new Promise(res => {
      (function step(t) {
        if (id !== glideId) return res(false);
        const k = dur ? clamp((t - t0) / dur) : 1;
        window.scrollTo({ top: from + dist * eInOut(k), behavior: "instant" });
        if (k < 1) return requestAnimationFrame(step);
        root.classList.remove("gliding");
        res(true);
      })(t0);
    });
  }
  // La rueda, el dedo o el teclado cancelan el viaje automático.
  ["wheel", "touchstart", "touchmove", "keydown"].forEach(ev => addEventListener(ev, () => { imanListo = true; mano = performance.now(); glideId++; document.documentElement.classList.remove("gliding"); }, { passive: true }));
  let quieto = 0;
  ["wheel", "touchend", "keyup"].forEach(ev => addEventListener(ev, () => {
    if (zone !== "obra") return;
    clearTimeout(quieto);
    quieto = setTimeout(() => {
      const r = obra.getBoundingClientRect();
      if (cur && !cur.done && zone === "obra" && (innerWidth < 821 || (r.top <= 1 && r.bottom >= innerHeight - 1))) autoRun(cur);
    }, 1200);
  }, { passive: true }));
  $$("[data-go]").forEach(b => b.addEventListener("click", () => { scrollToY(stationTop(+b.dataset.go)); }));
  $("[data-edit]").addEventListener("click", () => { scrollToY($("#calculadora").getBoundingClientRect().top + scrollY); });

  // En celular, la foto de cada etapa crece hasta ocupar el alto que deja libre el texto (la etapa 2 lleva el recibo, con su medida).
  function fotoAlta() {
    stgs.forEach((s, i) => i !== 1 && s.style.setProperty("--sh", innerWidth < 821 && !reduce ? clamp(innerHeight - 156 - stCards[i].offsetHeight, innerHeight * 0.22, innerHeight * 0.46) + "px" : ""));
  }

  /* ---------- Bucle de scroll ---------- */
  const nav = $("#nav"), dark = [$("#obra"), $("#socio"), $("#empresas"), $(".foot"), ...stgs.filter(s => s.classList.contains("dark"))];
  function frame() {
    partnerFrame(); obraFrame(); journeyFrame(); zoneFrame(); storyFrame(); lookAt();
    navFrame();
  }
  function navFrame() {
    const onDark = dark.some(s => { const r = s.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; }) || win.classList.contains("open") && vp > 0.66 && story.getBoundingClientRect().bottom > 40;
    nav.classList.toggle("on-dark", onDark);
  }
  let ticking = false;
  // Imán: al soltar a mitad de camino entre dos pantallas, la página termina de llegar a la que sigue. Así nadie se queda en medio ni se pasa.
  // Corrige una sola vez por gesto: si el celular la mueve después, no insiste.
  let dedo = false, imanT = 0, imanListo = true;
  function iman() {
    if (!imanListo || reduce || dedo || enHola || guideOpen || document.documentElement.classList.contains("gliding") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
    const H = innerHeight, y = scrollY, top = el => el.getBoundingClientRect().top + y, t0 = top(story), u = story.offsetHeight / 3;
    const ys = [t0, t0 + u, t0 + 2 * u, ...[$("#calculadora"), ...stgs, obra, partner, $("#empresas")].map(top)];
    const k = ys.findIndex(v => v > y + 3);
    if (k < 1 || y - ys[k - 1] < 3) return;
    const a = ys[k - 1], b = ys[k], una = b - a <= H * 1.12; // "una": la sección cabe en una pantalla
    const ve = (H - (b - y)) / H, min = una ? 0.07 : 0.2; // cuánto se ve ya de la que sigue
    if (ve <= 0) return;
    imanListo = false;
    scrollToY(dir > 0 ? (ve > min ? b : una ? a : b - H) : 1 - ve > min ? (una ? a : b - H) : b);
  }
  const PAUSA = matchMedia("(pointer:coarse)").matches ? 320 : 160; // el dedo deja la página rodando: hay que esperar a que pare
  const suelta = ms => { clearTimeout(imanT); imanT = setTimeout(iman, ms); };
  ["touchstart", "touchmove"].forEach(ev => addEventListener(ev, () => { dedo = true; clearTimeout(imanT); }, { passive: true }));
  ["touchend", "touchcancel"].forEach(ev => addEventListener(ev, e => { dedo = e.touches.length > 0; suelta(PAUSA); }, { passive: true }));
  addEventListener("scroll", () => {
    if (Math.abs(scrollY - lastY) > 1) { dir = scrollY > lastY ? 1 : -1; lastY = scrollY; }
    suelta(PAUSA);
  }, { passive: true });
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
  let ancho = innerWidth;
  addEventListener("resize", () => {
    // En celular la barra del navegador entra y sale al bajar: solo cambia el alto, y volver a medir todo ahí hace saltar la página.
    if (innerWidth === ancho && PAUSA > 160) return place();
    ancho = innerWidth;
    obraSize(); fitHero(); fotoAlta(); frame(); place(true);
  });

  /* ---------- Inicio ---------- */
  unlock(); // si el navegador ya permite audio, no hace falta el toque
  syncRange(); update(); obraSize(); fitHero(); fotoAlta(); frame(); place(true);
  document.fonts?.ready.then(() => { obraSize(); fitHero(); fotoAlta(); frame(); place(true); });
})();

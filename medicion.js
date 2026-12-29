// Medición y aviso de cookies de todo el sitio (va en todas las páginas, antes de app.js).
// Pon aquí los ID de las cuentas de GSP. Vacíos = no se carga nada. Con ID, solo se cargan si el visitante acepta.
(() => {
  // La copia de GitHub Pages manda al dominio propio, para que Google no vea dos sitios iguales.
  if (location.hostname.endsWith("github.io")) return location.replace("https://www.generacionsolardelpacifico.com" + location.pathname + location.search + location.hash);

  const TR = {
    gtm: "GTM-PNH3N9QQ", // Google Tag Manager, p. ej. "GTM-XXXXXXX" (dentro van Google Analytics y las conversiones de Google Ads)
    metaPixel: "", // Píxel de Meta (Facebook e Instagram), p. ej. "1234567890123456"
  };
  const KEY = "gsp_cookies"; // lo que eligió el visitante: "todas" o "necesarias"
  const dl = (window.dataLayer = window.dataLayer || []);
  function gtag() { dl.push(arguments); }
  const consent = v => ({ ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  const choice = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  gtag("consent", "default", consent("denied")); // Consent Mode de Google: todo negado hasta que acepten

  // Lo que pasó en esta página antes de aceptar las cookies espera aquí; si no aceptan, nunca sale.
  const antes = [];
  function meta(event, data) {
    if (!window.fbq) return antes.push([event, data]);
    fbq("trackCustom", event, data);
    if (event === "whatsapp_click") fbq("track", "Contact");
    if (event === "solicitud_guardada") fbq("track", "Lead");
  }
  let loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    gtag("consent", "update", consent("granted"));
    const add = src => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); };
    if (TR.gtm) { dl.push({ "gtm.start": Date.now(), event: "gtm.js" }); add("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(TR.gtm)); }
    if (TR.metaPixel) {
      const f = (window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); });
      window._fbq = window._fbq || f; f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
      add("https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", TR.metaPixel); fbq("track", "PageView");
      antes.splice(0).forEach(a => meta(...a));
    }
  }

  // De qué anuncio llegó (utm_source / utm_medium / utm_campaign de la URL). Dura hasta que se cierra la pestaña, para no perderlo al pasar de una página a otra.
  const q = new URLSearchParams(location.search);
  let ref = ["utm_source", "utm_medium", "utm_campaign"].map(k => q.get(k)).filter(Boolean).join(" / ").replace(/[^\w .\/-]/g, "").slice(0, 80);
  try { ref ? sessionStorage.setItem("gsp_ref", ref) : (ref = sessionStorage.getItem("gsp_ref") || ""); } catch {}
  window.gspRef = ref;

  // shortcut: solo navegador; la API de conversiones de Meta necesita un servidor que reenvíe estos eventos.
  window.gspTrack = (event, data = {}) => {
    dl.push({ event, ...data, ...(ref && { ref }) });
    meta(event, data);
  };

  // WhatsApp: el número sale de ajustes.js. Si allá queda mal escrito, se usa el de la empresa.
  let wa = String(window.GSP_WHATSAPP || "").replace(/\D/g, "");
  if (/^3\d{9}$/.test(wa)) wa = "57" + wa; // celular colombiano sin el 57
  if (!/^\d{11,15}$/.test(wa)) wa = "573189132515";
  window.gspWaVer = "+" + wa.replace(/^57(\d{3})(\d{3})(\d{4})$/, "57 $1 $2 $3");
  window.gspWa = texto => `https://wa.me/${wa}?text=${encodeURIComponent(texto + (ref ? `\n(Ref: ${ref})` : ""))}`; // Ref: de qué anuncio llegó
  // Abre el chat en otra pestaña; si el navegador la bloquea (Instagram, Facebook), va directo.
  window.gspAbreWa = texto => { const w = open(gspWa(texto), "_blank"); w ? (w.opener = null) : (location.href = gspWa(texto)); };
  document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
    a.href = a.href.replace(/wa\.me\/\d+/, "wa.me/" + wa);
    a.querySelectorAll("b,span").forEach(e => { if (/^\+57 [\d ]+$/.test(e.textContent)) e.textContent = gspWaVer; });
  });

  function banner() {
    if (document.getElementById("ck")) return;
    document.body.insertAdjacentHTML("beforeend", '<div class="ck" id="ck" role="dialog" aria-label="Aviso de cookies"><p><b>Cookies y medición.</b> Usamos lo necesario para que el sitio funcione y, solo si aceptas, cookies de medición y publicidad de Google y Meta para saber qué páginas y anuncios sirven. <a href="politica-de-cookies.html">Política de cookies</a></p><div><button type="button" class="btn btn-line btn-sm" data-ck="necesarias">Solo necesarias</button><button type="button" class="btn btn-sun btn-sm" data-ck="todas">Aceptar todas</button></div></div>');
  }

  document.addEventListener("click", e => {
    const ev = e.target.closest("[data-ev]"), open = e.target.closest("[data-cookies]"), b = e.target.closest("[data-ck]");
    if (ev) gspTrack(ev.dataset.ev, { place: ev.dataset.place || "" });
    if (open) { e.preventDefault(); banner(); document.querySelector("#ck button").focus(); }
    if (!b) return;
    const before = choice();
    try { localStorage.setItem(KEY, b.dataset.ck); } catch {}
    document.getElementById("ck").remove();
    if (b.dataset.ck === "todas") return load();
    if (before !== "todas") return;
    // Retira el permiso: borra las cookies de medición de este dominio y recarga sin los scripts.
    document.cookie.split(";").map(c => c.split("=")[0].trim()).filter(n => /^(_ga|_gid|_gcl|_fbp|_fbc)/.test(n))
      .forEach(n => [location.hostname, "." + location.hostname.split(".").slice(-2).join(".")].forEach(d => (document.cookie = `${n}=; max-age=0; path=/; domain=${d}`)));
    location.reload();
  });

  const c = choice();
  // En celular, el inicio es para Volti: el aviso sale al empezar a bajar. Mientras tanto no se carga nada de medición.
  const story = document.getElementById("inicio");
  if (c === "todas") load();
  else if (!c && story && innerWidth < 821) addEventListener("scroll", function f() { if (scrollY > innerHeight * 0.4) { removeEventListener("scroll", f); choice() || banner(); } }, { passive: true });
  else if (!c) banner();
})();

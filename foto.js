// Foto del recibo: cualquier botón [data-foto] abre la cámara del celular (en computador, el selector de archivos)
// y muestra la foto. La persona puede enviarla a GSP (se guarda privada en Supabase, con su celular y su autorización;
// ver datos.js) o pasarla a WhatsApp con el menú de compartir del dispositivo.
// shortcut: no lee los números de la foto (eso pide un lector OCR o un servidor); la revisa un asesor.
(() => {
  const NUM = "573189132515"; // el mismo número de CONFIG.whatsapp (calc.js)
  const TXT = "Hola GSP, les envío la foto de mi recibo de energía para que revisen mi consumo y el cupo de mi transformador.";
  const chat = `https://wa.me/${NUM}?text=${encodeURIComponent(TXT + (window.gspRef ? `\n(Ref: ${gspRef})` : ""))}`;

  document.body.insertAdjacentHTML("beforeend", `<input type="file" accept="image/*" id="fotoIn" hidden>
<dialog class="foto-dlg" id="fotoDlg" aria-labelledby="fotoT">
  <h2 id="fotoT">La foto de tu recibo</h2>
  <img id="fotoImg" alt="Foto que acabas de tomar de tu recibo">
  <form id="fotoForm" novalidate>
    <label class="foto-tel">Tu celular, para que un asesor te escriba<input id="fotoTel" type="tel" inputmode="tel" autocomplete="tel" required pattern="[0-9 +]{7,15}" maxlength="15"></label>
    <label class="check"><input type="checkbox" id="fotoOk" required> <span>Autorizo a Generación Solar del Pacífico S.A.S. a guardar esta foto y tratar mis datos para contactarme, según la <a href="politica-de-datos.html" target="_blank">política de tratamiento de datos</a> (Ley 1581 de 2012).</span></label>
    <button type="submit" class="btn btn-sun btn-block" id="fotoUp">Enviar la foto a GSP</button>
    <p class="form-msg" id="fotoMsg" role="status" aria-live="polite"></p>
  </form>
  <p id="fotoP"></p>
  <button type="button" class="btn btn-line btn-block" id="fotoSend">Enviar la foto por WhatsApp</button>
  <a class="btn btn-line btn-block" id="fotoChat" href="${chat}" target="_blank" rel="noopener">Abrir el chat de GSP</a>
  <p class="foto-mas"><button type="button" class="link" data-foto-otra="cam">Tomar otra foto</button> <button type="button" class="link" data-foto-otra="gal">Elegir una guardada</button> <button type="button" class="link" id="fotoX">Cerrar</button></p>
  <p class="fine">Si la envías a GSP, la guardamos de forma privada para que un asesor la revise. Por WhatsApp sale directo de tu dispositivo.</p>
</dialog>`);
  const $ = id => document.getElementById(id);
  const input = $("fotoIn"), dlg = $("fotoDlg"), img = $("fotoImg"), send = $("fotoSend"), form = $("fotoForm"), up = $("fotoUp"), tel = $("fotoTel");
  let file = null, place = "";
  const track = (paso) => window.gspTrack?.("foto_recibo", { place, paso });
  const say = (cls, t) => { $("fotoMsg").className = "form-msg " + cls; $("fotoMsg").textContent = t; };
  form.hidden = !window.gspSubirFoto; // sin datos.js solo queda WhatsApp

  function pick(cam) {
    cam ? input.setAttribute("capture", "environment") : input.removeAttribute("capture"); // con "capture" el celular abre la cámara de una
    input.value = "";
    input.click();
  }
  input.addEventListener("change", () => {
    const f = input.files[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) return alert("Ese archivo no es una foto. Elige una imagen de tu recibo.");
    file = f;
    URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(f);
    const puede = !!navigator.canShare?.({ files: [f] });
    send.hidden = !puede;
    const t = puede
      ? "envíala por WhatsApp y elige el chat de Generación Solar del Pacífico (+57 318 913 2515)."
      : "abre el chat de GSP en WhatsApp y adjúntala con el clip.";
    $("fotoP").textContent = form.hidden ? t[0].toUpperCase() + t.slice(1) : "O, si prefieres, " + t;
    up.disabled = false;
    say("", "");
    if (!dlg.open) dlg.showModal();
    track("tomada");
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    tel.setAttribute("aria-invalid", !tel.checkValidity());
    if (!tel.checkValidity() || !$("fotoOk").checked) return say("err", "Escribe tu celular y acepta el tratamiento de datos.");
    up.disabled = true; // evita subir la misma foto dos veces
    say("", "Enviando la foto…");
    try {
      const foto = await gspSubirFoto(file);
      await gspGuardar({ origen: "foto", lugar: place, telefono: tel.value, acepto: true, foto });
      say("ok", "Recibimos tu foto. Un asesor te escribe a ese celular.");
      track("subida");
    } catch {
      up.disabled = false;
      say("err", "No pudimos subir la foto. Envíala por WhatsApp con el botón de abajo.");
    }
  });
  send.addEventListener("click", () => {
    track("enviar");
    navigator.share({ files: [file], text: TXT }).catch(() => {}); // si la persona cancela el menú, no pasa nada
  });
  $("fotoX").addEventListener("click", () => dlg.close());
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-foto],[data-foto-otra]");
    if (!b) return;
    if (b.dataset.foto) place = b.dataset.foto;
    pick(b.dataset.fotoOtra !== "gal");
  });
})();

// Foto del recibo: cualquier botón [data-foto] abre la cámara del celular (en computador, el selector de archivos),
// muestra la foto y la pasa a WhatsApp con el menú de compartir del dispositivo.
// La foto no se sube a ningún servidor ni se guarda en la página.
// shortcut: no lee los números de la foto (eso pide un lector OCR o un servidor); la revisa un asesor.
(() => {
  const NUM = "573189132515"; // el mismo número de CONFIG.whatsapp (calc.js)
  const TXT = "Hola GSP, les envío la foto de mi recibo de energía para que revisen mi consumo y el cupo de mi transformador.";
  const chat = `https://wa.me/${NUM}?text=${encodeURIComponent(TXT + (window.gspRef ? `\n(Ref: ${gspRef})` : ""))}`;

  document.body.insertAdjacentHTML("beforeend", `<input type="file" accept="image/*" id="fotoIn" hidden>
<dialog class="foto-dlg" id="fotoDlg" aria-labelledby="fotoT">
  <h2 id="fotoT">La foto de tu recibo</h2>
  <img id="fotoImg" alt="Foto que acabas de tomar de tu recibo">
  <p id="fotoP"></p>
  <button type="button" class="btn btn-wa btn-block" id="fotoSend">Enviar la foto por WhatsApp</button>
  <a class="btn btn-line btn-block" id="fotoChat" href="${chat}" target="_blank" rel="noopener">Abrir el chat de GSP</a>
  <p class="foto-mas"><button type="button" class="link" data-foto-otra="cam">Tomar otra foto</button> <button type="button" class="link" data-foto-otra="gal">Elegir una guardada</button> <button type="button" class="link" id="fotoX">Cerrar</button></p>
  <p class="fine">La foto no se sube a esta página: sale de tu dispositivo directo a WhatsApp. Al enviarla aceptas la <a href="politica-de-datos.html" target="_blank">política de datos</a>.</p>
</dialog>`);
  const $ = id => document.getElementById(id);
  const input = $("fotoIn"), dlg = $("fotoDlg"), img = $("fotoImg"), send = $("fotoSend");
  let file = null, place = "";
  const track = (paso) => window.gspTrack?.("foto_recibo", { place, paso });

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
    $("fotoChat").className = "btn btn-block " + (puede ? "btn-line" : "btn-wa");
    $("fotoP").textContent = puede
      ? "Toca enviar y, en WhatsApp, elige el chat de Generación Solar del Pacífico (+57 318 913 2515). Si nunca nos has escrito, abre primero el chat."
      : "Este navegador no puede pasar la foto a WhatsApp. Abre el chat de GSP y adjúntala con el clip.";
    if (!dlg.open) dlg.showModal();
    track("tomada");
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

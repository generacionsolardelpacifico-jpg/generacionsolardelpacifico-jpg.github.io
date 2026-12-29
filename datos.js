// Guarda en Supabase lo que la persona decide enviar: contactos, fotos de recibo y cálculos.
// La clave es la pública (publishable), hecha para ir en la página: solo deja insertar; no puede leer ni borrar.
// Si Supabase falla, la página sigue funcionando por WhatsApp: quien llama decide qué hacer con el error.
(() => {
  const BASE = "https://hwwuhxkqldzaojcuzwbd.supabase.co", KEY = "sb_publishable_Cer3s6GLnm-gXip-IxHzbw_bc8zybKj";
  const post = (path, body, type) =>
    fetch(BASE + path, { method: "POST", keepalive: typeof body === "string", /* termina de guardar aunque se abra WhatsApp encima */ headers: { apikey: KEY, "Content-Type": type, Prefer: "return=minimal" }, body })
      .then(r => { if (!r.ok) throw new Error("Supabase " + r.status); });

  // Deja la fila como la espera la tabla "solicitudes": textos recortados, vacíos como null.
  function fila(d) {
    const o = {};
    for (const [k, v] of Object.entries({ ...d, ref: window.gspRef }))
      o[k] = typeof v === "string" ? v.trim().slice(0, 500) || null : typeof v === "number" ? (isFinite(v) ? Math.round(v * 100) / 100 : null) : v ?? null;
    return o;
  }
  // "solicitud_guardada" es la conversión de los anuncios: alguien dejó su celular (los cálculos anónimos no cuentan).
  window.gspGuardar = d => post("/rest/v1/solicitudes", JSON.stringify(fila(d)), "application/json")
    .then(() => { if (d.origen !== "calculo") window.gspTrack?.("solicitud_guardada", { origen: d.origen }); });

  // El mensaje que llega al WhatsApp del asesor: quién es y qué proyecto simuló. "propio" = escribió sus datos en la calculadora.
  const mensaje = (d, proyecto, propio) => ["Hola, estoy interesado en un proyecto de energía solar.", "\n*Mis datos*",
    `• Nombre: ${d.nombre.trim()}`, `• Celular: ${d.telefono.trim()}`, d.ciudad?.trim() && `• Ciudad: ${d.ciudad.trim()}`,
    proyecto && `\n*Datos del proyecto*${propio ? "" : " (ejemplo de la calculadora: falta revisar mi recibo)"}`, proyecto].filter(Boolean).join("\n");
  window.gspMensaje = mensaje;

  // La foto se pasa a JPG de máximo 1800 px: pesa menos y pierde los datos ocultos de la cámara (ubicación).
  async function aJpg(file) {
    const img = await createImageBitmap(file), k = Math.min(1, 1800 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, "image/jpeg", 0.82));
    if (!blob) throw new Error("No se pudo preparar la foto");
    return blob;
  }
  // Sube la foto al almacén privado "recibos" y devuelve el nombre con el que quedó.
  window.gspSubirFoto = async file => {
    const nombre = crypto.randomUUID() + ".jpg";
    await post("/storage/v1/object/recibos/" + nombre, await aJpg(file), "image/jpeg");
    return nombre;
  };
  if (typeof module !== "undefined") module.exports = { fila, mensaje }; // para la prueba
})();

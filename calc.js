// Calculadora de fuga a 5 años (brief GSP). Función pura: la usan la página y el test (calc.test.js).
// Valores tomados del brief de dirección general; los marcados "validar" deben confirmarse con el equipo técnico.
const CONFIG = {
  whatsapp: "573189132515",            // número corporativo
  tarifaBase: { emcali: 915, celsia: 915, otro: 915 }, // COP/kWh sin contribución (brief: $915). validar CELSIA; "otro" es solo el punto de partida: la persona escribe la de su recibo
  contribucion: 0.2,                   // 20% comercial / estratos 5 y 6
  costoKwp: { contado: 4000000, financiado: 4500000 }, // COP por kWp (referencia del brief)
  panelW: 725,                         // W por panel
  panelM2: 3.1,                        // m² por panel de 725 W (validar con la ficha del panel)
  hsp: 4.5,                            // horas sol pico Cali / Valle (validar)
  rendimiento: 0.82,                   // pérdidas del sistema
  alzaTarifa: 0.1315,                  // alza anual: calibrada para reproducir el ejemplo del brief ($2M/mes → $156M en 5 años). validar
  degradacion: 0.005,                  // pérdida anual de producción de los paneles
  vidaUtil: 25,                        // años
  minKwh: 500,                         // factura calificada (>500 kWh/mes)
};

function calcular({ operador = "emcali", kwh, tarifa, contribucion = false }, c = CONFIG) {
  const base = tarifa || c.tarifaBase[operador] || c.tarifaBase.emcali;
  const tarifaReal = contribucion ? base * (1 + c.contribucion) : base;
  const gastoMes = kwh * tarifaReal;
  const kwpNecesario = kwh / (c.hsp * 30 * c.rendimiento);
  const paneles = Math.max(1, Math.ceil((kwpNecesario * 1000) / c.panelW));
  const kwp = (paneles * c.panelW) / 1000;
  const generacion = kwp * c.hsp * 30 * c.rendimiento;            // kWh/mes
  const ahorroMes = Math.min(generacion, kwh) * tarifaReal;        // solo energía: agua, aseo y alumbrado siguen aparte
  const inversion = kwp * c.costoKwp.contado;
  const inversionFin = kwp * c.costoKwp.financiado;

  let fuga5 = 0, acumulado = 0, retorno = null;
  for (let año = 0; año < c.vidaUtil; año++) {
    if (año < 5) fuga5 += gastoMes * 12 * (1 + c.alzaTarifa) ** año;
    const delAño = ahorroMes * 12 * (1 + c.alzaTarifa) ** año * (1 - c.degradacion) ** año;
    if (retorno === null && acumulado + delAño >= inversion) retorno = año + (inversion - acumulado) / delAño;
    acumulado += delAño;
  }
  const libera = fuga5 - inversion;
  const alza5 = (1 + c.alzaTarifa) ** 5, mil = v => Math.round(v / 1000) * 1000; // estimados: se redondean a miles
  return {
    operador, tarifaBase: base, tarifaReal, contribucion, kwh, gastoMes,
    hace5: mil(gastoMes / alza5), en5: mil(gastoMes * alza5), // el mismo recibo hace 5 años y dentro de 5, con la misma alza anual
    sobrecostoMes: gastoMes - kwh * base,                 // lo que se paga por la contribución
    sobrecosto5: contribucion ? fuga5 * (c.contribucion / (1 + c.contribucion)) : 0,
    paneles, kwp, area: paneles * c.panelM2, generacion,
    cobertura: Math.min(1, generacion / kwh),
    ahorroMes, inversion, inversionFin, fuga5, libera, liberaPct: libera / fuga5,
    retorno: retorno ?? c.vidaUtil, añosLibres: Math.max(0, c.vidaUtil - (retorno ?? c.vidaUtil)),
    ahorroVida: acumulado, ganancia: acumulado - inversion,
    califica: kwh >= c.minKwh,
  };
}

// Piezas de audio (assets/voz/n/*.mp3) que, pegadas en orden, dicen un entero: 1999458 → un · millón · novecientos · noventa y nueve · mil · cuatrocientos · cincuenta y ocho.
function decir(n) {
  n = Math.round(Math.abs(n));
  if (!n) return ["cero"];
  const sub = x => [x === 100 ? "cien" : x > 199 ? "c" + Math.floor(x / 100) + "00" : x > 99 ? "ciento" : "", x % 100 ? String(x % 100) : ""].filter(Boolean);
  const M = Math.floor(n / 1e6), K = Math.floor(n / 1e3) % 1e3;
  return [...(M === 1 ? ["1", "millon"] : M ? [...decir(M), "millones"] : []), ...(K === 1 ? ["mil"] : K ? [...sub(K), "mil"] : []), ...sub(n % 1e3)];
}

if (typeof module !== "undefined") module.exports = { calcular, CONFIG, decir };

/* ================================================================
   PANEL DE CONTROL — aquí cambias lo más importante del sitio
   ================================================================ */

// 📱 1) WHATSAPP: código de país + número, sin "+" ni espacios. Ej: 56912345678
// (más abajo, esta constante se usa en TODOS los botones de pedido)

// ⚠️ CAMBIA AQUÍ tu número de WhatsApp (código país + número, sin + ni espacios)
const WHATSAPP = "56948783294";

// 🖼️ 2) FOTO DEL BANNER (una sola foto para toda la portada)
// - Guarda tu foto en la carpeta img/ y escribe aquí su ruta. Ej: "./img/banner.jpg"
// - Recomendado: horizontal, mínimo 1600 px de ancho, JPG liviano (menos de 400 KB).
// - Para volver al banner liso de color crema, deja las comillas vacías: ""
// - Qué tanto se ve la foto se ajusta con --velo en style.css.
const BANNER_FOTO = "";

// 🛍️ 3) PRODUCTOS (uno por línea)
//   n   = nombre
//   d   = descripción corta (se muestra en 2 líneas)
//   p   = precio, tal cual quieres que se vea (ej: "$600 c/u")
//   cat = categoría del filtro. Debe ser EXACTAMENTE una de estas:
//         "Especial Navidad" | "Para la Once" | "Temáticos & Packs"
//   img = ruta de la foto (cuadrada, ~800×800 px)
// Para AGREGAR un producto: copia una línea completa y cambia los datos.
// Para QUITAR uno: borra su línea completa.

// 🎞️ 4) GALERÍA QUE SE MUEVE (fotos que pasan solas en una tira)
// - Escribe aquí la ruta de cada foto. Agrega o quita líneas libremente (mínimo 4 fotos).
// - Mejor si son verticales o cuadradas (proporción 4:5), de unos 800 px y livianas.
const GALERIA = [
  "./src/img/galeria1.jpg",
  "./src/img/galeria2.jpg",
  "./src/img/galeria3.jpg",
  "./src/img/galeria4.jpg",
  "./src/img/galeria5.jpg",
  "./src/img/galeria6.jpg",
  "./src/img/galeria7.jpg",
  "./src/img/galeria8.jpg"
];


//* ================================================================
//AQUI SE CAMBIAN LAS DESCRIPCIONES DE LOS PRODUCTOS Y SUS PRECIOS, ASI COMO LAS FOTOS DE CADA UNO
//🔻🔻
const PRODUCTOS = [
  { n:"Galletas de Jengibre Decoradas", d:"250gr / 350gr / 500gr.", p:"Desde $3.000/$4.000/$5.000", cat:"Especial Navidad", img:"./src/img/producto1.jpg" },
  { n:"Pan de Chicharrón Casero", d:"Receta tradicional horneada, crujiente y calentito.", p:"$1.500", cat:"Para la Once", img:"./src/img/producto2.jpg" },
  { n:"Galletas Variedades", d:"Esponjosas con chips.", p:"$ 1.000 c/u", cat:"Para la Once", img:"./src/img/producto3.jpg" },
  { n:"Mini Donas Temáticas", d:"Decoración personalizada a mano (Toy Story, Sanrio y más).", p:"$600 c/u", cat:"Temáticos & Packs", img:"./src/img/producto4.jpg" },
  { n:"Muffins con Topper", d:"Personalizados con personajes e impresiones para eventos.", p:"$1.000 c/u", cat:"Temáticos & Packs", img:"./src/img/producto5.jpg" },
  { n:"Trufas Artesanales", d:"Trufas grandes de chocolate intenso y decoradas.", p:"$600 c/u", cat:"Para la Once", img:"./src/img/producto6.jpg" },
  { n:"Tortas variedades", d:"Tortas según lo que necesites.", p:"Desde $10.000", cat:"Temáticos & Packs", img:"./src/img/producto7.jpg" },
  { n:"Mega Pack Eventos (80 Unidades)", d:"40 mini donas temáticas + 20 muffins con topper + 20 trufas.", p:"$45.000", cat:"Temáticos & Packs", img:"./src/img/producto8.jpg" }
];


//AQUI SE CAMBIA EL MENSAJE DEL BOTON DE WHATSAPP, SI QUIERES QUE DIGA OTRA COSA, SOLO CAMBIALO
//🔻🔻
const wa = (txt) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`;
const pedido = (p) => `Hola Dulce Morada, quisiera cotizar un producto.`;
const $ = (s) => document.querySelector(s);
const grid = $("#grid");
























/* ================================================================
DE AQUÍ PARA ABAJO es la lógica: no necesitas modificar nada.
   ================================================================ */
/* ===== Banner con foto ===== */
if (BANNER_FOTO) {
  const hero = document.getElementById("inicio");
  hero.querySelector(".hero-photo").style.backgroundImage = `url("${BANNER_FOTO}")`;
  hero.classList.add("con-foto");
}

/* ===== Tarjetas ===== */
PRODUCTOS.forEach((p, i) => {
  const c = document.createElement("article");
  c.className = "card";
  c.dataset.cat = p.cat;
  c.innerHTML = `
    <div class="ph"><img src="${p.img}" alt="${p.n}" loading="lazy"></div>
    <h3>${p.n}</h3>
    <p class="d">${p.d}</p>
    <div class="row"><span class="price">${p.p}</span>
    <button class="go" aria-label="Ver detalle de ${p.n}">↗</button></div>`;
  // Si la foto aún no existe, se muestra el degradé de respaldo
  c.querySelector("img").addEventListener("error", e => e.target.style.display = "none");
  c.querySelector(".go").onclick = () => abrir(i);
  c.querySelector(".ph").onclick = () => abrir(i);
  grid.appendChild(c);
});

/* ===== Filtros ===== */
function filtrar(f) {
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.filter === f));
  document.querySelectorAll(".card").forEach(c => c.classList.toggle("hide", f !== "Todos" && c.dataset.cat !== f));
}
document.querySelectorAll(".tab").forEach(t => t.onclick = () => filtrar(t.dataset.filter));
document.querySelectorAll("[data-filter-link]").forEach(a => a.addEventListener("click", () => filtrar(a.dataset.filterLink)));

/* ===== Modal ===== */
const modal = $("#modal");
function abrir(i) {
  const p = PRODUCTOS[i];
  $("#m-img").src = p.img; $("#m-img").alt = p.n;
  $("#m-cat").textContent = p.cat; $("#m-title").textContent = p.n;
  $("#m-desc").textContent = p.d; $("#m-price").textContent = p.p;
  $("#m-wa").href = wa(pedido(p));
  modal.hidden = false; $("#m-close").focus();
}
const cerrar = () => modal.hidden = true;
$("#m-close").onclick = cerrar;
modal.addEventListener("click", e => { if (e.target === modal) cerrar(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });

/* ===== CTA final con tu número ===== */
$("#cta-final").href = wa("Hola Dulce Morada, quiero hacer un encargo.");


/* ===== Galería en movimiento ===== */
function llenarFila(id, fotos) {
  const track = document.querySelector(`#${id} .track`);
  // Se repite la lista dos veces para que el bucle sea continuo y sin saltos
  [...fotos, ...fotos].forEach((src, i) => {
    const f = document.createElement("figure");
    f.className = "foto";
    f.innerHTML = `<img src="${src}" alt="Dulces de Dulce Morada" loading="lazy">`;
    f.querySelector("img").addEventListener("error", e => e.target.style.display = "none");
    if (i >= fotos.length) f.setAttribute("aria-hidden", "true");
    track.appendChild(f);
  });
}
llenarFila("fila1", GALERIA);

/* ===== Menú activo al hacer scroll ===== */
const links = [...document.querySelectorAll(".nav a:not([data-filter-link])")];
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -50% 0px" });
["inicio","carta","familia","galeria","contacto"].forEach(id => obs.observe(document.getElementById(id)));

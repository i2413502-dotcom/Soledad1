document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // Obtener el producto por ID desde la API
  const prod = await api.obtenerProductoPorId(id);

  // Rellenar datos del producto
  document.getElementById("nombre-producto").textContent = prod.nombre;
  document.getElementById("descripcion-producto").textContent = prod.descripcion || "Sin descripción disponible.";
  document.getElementById("precio-producto").textContent = prod.precio ? `Precio: $${prod.precio}` : "";

  // Contenedor de imágenes del carrusel
  const cont = document.getElementById("carousel-items");
  cont.innerHTML = ""; // limpiar contenido

  // 👉 Definir imágenes extra según el producto
  let imagenesExtras = [];

  if (prod.nombre.toLowerCase().includes("fanta")) {
    imagenesExtras = [
      "imagenes/fanta1.png",
      "imagenes/fanta2.png",
      "imagenes/fanta4.png",
      "imagenes/fanta3.png"
    ];
  } else if (prod.nombre.toLowerCase().includes("papas")) {
    imagenesExtras = [
      "imagenes/papas1.png",
      "imagenes/papas2.png"
    ];
  } else if (prod.nombre.toLowerCase().includes("coca")) {
    imagenesExtras = [
      "imagenes/coca1.png",
      "imagenes/coca2.png"
    ];
  }

  // 👉 Combinar imágenes de BD + extras específicas
  const todasLasImagenes = [
    ...(prod.imagenes ? prod.imagenes.map(img => img.url) : []),
    ...imagenesExtras
  ];

  // Renderizar el carrusel
  if (todasLasImagenes.length > 0) {
    todasLasImagenes.forEach((img, index) => {
      cont.innerHTML += `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
          <img src="${img}" class="d-block w-100 img-fluid rounded shadow" alt="${prod.nombre}">
        </div>
      `;
    });
  } else {
    // Imagen por defecto
    cont.innerHTML = `
      <div class="carousel-item active">
        <img src="img/no-image.png" class="d-block w-100 img-fluid rounded shadow" alt="Sin imagen">
      </div>
    `;
  }
});

document.getElementById("form-categoria").addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  await api.crearCategoria(data);
  alert("Categoría registrada!");
  e.target.reset();
});

document.getElementById("form-producto").addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  await api.crearProducto(data);
  alert("Producto registrado!");
  e.target.reset();
});

document.getElementById("form-imagen").addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  await api.crearImagen(data);
  alert("Imagen registrada!");
  e.target.reset();
});

const API_URL = "http://localhost:3000";

const api = {
  async obtenerCategorias() {
    const res = await fetch(`${API_URL}/categorias`);
    return res.json();
  },
  async obtenerProductos(categoriaId = null) {
    const url = categoriaId ? `${API_URL}/productos?categoria=${categoriaId}` : `${API_URL}/productos`;
    const res = await fetch(url);
    return res.json();
  },
  async obtenerProductoPorId(id) {
    const res = await fetch(`${API_URL}/productos/${id}`);
    return res.json();
  },
  
  async crearCategoria(data) {
    return fetch(`${API_URL}/categorias`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  },
  async crearProducto(data) {
    return fetch(`${API_URL}/productos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  },
  async crearImagen(data) {
    return fetch(`${API_URL}/imagenes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  }
};

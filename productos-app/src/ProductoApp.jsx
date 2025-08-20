import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [editando, setEditando] = useState(null); // ID en edición

  // Cargar productos al iniciar
  useEffect(() => {
    cargarProductos();
  }, []);

  function cargarProductos() {
    axios.get("http://127.0.0.1:8000/api/productos")
      .then(res => setProductos(res.data))
      .catch(err => console.error("Error al cargar:", err));
  }

  function limpiarFormulario() {
    setNombre("");
    setPrecio("");
    setStock("");
    setEditando(null);
  }

  function guardarProducto() {
    if (editando) {
      // 🔹 UPDATE
      axios.put(`http://127.0.0.1:8000/api/productos/${editando}`, {
        nombre,
        precio,
        stock
      })
      .then(() => {
        alert("Producto actualizado con éxito ✅");
        cargarProductos();
        limpiarFormulario();
      })
      .catch(err => {
        console.error(err);
        alert("Error al actualizar ❌");
      });
    } else {
      // 🔹 CREATE
      axios.post("http://127.0.0.1:8000/api/productos", {
        nombre,
        precio,
        stock
      })
      .then(() => {
        alert("Producto creado con éxito ✅");
        cargarProductos();
        limpiarFormulario();
      })
      .catch(err => {
        console.error(err);
        alert("Error al crear ❌");
      });
    }
  }

  function eliminarProducto(id) {
    if (window.confirm("¿Seguro que quieres eliminar este producto?")) {
      axios.delete(`http://127.0.0.1:8000/api/productos/${id}`)
        .then(() => {
          alert("Producto eliminado ✅");
          cargarProductos();
        })
        .catch(err => {
          console.error(err);
          alert("Error al eliminar ❌");
        });
    }
  }

  function iniciarEdicion(prod) {
    setEditando(prod.id);
    setNombre(prod.nombre);
    setPrecio(prod.precio);
    setStock(prod.stock);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Gestión de Productos</h1>

      {/* Formulario */}
      <div>
        <h2>{editando ? "Editar producto" : "Nuevo producto"}</h2>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
        <button onClick={guardarProducto}>
          {editando ? "Actualizar" : "Guardar"}
        </button>
        {editando && (
          <button onClick={limpiarFormulario} style={{ marginLeft: "10px" }}>
            Cancelar
          </button>
        )}
      </div>

      {/* Lista */}
      <h2>Lista de productos</h2>
      <table border="1" cellPadding="10" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(prod => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.nombre}</td>
              <td>{prod.precio}</td>
              <td>{prod.stock}</td>
              <td>
                <button onClick={() => iniciarEdicion(prod)}>Editar</button>
                <button
                  onClick={() => eliminarProducto(prod.id)}
                  style={{ marginLeft: "5px" }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;

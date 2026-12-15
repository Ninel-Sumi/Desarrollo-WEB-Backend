import { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "./services/axiosConfig";

import "./App.css";

import Login from "./components/Login";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Inicio from "./components/Inicio";
import Productos from "./components/Productos";
import Paquetes from "./components/Paquetes";
import Footer from "./components/Footer";

import Referencias from "./components/Referencias";
import ModalExperiencia from "./components/ModalExperiencia";
import ModalAvisos from "./components/ModalAvisos";
import ModalPedidos from "./components/ModalPedidos";
import ModalGrafico from "./components/ModalGrafico";
import ModalCarrito from "./components/ModalCarrito";

function App() {

  const [usuario, setUsuario] = useState(null);

  const [avisosOpen, setAvisosOpen] = useState(false);
  const [pedidosOpen, setPedidosOpen] = useState(false);
  const [referenciasOpen, setReferenciasOpen] = useState(false);
  const [experienciaOpen, setExperienciaOpen] = useState(false);
  const [graficoOpen, setGraficoOpen] = useState(false);
  const [carritoOpen, setCarritoOpen] = useState(false);

  // ESTADO DEL CARRITO DE COMPRAS CON PERSISTENCIA
  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = localStorage.getItem("carrito_dulces");
      return guardado ? JSON.parse(guardado) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrito_dulces", JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto, cantidad = 1) => {
    const id = producto.id || producto.id_producto;
    const nombre = producto.nombre || producto.nombre_producto;
    const precio = Number(producto.precio) || 0;
    const imagen = producto.imagen || "pastel.jpg";

    setCarrito((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      if (index >= 0) {
        const copia = [...prev];
        copia[index] = {
          ...copia[index],
          cantidad: copia[index].cantidad + cantidad,
        };
        return copia;
      }
      return [
        ...prev,
        { id, nombre, precio, cantidad, imagen },
      ];
    });
  };

  const actualizarCantidadCarrito = (id, delta) => {
    setCarrito((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, cantidad: Math.max(1, item.cantidad + delta) };
        }
        return item;
      })
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    localStorage.removeItem("carrito_dulces");
  };

  const totalItemsCarrito = carrito.reduce(
    (sum, item) => sum + (Number(item.cantidad) || 1),
    0
  );

  useEffect(() => {

    const usuarioGuardado =
      localStorage.getItem("usuario");

    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }

  }, []);

  // 🔥 DESCARGAR REPORTE PDF CON TOKEN JWT
  const descargarReportePdf = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/reporte-pedidos`, {
        responseType: "blob",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "reporte-pedidos.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => window.URL.revokeObjectURL(url), 10000);
    } catch (error) {
      console.error("Error al generar reporte PDF:", error);
      alert("No se pudo generar el reporte PDF. Verifica que tu sesión de administrador esté activa.");
    }
  };

  // 🔥 CERRAR SESIÓN REGISTRANDO LA SALIDA
  const cerrarSesion = async () => {
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        `${API_URL}/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.log("Error al registrar salida:", error);
    }

    localStorage.removeItem("usuario");
    localStorage.removeItem("token");

    setUsuario(null);
  };

  if (!usuario) {
    return (
      <Login
        onLogin={(datosUsuario) =>
          setUsuario(datosUsuario)
        }
      />
    );
  }

  const esAdmin = usuario && (usuario.rol === "admin" || usuario.rol === "administrador");

  return (

    <div
      style={{
        backgroundColor: "var(--color-bg, #FAF7F2)",
        minHeight: "100vh"
      }}
    >

      {/* NAVBAR INTEGRADO CON DATOS DE USUARIO Y CARRITO */}
      <Navbar
        usuario={usuario}
        onCerrarSesion={cerrarSesion}
        onOpenAvisos={() => setAvisosOpen(true)}
        onOpenPedidos={() => setPedidosOpen(true)}
        onOpenReferencias={() => setReferenciasOpen(true)}
        onOpenGrafico={() => setGraficoOpen(true)}
        onDescargarReportePdf={descargarReportePdf}
        totalCarrito={totalItemsCarrito}
        onOpenCarrito={() => setCarritoOpen(true)}
      />

      {/* CONTENIDO */}
      <Banner onOpenPedidos={() => setPedidosOpen(true)} />

      <Inicio onOpenPedidos={() => setPedidosOpen(true)} />

      <Productos onAgregarCarrito={agregarAlCarrito} />

      <Paquetes />

      {/* FOOTER */}
      <Footer
        onOpenModal={() => setExperienciaOpen(true)}
      />

      {/* BOTÓN FLOTANTE DEL CARRITO (CUANDO HAY PRODUCTOS) */}
      {totalItemsCarrito > 0 && (
        <button
          type="button"
          className="floating-cart-btn"
          onClick={() => setCarritoOpen(true)}
          title="Ver productos en mi carrito"
        >
          <span className="floating-cart-icon">🛒</span>
          <span className="floating-cart-text">Ver Carrito</span>
          <span className="floating-cart-badge">{totalItemsCarrito}</span>
        </button>
      )}

      {/* MODALES */}
      <ModalCarrito
        isOpen={carritoOpen}
        onClose={() => setCarritoOpen(false)}
        items={carrito}
        onActualizarCantidad={actualizarCantidadCarrito}
        onEliminarItem={eliminarDelCarrito}
        onVaciarCarrito={vaciarCarrito}
        onProcederReserva={() => setPedidosOpen(true)}
      />

      <ModalExperiencia
        isOpen={experienciaOpen}
        onClose={() => setExperienciaOpen(false)}
      />

      <ModalAvisos
        isOpen={avisosOpen}
        onClose={() => setAvisosOpen(false)}
      />

      <ModalPedidos
        isOpen={pedidosOpen}
        onClose={() => setPedidosOpen(false)}
        carritoItems={carrito}
        onLimpiarCarrito={vaciarCarrito}
      />

      <Referencias
        open={referenciasOpen}
        onClose={() => setReferenciasOpen(false)}
      />

      <ModalGrafico
        isOpen={graficoOpen}
        onClose={() => setGraficoOpen(false)}
        usuario={usuario}
      />

    </div>

  );

}

export default App;

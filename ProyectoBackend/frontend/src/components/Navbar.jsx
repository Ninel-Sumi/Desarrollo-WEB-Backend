import { useState } from "react";

function Navbar({
  usuario,
  onCerrarSesion,
  onOpenAvisos,
  onOpenPedidos,
  onOpenReferencias,
  onOpenGrafico,
  onDescargarReportePdf,
  totalCarrito = 0,
  onOpenCarrito,
}) {
  const [menuAdminAbierto, setMenuAdminAbierto] = useState(false);
  const esAdmin =
    usuario && (usuario.rol === "admin" || usuario.rol === "administrador");

  return (
    <header className="navbar-dulces sticky-top">
      <nav className="navbar navbar-expand-lg py-1">
        <div className="container-fluid px-lg-4 px-3 d-flex align-items-center justify-content-between flex-nowrap">

          {/* 1. LOGO / MARCA A LA IZQUIERDA */}
          <a className="navbar-brand brand-container me-2 me-xl-3" href="#inicio">
            <span className="brand-logo-icon">🍰</span>
            <div className="brand-text">
              <span className="brand-name">Dulces Tentaciones</span>
              <span className="brand-tagline">REPOSTERÍA ARTESANAL</span>
            </div>
          </a>

          {/* BOTÓN COLAPSABLE MÓVIL */}
          <button
            className="navbar-toggler custom-toggler d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navContent"
            aria-controls="navContent"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* CONTENIDO DEL MENÚ EN LÍNEA */}
          <div className="collapse navbar-collapse flex-grow-1" id="navContent">

            {/* 2. ENLACES CENTRALES */}
            <ul className="navbar-nav mx-auto nav-menu-list align-items-center flex-row gap-1 gap-xl-2 my-2 my-lg-0">
              <li className="nav-item">
                <a className="nav-link nav-link-custom" href="#inicio">
                  Inicio
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link nav-link-custom" href="#productos">
                  Productos
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link nav-link-custom" href="#paquetes">
                  Paquetes
                </a>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link nav-link-custom btn btn-link"
                  onClick={onOpenReferencias}
                >
                Referencias
                </button>
              </li>
            </ul>

            {/* 3. BARRA DE ACCIONES (ESTRICTAMENTE EN LÍNEA) */}
            <div className="navbar-actions-toolbar d-flex align-items-center gap-2 flex-nowrap">

              {/* BOTÓN CARRITO */}
              <button
                type="button"
                className="btn-carrito-nav"
                onClick={onOpenCarrito}
                title="Ver carrito de compras"
              >
                <span className="cart-nav-icon">🛒</span>
                <span className="cart-nav-text d-none d-sm-inline">Carrito</span>
                {totalCarrito > 0 && (
                  <span className="cart-badge-count">{totalCarrito}</span>
                )}
              </button>

              {/* BOTÓN AVISOS */}
              <button
                type="button"
                className="btn-avisos-custom"
                onClick={onOpenAvisos}
                title="Ver avisos importantes"
              >
                <span className="avisos-bell">🔔</span>
                <span className="avisos-text d-none d-sm-inline">Avisos</span>
                <span className="avisos-badge-dot"></span>
              </button>

              {/* BOTÓN HACER PEDIDO */}
              <button
                type="button"
                className="btn-pedido-destacado"
                onClick={onOpenPedidos}
              >
                <span>✨ Pedir</span>
              </button>

              {/* PÍLDORA DE USUARIO Y LOGOUT */}
              {usuario && (
                <div
                  className={`user-profile-dropdown-wrapper ${
                    esAdmin ? "is-admin" : ""
                  } ${esAdmin && menuAdminAbierto ? "open" : ""}`}
                  onMouseEnter={() => esAdmin && setMenuAdminAbierto(true)}
                  onMouseLeave={() => esAdmin && setMenuAdminAbierto(false)}
                >
                  <div
                    className="user-profile-pill d-flex align-items-center gap-2 flex-nowrap"
                    onClick={() =>
                      esAdmin && setMenuAdminAbierto((prev) => !prev)
                    }
                    style={{ cursor: esAdmin ? "pointer" : "default" }}
                  >
                    <div className="user-avatar-circle">
                      {usuario.usuario?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="user-meta d-none d-xxl-block text-start">
                      <span className="user-meta-name">{usuario.usuario}</span>
                      <span className={`user-meta-role role-${usuario.rol}`}>
                        {usuario.rol}
                      </span>
                    </div>
                    {esAdmin && (
                      <span
                        className="user-admin-caret"
                        title="Opciones de administrador"
                      >
                        ▾
                      </span>
                    )}
                    <button
                      type="button"
                      className="btn-logout-custom"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCerrarSesion();
                      }}
                      title="Cerrar sesión"
                    >
                      Salir
                    </button>
                  </div>

                  {/* MENÚ DESPLEGABLE SOLO PARA ADMIN */}
                  {esAdmin && (
                    <div className="user-admin-dropdown-bridge">
                      <div className="user-admin-dropdown">
                        <div className="user-admin-dropdown-header">
                          <span>👑</span>
                          <span>Control de Ventas y Reportes</span>
                        </div>

                        <button
                          type="button"
                          className="user-admin-dropdown-item"
                          onClick={() => {
                            setMenuAdminAbierto(false);
                            if (onOpenGrafico) onOpenGrafico();
                          }}
                        >
                          <span className="admin-item-icon">📊</span>
                          <span className="admin-item-text">
                            <strong>Ver Estadísticas</strong>
                            <small>Gráficos y métricas</small>
                          </span>
                        </button>

                        <button
                          type="button"
                          className="user-admin-dropdown-item"
                          onClick={() => {
                            setMenuAdminAbierto(false);
                            if (onDescargarReportePdf) onDescargarReportePdf();
                          }}
                        >
                          <span className="admin-item-icon">📄</span>
                          <span className="admin-item-text">
                            <strong>Generar Reporte PDF</strong>
                            <small>Informe oficial de pedidos</small>
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;

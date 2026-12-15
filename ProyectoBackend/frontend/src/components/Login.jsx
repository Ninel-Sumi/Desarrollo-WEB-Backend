
import { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../services/axiosConfig";

function Login({ onLogin }) {
  const [modo, setModo] = useState("login");

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPasswordLogin, setMostrarPasswordLogin] = useState(false);

  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [captcha, setCaptcha] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

  const [nuevoUsuario, setNuevoUsuario] = useState("");
  const [nuevoCorreo, setNuevoCorreo] = useState("");
  const [nuevoPassword, setNuevoPassword] = useState("");
  const [nivelNuevoPassword, setNivelNuevoPassword] = useState("");
  const [mostrarPasswordRegistro, setMostrarPasswordRegistro] = useState(false);

  const [correoRecuperacion, setCorreoRecuperacion] = useState("");
  const [tokenRecuperacion, setTokenRecuperacion] = useState("");
  const [passwordRestablecida, setPasswordRestablecida] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mostrarPasswordRestablecida, setMostrarPasswordRestablecida] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const cargarCaptcha = async () => {
    try {
      const res = await axios.post(`${API_URL}/captcha`);
      setNum1(res.data.num1);
      setNum2(res.data.num2);
      setCaptchaToken(res.data.captchaToken);
    } catch {
      setError("No se pudo cargar el CAPTCHA. Intenta nuevamente.");
    }
  };

  useEffect(() => {
    const tokenUrl = new URLSearchParams(window.location.search).get("token");

    if (tokenUrl) {
      setTokenRecuperacion(tokenUrl);
      setModo("restablecer");
    } else {
      cargarCaptcha();
    }
  }, []);

  const refrescarCaptcha = () => {
    setCaptcha("");
    cargarCaptcha();
  };

  const evaluarPassword = (pass) => {
    if (pass.length < 8) {
      return "Débil";
    }

    const tieneMinuscula = /[a-z]/.test(pass);
    const tieneMayuscula = /[A-Z]/.test(pass);
    const tieneNumero = /[0-9]/.test(pass);
    const tieneSimbolo = /[^A-Za-z0-9]/.test(pass);

    if (
      pass.length >= 12 &&
      tieneMinuscula &&
      tieneMayuscula &&
      tieneNumero &&
      tieneSimbolo &&
      !/\s/.test(pass)
    ) {
      return "Fuerte";
    }

    if (
      tieneMinuscula &&
      tieneMayuscula &&
      tieneNumero &&
      !/\s/.test(pass)
    ) {
      return "Intermedia";
    }

    return "Débil";
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!usuario.trim() || !password.trim()) {
      setError("Por favor completa todos los campos.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/login`, {
        usuario,
        password,
        captchaToken,
        resultadoCaptcha: captcha,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "usuario",
        JSON.stringify({
          id: res.data.id,
          usuario: res.data.usuario,
          rol: res.data.rol,
        })
      );

      onLogin({
        id: res.data.id,
        usuario: res.data.usuario,
        rol: res.data.rol,
      });
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          err.response?.data?.message ||
          "Error al iniciar sesión. Verifica tus credenciales."
      );
      refrescarCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleRegistro = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!nuevoUsuario.trim() || !nuevoCorreo.trim() || !nuevoPassword.trim()) {
      setError("Completa todos los campos para el registro.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/usuarios`, {
        usuario: nuevoUsuario,
        correo: nuevoCorreo,
        password: nuevoPassword,
      });

      setExito(res.data?.mensaje || "¡Cuenta creada exitosamente!");
      setNuevoUsuario("");
      setNuevoCorreo("");
      setNuevoPassword("");
      setNivelNuevoPassword("");

      setTimeout(() => {
        setModo("login");
        setExito("Tu cuenta está lista. Ahora puedes iniciar sesión.");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          err.response?.data?.message ||
          "Error al registrar la cuenta."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSolicitarRecuperacion = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!correoRecuperacion.trim()) {
      setError("Ingresa tu correo electrónico.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/recuperar-password`,
        { correo: correoRecuperacion }
      );

      setExito(
        res.data?.mensaje ||
          res.data?.message ||
          "Si el correo está asociado a una cuenta, recibirás instrucciones para restablecer tu contraseña."
      );
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          err.response?.data?.message ||
          "No se pudo procesar la solicitud. Intenta nuevamente."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRestablecerPassword = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (passwordRestablecida.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (passwordRestablecida !== confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/restablecer-password`,
        {
          token: tokenRecuperacion,
          password: passwordRestablecida,
          confirmarPassword,
        }
      );

      setExito(
        res.data?.mensaje ||
          res.data?.message ||
          "Tu contraseña fue restablecida correctamente."
      );

      setPasswordRestablecida("");
      setConfirmarPassword("");
      setTokenRecuperacion("");

      window.history.replaceState(null, "", window.location.pathname);

      setTimeout(() => {
        setModo("login");
        setError("");
        setExito("Ya puedes iniciar sesión con tu nueva contraseña.");
        cargarCaptcha();
      }, 1800);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.mensaje ||
          err.response?.data?.message ||
          "No se pudo restablecer la contraseña. El enlace puede haber expirado."
      );
    } finally {
      setLoading(false);
    }
  };

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    setError("");
    setExito("");
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-split-card">
        <div className="row g-0 align-items-stretch">
          <div className="col-lg-5 d-none d-lg-flex login-brand-column flex-column justify-content-between p-5">
            <div>
              <div className="d-flex align-items-center gap-2 mb-4">
                <span className="fs-1">🍰</span>
                <div>
                  <h4 className="brand-name mb-0 text-white">
                    Dulces Tentaciones
                  </h4>
                  <span className="brand-tagline text-white-50">
                    REPOSTERÍA ARTESANAL
                  </span>
                </div>
              </div>

              <h2 className="login-brand-title text-white mb-3">
                Endulza tus momentos especiales
              </h2>

              <p className="login-brand-desc text-white-50 mb-4">
                Accede a tu cuenta para realizar pedidos personalizados,
                consultar el estado de tus eventos y disfrutar de nuestras
                promociones dulces.
              </p>
            </div>

            <div className="login-brand-features">
              <div className="d-flex align-items-center gap-2 text-white-50 small mb-2">
                <span>✨</span>
                <span>Recetas 100% caseras y frescas</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-white-50 small mb-2">
                <span>🎂</span>
                <span>Tortas y mesas dulces para todo evento</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-white-50 small">
                <span>🔒</span>
                <span>Plataforma segura y pedidos con anticipación</span>
              </div>
            </div>
          </div>

          <div className="col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-center">
            <div className="d-lg-none text-center mb-4">
              <span className="fs-1 d-block mb-1">🍰</span>
              <h4 className="brand-name mb-0">Dulces Tentaciones</h4>
              <small className="text-muted">REPOSTERÍA CASERA</small>
            </div>

            {(modo === "login" || modo === "registro") && (
              <div className="login-mode-tabs d-flex p-1 rounded-pill mb-4">
                <button
                  type="button"
                  className={`btn-mode-tab flex-grow-1 ${
                    modo === "login" ? "active" : ""
                  }`}
                  onClick={() => cambiarModo("login")}
                >
                  🔐 Iniciar Sesión
                </button>

                <button
                  type="button"
                  className={`btn-mode-tab flex-grow-1 ${
                    modo === "registro" ? "active" : ""
                  }`}
                  onClick={() => cambiarModo("registro")}
                >
                  👤 Crear Cuenta
                </button>
              </div>
            )}

            {error && (
              <div className="alert alert-danger py-2 px-3 mb-3 rounded-3 small text-center">
                {error}
              </div>
            )}

            {exito && (
              <div className="alert alert-success py-2 px-3 mb-3 rounded-3 small text-center">
                {exito}
              </div>
            )}

            {modo === "login" && (
              <form onSubmit={handleLogin} className="login-form-anim">
                <div className="mb-3">
                  <h4 className="form-heading mb-1">
                    ¡Bienvenid@ de nuevo! 👋
                  </h4>
                  <p className="text-muted small">
                    Ingresa tus datos para continuar.
                  </p>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Usuario
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      className="form-control form-control-dulces"
                      placeholder="Tu nombre de usuario"
                      value={usuario}
                      onChange={(e) => setUsuario(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-2">
                  <label className="form-label small fw-semibold text-dark">
                    Contraseña
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">🔒</span>
                    <input
                      type={mostrarPasswordLogin ? "text" : "password"}
                      className="form-control form-control-dulces"
                      placeholder="Tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() =>
                        setMostrarPasswordLogin(!mostrarPasswordLogin)
                      }
                      title={
                        mostrarPasswordLogin
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                    >
                      {mostrarPasswordLogin ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <div className="text-end mb-3">
                  <button
                    type="button"
                    className="btn btn-link p-0 text-decoration-none small"
                    onClick={() => cambiarModo("recuperar")}
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                <div className="captcha-card p-3 rounded-3 mb-4">
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span className="small fw-bold text-dark d-flex align-items-center gap-1">
                      <span>🛡️</span> Verificación de seguridad
                    </span>
                    <button
                      type="button"
                      className="btn-refresh-captcha"
                      onClick={refrescarCaptcha}
                      title="Cambiar números"
                    >
                      🔄 Cambiar
                    </button>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="captcha-equation">
                      ¿Cuánto es <strong>{num1} + {num2}</strong>?
                    </div>
                    <input
                      type="number"
                      className="form-control form-control-dulces text-center fw-bold"
                      style={{ maxWidth: "120px" }}
                      placeholder="Resultado"
                      value={captcha}
                      onChange={(e) => setCaptcha(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-login-submit w-100"
                  disabled={loading}
                >
                  {loading ? "Verificando..." : "Ingresar al Sistema 🍰"}
                </button>
              </form>
            )}

            {modo === "registro" && (
              <form onSubmit={handleRegistro} className="login-form-anim">
                <div className="mb-3">
                  <h4 className="form-heading mb-1">Crea tu cuenta 🍰</h4>
                  <p className="text-muted small">
                    Regístrate para agendar pedidos y cotizar celebraciones.
                  </p>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Nombre de Usuario
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      className="form-control form-control-dulces"
                      placeholder="Elige un usuario (ej: maria123)"
                      value={nuevoUsuario}
                      onChange={(e) => setNuevoUsuario(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Correo Electrónico
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">✉️</span>
                    <input
                      type="email"
                      className="form-control form-control-dulces"
                      placeholder="ejemplo@correo.com"
                      value={nuevoCorreo}
                      onChange={(e) => setNuevoCorreo(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold text-dark">
                    Contraseña
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">🔒</span>
                    <input
                      type={mostrarPasswordRegistro ? "text" : "password"}
                      className="form-control form-control-dulces"
                      placeholder="Crea una contraseña segura"
                      value={nuevoPassword}
                      onChange={(e) => {
                        setNuevoPassword(e.target.value);
                        setNivelNuevoPassword(
                          evaluarPassword(e.target.value)
                        );
                      }}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() =>
                        setMostrarPasswordRegistro(!mostrarPasswordRegistro)
                      }
                      title={
                        mostrarPasswordRegistro
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                    >
                      {mostrarPasswordRegistro ? "🙈" : "👁️"}
                    </button>
                  </div>

                  {nuevoPassword && (
                    <div className="mt-2">
                      <small
                        className={
                          nivelNuevoPassword === "Fuerte"
                            ? "text-success fw-semibold"
                            : nivelNuevoPassword === "Intermedia"
                            ? "text-warning fw-semibold"
                            : "text-danger fw-semibold"
                        }
                      >
                        Fortaleza: {nivelNuevoPassword}
                      </small>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-login-submit w-100"
                  disabled={loading}
                >
                  {loading ? "Registrando..." : "Crear mi Cuenta ✨"}
                </button>
              </form>
            )}

            {modo === "recuperar" && (
              <form
                onSubmit={handleSolicitarRecuperacion}
                className="login-form-anim"
              >
                <div className="mb-4">
                  <h4 className="form-heading mb-1">
                    Recuperar contraseña 🔑
                  </h4>
                  <p className="text-muted small">
                    Ingresa el correo electrónico asociado a tu cuenta.
                    Te enviaremos un enlace para crear una nueva contraseña.
                  </p>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold text-dark">
                    Correo Electrónico
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">✉️</span>
                    <input
                      type="email"
                      className="form-control form-control-dulces"
                      placeholder="ejemplo@correo.com"
                      value={correoRecuperacion}
                      onChange={(e) =>
                        setCorreoRecuperacion(e.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-login-submit w-100 mb-3"
                  disabled={loading}
                >
                  {loading ? "Enviando..." : "Enviar enlace de recuperación"}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    className="btn btn-link text-decoration-none small"
                    onClick={() => cambiarModo("login")}
                  >
                    ← Volver al inicio de sesión
                  </button>
                </div>
              </form>
            )}

            {modo === "restablecer" && (
              <form
                onSubmit={handleRestablecerPassword}
                className="login-form-anim"
              >
                <div className="mb-4">
                  <h4 className="form-heading mb-1">
                    Crear nueva contraseña 🔒
                  </h4>
                  <p className="text-muted small">
                    Ingresa tu nueva contraseña y confírmala para completar
                    el proceso.
                  </p>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-dark">
                    Nueva contraseña
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">🔒</span>
                    <input
                      type={mostrarPasswordRestablecida ? "text" : "password"}
                      className="form-control form-control-dulces"
                      placeholder="Mínimo 8 caracteres"
                      value={passwordRestablecida}
                      onChange={(e) =>
                        setPasswordRestablecida(e.target.value)
                      }
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() =>
                        setMostrarPasswordRestablecida(
                          !mostrarPasswordRestablecida
                        )
                      }
                    >
                      {mostrarPasswordRestablecida ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold text-dark">
                    Confirmar nueva contraseña
                  </label>
                  <div className="input-group-dulces">
                    <span className="input-icon">🔐</span>
                    <input
                      type={mostrarPasswordRestablecida ? "text" : "password"}
                      className="form-control form-control-dulces"
                      placeholder="Repite tu nueva contraseña"
                      value={confirmarPassword}
                      onChange={(e) => setConfirmarPassword(e.target.value)}
                      minLength={8}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-login-submit w-100 mb-3"
                  disabled={loading}
                >
                  {loading ? "Restableciendo..." : "Guardar nueva contraseña"}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    className="btn btn-link text-decoration-none small"
                    onClick={() => {
                      window.history.replaceState(
                        null,
                        "",
                        window.location.pathname
                      );
                      setTokenRecuperacion("");
                      cambiarModo("login");
                      cargarCaptcha();
                    }}
                  >
                    ← Volver al inicio de sesión
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

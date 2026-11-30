// Sistema Académico — frontend (vanilla JS, sin dependencias).
// Como este archivo se sirve desde la misma API (FastAPI + StaticFiles),
// las rutas son relativas: no hay problema de CORS.

const URL_BASE_API = "/api/v1";

const vistaLogin = document.getElementById("vista-login");
const vistaDashboard = document.getElementById("vista-dashboard");

const formularioLogin = document.getElementById("formulario-login");
const campoUsuario = document.getElementById("campo-usuario");
const campoClave = document.getElementById("campo-clave");
const botonEntrar = document.getElementById("boton-entrar");
const mensajeLogin = document.getElementById("mensaje-login");

const tituloBienvenida = document.getElementById("titulo-seccion-actual") || document.getElementById("titulo-bienvenida");
const subtituloSeccion = document.getElementById("subtitulo-seccion");
const chipUsuario = document.getElementById("chip-usuario");
const botonActualizar = document.getElementById("boton-actualizar");
const botonSalir = document.getElementById("boton-salir");
const filaTarjetas = document.getElementById("fila-tarjetas");
const textoPeriodo = document.getElementById("texto-periodo");
const campoBuscar = document.getElementById("campo-buscar");
const cuerpoTablaEstudiantes = document.getElementById("cuerpo-tabla-estudiantes");
const textoSinResultados = document.getElementById("texto-sin-resultados");

const tituloFormulario = document.getElementById("titulo-formulario");
const formularioEstudiante = document.getElementById("formulario-estudiante");
const campoEstudianteId = document.getElementById("estudiante-id");
const campoNombres = document.getElementById("estudiante-nombres");
const campoApellidos = document.getElementById("estudiante-apellidos");
const campoCuenta = document.getElementById("estudiante-cuenta");
const campoCorreo = document.getElementById("estudiante-correo");
const campoTelefono = document.getElementById("estudiante-telefono");
const campoNacimiento = document.getElementById("estudiante-nacimiento");
const campoCarrera = document.getElementById("estudiante-carrera");
const campoEstado = document.getElementById("estudiante-estado");
const botonGuardarEstudiante = document.getElementById("boton-guardar-estudiante");
const botonCancelarEdicion = document.getElementById("boton-cancelar-edicion");
const mensajeFormulario = document.getElementById("mensaje-formulario");

// Elementos del módulo de docentes
const tituloFormularioDocente = document.getElementById("titulo-formulario-docente");
const formularioDocente = document.getElementById("formulario-docente");
const campoDocenteId = document.getElementById("docente-id");
const campoDocenteNombres = document.getElementById("docente-nombres");
const campoDocenteApellidos = document.getElementById("docente-apellidos");
const campoDocenteEmpleado = document.getElementById("docente-empleado");
const campoDocenteCorreo = document.getElementById("docente-correo");
const campoDocenteEspecialidad = document.getElementById("docente-especialidad");
const campoDocenteEstado = document.getElementById("docente-estado");
const botonGuardarDocente = document.getElementById("boton-guardar-docente");
const botonCancelarDocente = document.getElementById("boton-cancelar-docente");
const mensajeFormularioDocente = document.getElementById("mensaje-formulario-docente");
const campoBuscarDocentes = document.getElementById("campo-buscar-docentes");
const cuerpoTablaDocentes = document.getElementById("cuerpo-tabla-docentes");
const textoSinResultadosDocentes = document.getElementById("texto-sin-resultados-docentes");

// Elementos del módulo de carreras
const tituloFormularioCarrera = document.getElementById("titulo-formulario-carrera");
const formularioCarrera = document.getElementById("formulario-carrera");
const campoCarreraFormId = document.getElementById("carrera-form-id");
const campoCarreraCodigo = document.getElementById("carrera-codigo");
const campoCarreraNombre = document.getElementById("carrera-nombre");
const campoCarreraDuracion = document.getElementById("carrera-duracion");
const campoCarreraActivo = document.getElementById("carrera-activo");
const botonGuardarCarrera = document.getElementById("boton-guardar-carrera");
const botonCancelarCarrera = document.getElementById("boton-cancelar-carrera");
const mensajeFormularioCarrera = document.getElementById("mensaje-formulario-carrera");
const campoBuscarCarreras = document.getElementById("campo-buscar-carreras");
const cuerpoTablaCarreras = document.getElementById("cuerpo-tabla-carreras");
const textoSinResultadosCarreras = document.getElementById("texto-sin-resultados-carreras");

// Elementos del menú responsive y layout
const botonMenuMovil = document.getElementById("boton-menu-movil");
const overlaySidebar = document.getElementById("overlay-sidebar");
const sidebar = document.querySelector(".sidebar");

// Filtros avanzados del módulo de estudiantes
const filtroEstudianteCarrera = document.getElementById("filtro-estudiante-carrera");
const filtroEstudianteEstado = document.getElementById("filtro-estudiante-estado");
const botonLimpiarFiltrosEstudiantes = document.getElementById("boton-limpiar-filtros-estudiantes");

// Filtros avanzados del módulo de docentes
const filtroDocenteEstado = document.getElementById("filtro-docente-estado");
const botonLimpiarFiltrosDocentes = document.getElementById("boton-limpiar-filtros-docentes");

// Filtros del módulo de carreras
const filtroCarreraEstado = document.getElementById("filtro-carrera-estado");
const botonLimpiarFiltrosCarreras = document.getElementById("boton-limpiar-filtros-carreras");

// Elementos del Módulo de Secciones
const seccionSecciones = document.getElementById("seccion-secciones");
const formularioSeccion = document.getElementById("formulario-seccion");
const campoSeccionFormId = document.getElementById("seccion-form-id");
const selectSeccionPeriodo = document.getElementById("seccion-periodo");
const selectSeccionAsignatura = document.getElementById("seccion-asignatura");
const selectSeccionDocente = document.getElementById("seccion-docente");
const selectSeccionAula = document.getElementById("seccion-aula");
const campoSeccionCodigo = document.getElementById("seccion-codigo");
const selectSeccionDias = document.getElementById("seccion-dias");
const campoSeccionHoraInicio = document.getElementById("seccion-hora-inicio");
const campoSeccionHoraFin = document.getElementById("seccion-hora-fin");
const campoSeccionCupoMaximo = document.getElementById("seccion-cupo-maximo");
const selectSeccionEstado = document.getElementById("seccion-estado");
const tituloFormularioSeccion = document.getElementById("titulo-formulario-seccion");
const botonGuardarSeccion = document.getElementById("boton-guardar-seccion");
const botonCancelarSeccion = document.getElementById("boton-cancelar-seccion");
const mensajeFormularioSeccion = document.getElementById("mensaje-formulario-seccion");
const campoBuscarSecciones = document.getElementById("campo-buscar-secciones");
const filtroSeccionesPeriodo = document.getElementById("filtro-secciones-periodo");
const filtroSeccionesAsignatura = document.getElementById("filtro-secciones-asignatura");
const filtroSeccionesEstado = document.getElementById("filtro-secciones-estado");
const botonLimpiarFiltrosSecciones = document.getElementById("boton-limpiar-filtros-secciones");
const cuerpoTablaSecciones = document.getElementById("cuerpo-tabla-secciones");
const textoSinResultadosSecciones = document.getElementById("texto-sin-resultados-secciones");

let cacheSeccionesLista = [];
let cacheSeccionesAsignaturas = [];
let cacheSeccionesDocentes = [];
let cacheSeccionesPeriodos = [];
let cacheSeccionesAulas = [];
let temporizadorBusquedaSecciones = null;

// Elementos del Módulo de Matrículas
const seccionMatriculas = document.getElementById("seccion-matriculas");
const formularioMatricula = document.getElementById("formulario-matricula");
const selectMatriculaEstudiante = document.getElementById("matricula-estudiante");
const selectMatriculaPeriodo = document.getElementById("matricula-periodo");
const selectMatriculaSeccion = document.getElementById("matricula-seccion");
const tarjetaSeccionPreview = document.getElementById("tarjeta-seccion-preview");
const previewAsignatura = document.getElementById("preview-asignatura");
const previewHorario = document.getElementById("preview-horario");
const previewAulaDocente = document.getElementById("preview-aula-docente");
const previewCupos = document.getElementById("preview-cupos");
const previewRequisitoContainer = document.getElementById("preview-requisito-container");
const previewRequisito = document.getElementById("preview-requisito");
const botonGuardarMatricula = document.getElementById("boton-guardar-matricula");
const botonLimpiarMatricula = document.getElementById("boton-limpiar-matricula");
const mensajeFormularioMatricula = document.getElementById("mensaje-formulario-matricula");
const campoBuscarMatriculas = document.getElementById("campo-buscar-matriculas");
const filtroMatriculaPeriodo = document.getElementById("filtro-matricula-periodo");
const filtroMatriculaEstado = document.getElementById("filtro-matricula-estado");
const botonLimpiarFiltrosMatriculas = document.getElementById("boton-limpiar-filtros-matriculas");
const cuerpoTablaMatriculas = document.getElementById("cuerpo-tabla-matriculas");
const textoSinResultadosMatriculas = document.getElementById("texto-sin-resultados-matriculas");
const contadorTotalMatriculas = document.getElementById("contador-total-matriculas");
const contadorActivasMatriculas = document.getElementById("contador-activas-matriculas");
const contadorCanceladasMatriculas = document.getElementById("contador-canceladas-matriculas");
const contadorAprobadasMatriculas = document.getElementById("contador-aprobadas-matriculas");

// Elementos del Modal de Matrículas de Estudiante
const modalMatriculasEstudiante = document.getElementById("modal-matriculas-estudiante");
const tituloModalEstudiante = document.getElementById("titulo-modal-estudiante");
const subtituloModalEstudiante = document.getElementById("subtitulo-modal-estudiante");
const totalAsignaturasEstudiante = document.getElementById("total-asignaturas-estudiante");
const totalUvEstudiante = document.getElementById("total-uv-estudiante");
const cuerpoTablaMatriculasEstudiante = document.getElementById("cuerpo-tabla-matriculas-estudiante");
const mensajeVacioMatriculas = document.getElementById("mensaje-vacio-matriculas");
const botonCerrarModalEstudiante = document.getElementById("boton-cerrar-modal-estudiante");
const botonCerrarModalEstudiantePie = document.getElementById("boton-cerrar-modal-estudiante-pie");

// Elementos del Modal de Clases de Docente
const modalClasesDocente = document.getElementById("modal-clases-docente");
const tituloModalDocente = document.getElementById("titulo-modal-docente");
const subtituloModalDocente = document.getElementById("subtitulo-modal-docente");
const totalClasesDocente = document.getElementById("total-clases-docente");
const totalAlumnosDocente = document.getElementById("total-alumnos-docente");
const cuerpoTablaClasesDocente = document.getElementById("cuerpo-tabla-clases-docente");
const mensajeVacioClasesDocente = document.getElementById("mensaje-vacio-clases-docente");
const botonCerrarModalDocente = document.getElementById("boton-cerrar-modal-docente");
const botonCerrarModalDocentePie = document.getElementById("boton-cerrar-modal-docente-pie");

let usuarioActual = null;
let temporizadorBusqueda = null;
let temporizadorBusquedaDocentes = null;
let temporizadorBusquedaCarreras = null;

function extraerMensajeError(detalle, fallback = "Ocurrió un error. Revise los datos.") {
  if (!detalle) return fallback;
  if (typeof detalle === "string") return detalle;
  if (typeof detalle.detail === "string") return detalle.detail;
  if (Array.isArray(detalle.detail)) {
    return detalle.detail
      .map((item) => {
        const campo = item.loc && item.loc.length > 0 ? item.loc[item.loc.length - 1] : "";
        return campo ? `${campo}: ${item.msg}` : item.msg;
      })
      .join(". ");
  }
  return fallback;
}

const TARJETAS_KPI = [
  { clave: "estudiantes_activos", etiqueta: "Estudiantes activos" },
  { clave: "docentes_activos", etiqueta: "Docentes activos" },
  { clave: "carreras_activas", etiqueta: "Carreras activas" },
  { clave: "asignaturas_activas", etiqueta: "Asignaturas activas" },
  { clave: "secciones_abiertas", etiqueta: "Secciones abiertas" },
  { clave: "matriculas_activas", etiqueta: "Matrículas activas" },
];

// ------------------------- Capa de Seguridad y JWT -------------------------

function obtenerToken() {
  return sessionStorage.getItem("token_academico");
}

function guardarSesion(usuario) {
  usuarioActual = usuario;
  if (usuario.access_token) {
    sessionStorage.setItem("token_academico", usuario.access_token);
    sessionStorage.setItem("usuario_academico", JSON.stringify(usuario));
  }
}

function limpiarSesion() {
  usuarioActual = null;
  sessionStorage.removeItem("token_academico");
  sessionStorage.removeItem("usuario_academico");
}

function cerrarSesionPorExpiracion() {
  limpiarSesion();
  formularioLogin.reset();
  vistaDashboard.classList.add("oculto");
  vistaLogin.classList.remove("oculto");
  if (mensajeLogin) {
    mensajeLogin.textContent = "Tu sesión ha expirado. Por favor ingresa nuevamente.";
    mensajeLogin.className = "mensaje-error";
  }
}

/**
 * Cliente HTTP para peticiones autenticadas.
 * Inyecta automáticamente el token JWT en el encabezado Authorization: Bearer <token>.
 * Si recibe 401 Unauthorized, redirige al login con aviso de expiración.
 */
async function apiFetch(url, opciones = {}) {
  const token = obtenerToken();
  const headers = { ...(opciones.headers || {}) };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const respuesta = await fetch(url, { ...opciones, headers });

  if (respuesta.status === 401 && !url.includes("/auth/login")) {
    cerrarSesionPorExpiracion();
    throw new Error("Sesión expirada o no autorizada");
  }

  return respuesta;
}

// ------------------------- Autenticación -------------------------

formularioLogin.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mensajeLogin.textContent = "";
  botonEntrar.disabled = true;
  botonEntrar.textContent = "Entrando...";

  try {
    const respuesta = await fetch(`${URL_BASE_API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuario: campoUsuario.value.trim(),
        clave: campoClave.value,
      }),
    });

    if (!respuesta.ok) {
      mensajeLogin.textContent =
        respuesta.status === 401
          ? "Usuario o contraseña incorrectos."
          : "No se pudo iniciar sesión.";
      return;
    }

    const datosUsuario = await respuesta.json();
    guardarSesion(datosUsuario);
    mostrarDashboard();
  } catch (error) {
    mensajeLogin.textContent =
      "No se pudo conectar con la API. ¿Está corriendo uvicorn?";
  } finally {
    botonEntrar.disabled = false;
    botonEntrar.textContent = "Iniciar sesión";
  }
});

botonSalir.addEventListener("click", () => {
  limpiarSesion();
  formularioLogin.reset();
  vistaDashboard.classList.add("oculto");
  vistaLogin.classList.remove("oculto");
});

// ------------------------- Dashboard -------------------------

function aplicarPermisosRolUI() {
  const esAdmin = usuarioActual?.rol === "ADMIN";
  document.querySelectorAll(".solo-admin").forEach((el) => {
    if (esAdmin) {
      el.classList.remove("oculto");
    } else {
      el.classList.add("oculto");
    }
  });
}

function mostrarDashboard() {
  vistaLogin.classList.add("oculto");
  vistaDashboard.classList.remove("oculto");

  if (tituloBienvenida) {
    tituloBienvenida.textContent = "Panel general";
  }
  if (subtituloSeccion) {
    subtituloSeccion.textContent = `Bienvenido, ${usuarioActual.nombre_completo}`;
  }
  chipUsuario.textContent = `${usuarioActual.rol} · ${usuarioActual.usuario}`;

  aplicarPermisosRolUI();
  configurarNavegacionSidebar();
  construirTarjetasVacias();
  cargarDashboard();
  cargarCarreras();
  cargarEstudiantes();
  cargarDocentes();
}

function construirTarjetasVacias() {
  filaTarjetas.innerHTML = "";
  TARJETAS_KPI.forEach(({ clave, etiqueta }) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-indicador";
    tarjeta.innerHTML = `
      <p class="indicador-etiqueta">${etiqueta}</p>
      <p class="indicador-valor" data-kpi="${clave}">—</p>
    `;
    filaTarjetas.appendChild(tarjeta);
  });
}

async function cargarDashboard() {
  try {
    const [respDash, respCarreras] = await Promise.all([
      apiFetch(`${URL_BASE_API}/reportes/dashboard`),
      apiFetch(`${URL_BASE_API}/reportes/resumen-carreras`),
    ]);
    if (!respDash.ok) throw new Error("dashboard no disponible");
    const resumen = await respDash.json();

    TARJETAS_KPI.forEach(({ clave }) => {
      const nodo = filaTarjetas.querySelector(`[data-kpi="${clave}"]`);
      if (nodo) nodo.textContent = resumen[clave] ?? "—";
    });

    textoPeriodo.textContent = resumen.periodo_activo
      ? `Período académico activo: ${resumen.periodo_activo}`
      : "No hay un período académico activo.";

    const tbodyResumen = document.getElementById("cuerpo-resumen-carreras");
    if (tbodyResumen && respCarreras.ok) {
      const lista = await respCarreras.json();
      tbodyResumen.innerHTML = "";
      lista.forEach((c) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong class="mono">${c.codigo}</strong> — ${c.nombre}</td>
          <td class="mono">${c.estudiantes_activos}</td>
          <td class="mono">${c.asignaturas_activas}</td>
          <td class="mono">${c.matriculas_activas}</td>
          <td class="mono">${c.aprobadas}</td>
        `;
        tbodyResumen.appendChild(tr);
      });
    }
  } catch (error) {
    textoPeriodo.textContent = "No se pudieron cargar los indicadores.";
  }
}

// ------------------------- Carreras (para el <select>) -------------------------

async function cargarCarreras() {
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/carreras?solo_activas=true`);
    if (!respuesta.ok) throw new Error("carreras no disponible");
    const carreras = await respuesta.json();

    campoCarrera.innerHTML = '<option value="">Seleccione una carrera</option>';
    if (filtroEstudianteCarrera) {
      filtroEstudianteCarrera.innerHTML = '<option value="">Todas las carreras</option>';
    }

    carreras.forEach((carrera) => {
      const opcion = document.createElement("option");
      opcion.value = carrera.id;
      opcion.textContent = `${carrera.codigo} — ${carrera.nombre}`;
      campoCarrera.appendChild(opcion);

      if (filtroEstudianteCarrera) {
        const opcionFiltro = document.createElement("option");
        opcionFiltro.value = carrera.id;
        opcionFiltro.textContent = `${carrera.codigo} — ${carrera.nombre}`;
        filtroEstudianteCarrera.appendChild(opcionFiltro);
      }
    });
  } catch (error) {
    campoCarrera.innerHTML = '<option value="">No se pudieron cargar las carreras</option>';
  }
}

// ------------------------- Crear / editar estudiante -------------------------

formularioEstudiante.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mensajeFormulario.textContent = "";
  mensajeFormulario.className = "mensaje-error";

  const carreraId = Number(campoCarrera.value);
  if (!carreraId || carreraId <= 0) {
    mensajeFormulario.textContent = "Por favor, seleccione una carrera válida.";
    return;
  }

  if (!campoNacimiento.value) {
    mensajeFormulario.textContent = "Por favor, ingrese la fecha de nacimiento.";
    return;
  }

  const datos = {
    nombres: campoNombres.value.trim(),
    apellidos: campoApellidos.value.trim(),
    cuenta: campoCuenta.value.trim(),
    correo: campoCorreo.value.trim(),
    telefono: campoTelefono.value.trim() || null,
    fecha_nacimiento: campoNacimiento.value,
    carrera_id: carreraId,
    estado: campoEstado.value,
  };

  const idEnEdicion = campoEstudianteId.value;
  const esEdicion = Boolean(idEnEdicion);

  botonGuardarEstudiante.disabled = true;
  botonGuardarEstudiante.textContent = "Guardando...";

  try {
    const respuesta = await apiFetch(
      `${URL_BASE_API}/estudiantes${esEdicion ? `/${idEnEdicion}` : ""}`,
      {
        method: esEdicion ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      }
    );

    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      mensajeFormulario.textContent = extraerMensajeError(
        detalle,
        "No se pudo guardar el estudiante. Revise los datos."
      );
      return;
    }

    mensajeFormulario.textContent = esEdicion
      ? "Estudiante actualizado correctamente."
      : "Estudiante creado correctamente.";
    mensajeFormulario.className = "mensaje-exito";

    cancelarEdicion();
    cargarDashboard();
    cargarEstudiantes(campoBuscar.value.trim());
  } catch (error) {
    mensajeFormulario.textContent = "No se pudo conectar con la API.";
  } finally {
    botonGuardarEstudiante.disabled = false;
    botonGuardarEstudiante.textContent = campoEstudianteId.value
      ? "Guardar cambios"
      : "Guardar estudiante";
  }
});

function editarEstudiante(estudiante) {
  campoEstudianteId.value = estudiante.id;
  campoNombres.value = estudiante.nombres;
  campoApellidos.value = estudiante.apellidos;
  campoCuenta.value = estudiante.cuenta;
  campoCorreo.value = estudiante.correo;
  campoTelefono.value = estudiante.telefono ?? "";
  campoNacimiento.value = estudiante.fecha_nacimiento;
  campoCarrera.value = estudiante.carrera_id;
  campoEstado.value = estudiante.estado;

  tituloFormulario.textContent = `Editar estudiante — ${estudiante.nombres} ${estudiante.apellidos}`;
  botonGuardarEstudiante.textContent = "Guardar cambios";
  botonCancelarEdicion.classList.remove("oculto");
  mensajeFormulario.textContent = "";
  formularioEstudiante.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicion() {
  formularioEstudiante.reset();
  campoEstudianteId.value = "";
  tituloFormulario.textContent = "Nuevo estudiante";
  botonGuardarEstudiante.textContent = "Guardar estudiante";
  botonCancelarEdicion.classList.add("oculto");
}

botonCancelarEdicion.addEventListener("click", () => {
  cancelarEdicion();
  mensajeFormulario.textContent = "";
});

async function eliminarEstudiante(estudiante) {
  const confirmado = window.confirm(
    `¿Eliminar a ${estudiante.nombres} ${estudiante.apellidos}? Esta acción no se puede deshacer.`
  );
  if (!confirmado) return;

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/estudiantes/${estudiante.id}`, {
      method: "DELETE",
    });
    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      window.alert(
        extraerMensajeError(
          detalle,
          "No se pudo eliminar (puede tener historial de matrículas)."
        )
      );
      return;
    }
    cargarDashboard();
    cargarEstudiantes(campoBuscar.value.trim());
  } catch (error) {
    window.alert("No se pudo conectar con la API.");
  }
}

// ------------------------- Listado de estudiantes -------------------------

async function cargarEstudiantes() {
  try {
    const buscar = campoBuscar ? campoBuscar.value.trim() : "";
    const carreraId = filtroEstudianteCarrera ? filtroEstudianteCarrera.value : "";
    const estado = filtroEstudianteEstado ? filtroEstudianteEstado.value : "";

    const parametros = new URLSearchParams();
    if (buscar) parametros.append("buscar", buscar);
    if (carreraId) parametros.append("carrera_id", carreraId);
    if (estado) parametros.append("estado", estado);

    const query = parametros.toString() ? `?${parametros.toString()}` : "";
    const respuesta = await apiFetch(`${URL_BASE_API}/estudiantes${query}`);
    if (!respuesta.ok) throw new Error("estudiantes no disponible");
    const estudiantes = await respuesta.json();
    renderizarTablaEstudiantes(estudiantes);
  } catch (error) {
    cuerpoTablaEstudiantes.innerHTML = "";
    textoSinResultados.textContent = "No se pudo cargar la lista de estudiantes.";
    textoSinResultados.classList.remove("oculto");
  }
}

function renderizarTablaEstudiantes(estudiantes) {
  cuerpoTablaEstudiantes.innerHTML = "";

  if (estudiantes.length === 0) {
    textoSinResultados.textContent = "No se encontraron estudiantes con ese criterio.";
    textoSinResultados.classList.remove("oculto");
    return;
  }
  textoSinResultados.classList.add("oculto");

  estudiantes.forEach((estudiante) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td><strong>${estudiante.cuenta}</strong></td>
      <td>${estudiante.nombres} ${estudiante.apellidos}</td>
      <td>${estudiante.correo}</td>
      <td>${estudiante.carrera_nombre}</td>
      <td>${pastillaEstado(estudiante.estado)}</td>
      <td class="acciones-fila">
        <button type="button" class="boton-icono info" data-accion="ver-matriculas" title="Ver clases donde está matriculado">🎓 Matrículas</button>
        <button type="button" class="boton-icono" data-accion="editar" title="Editar estudiante">Editar</button>
        <button type="button" class="boton-icono peligro" data-accion="eliminar" title="Eliminar estudiante">Eliminar</button>
      </td>
    `;
    fila.querySelector('[data-accion="ver-matriculas"]').addEventListener("click", () =>
      abrirModalMatriculasEstudiante(estudiante)
    );
    fila.querySelector('[data-accion="editar"]').addEventListener("click", () =>
      editarEstudiante(estudiante)
    );
    fila.querySelector('[data-accion="eliminar"]').addEventListener("click", () =>
      eliminarEstudiante(estudiante)
    );
    cuerpoTablaEstudiantes.appendChild(fila);
  });
}

function pastillaEstado(estado) {
  if (estado === "ACTIVO") {
    return `<span class="pastilla-estado pastilla-activo">Activo</span>`;
  }
  const etiquetas = { INACTIVO: "Inactivo", GRADUADO: "Graduado" };
  return `<span class="pastilla-estado pastilla-neutral">${etiquetas[estado] ?? estado}</span>`;
}

botonActualizar.addEventListener("click", () => {
  cargarDashboard();
  cargarEstudiantes();
  cargarDocentes();
  cargarCarrerasTabla();
  cargarSeccionesTabla();
  cargarMatriculas();
});

campoBuscar.addEventListener("input", () => {
  clearTimeout(temporizadorBusqueda);
  temporizadorBusqueda = setTimeout(() => {
    cargarEstudiantes();
  }, 300);
});

filtroEstudianteCarrera?.addEventListener("change", () => {
  cargarEstudiantes();
});

filtroEstudianteEstado?.addEventListener("change", () => {
  cargarEstudiantes();
});

botonLimpiarFiltrosEstudiantes?.addEventListener("click", () => {
  if (campoBuscar) campoBuscar.value = "";
  if (filtroEstudianteCarrera) filtroEstudianteCarrera.value = "";
  if (filtroEstudianteEstado) filtroEstudianteEstado.value = "";
  cargarEstudiantes();
});

// ------------------------- Crear / editar docente -------------------------

formularioDocente?.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mensajeFormularioDocente.textContent = "";
  mensajeFormularioDocente.className = "mensaje-error";

  const datos = {
    numero_empleado: campoDocenteEmpleado.value.trim().toUpperCase(),
    nombres: campoDocenteNombres.value.trim(),
    apellidos: campoDocenteApellidos.value.trim(),
    correo: campoDocenteCorreo.value.trim(),
    especialidad: campoDocenteEspecialidad.value.trim() || "General",
    estado: campoDocenteEstado.value,
  };

  const idEnEdicion = campoDocenteId.value;
  const esEdicion = Boolean(idEnEdicion);

  botonGuardarDocente.disabled = true;
  botonGuardarDocente.textContent = "Guardando...";

  try {
    const respuesta = await apiFetch(
      `${URL_BASE_API}/docentes${esEdicion ? `/${idEnEdicion}` : ""}`,
      {
        method: esEdicion ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      }
    );

    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      mensajeFormularioDocente.textContent = extraerMensajeError(
        detalle,
        "No se pudo guardar el docente. Revise los datos."
      );
      return;
    }

    mensajeFormularioDocente.textContent = esEdicion
      ? "Docente actualizado correctamente."
      : "Docente creado correctamente.";
    mensajeFormularioDocente.className = "mensaje-exito";

    cancelarEdicionDocente();
    cargarDashboard();
    cargarDocentes(campoBuscarDocentes ? campoBuscarDocentes.value.trim() : "");
  } catch (error) {
    mensajeFormularioDocente.textContent = "No se pudo conectar con la API.";
  } finally {
    botonGuardarDocente.disabled = false;
    botonGuardarDocente.textContent = campoDocenteId.value
      ? "Guardar cambios"
      : "Guardar docente";
  }
});

function editarDocente(docente) {
  campoDocenteId.value = docente.id;
  campoDocenteNombres.value = docente.nombres;
  campoDocenteApellidos.value = docente.apellidos;
  campoDocenteEmpleado.value = docente.numero_empleado;
  campoDocenteCorreo.value = docente.correo;
  campoDocenteEspecialidad.value = docente.especialidad;
  campoDocenteEstado.value = docente.estado;

  tituloFormularioDocente.textContent = `Editar docente — ${docente.nombres} ${docente.apellidos}`;
  botonGuardarDocente.textContent = "Guardar cambios";
  botonCancelarDocente?.classList.remove("oculto");
  mensajeFormularioDocente.textContent = "";
  formularioDocente.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicionDocente() {
  formularioDocente?.reset();
  if (campoDocenteId) campoDocenteId.value = "";
  if (tituloFormularioDocente) tituloFormularioDocente.textContent = "Nuevo docente";
  if (botonGuardarDocente) botonGuardarDocente.textContent = "Guardar docente";
  botonCancelarDocente?.classList.add("oculto");
}

botonCancelarDocente?.addEventListener("click", () => {
  cancelarEdicionDocente();
  if (mensajeFormularioDocente) mensajeFormularioDocente.textContent = "";
});

async function eliminarDocente(docente) {
  const confirmado = window.confirm(
    `¿Eliminar a ${docente.nombres} ${docente.apellidos}? Esta acción no se puede deshacer.`
  );
  if (!confirmado) return;

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/docentes/${docente.id}`, {
      method: "DELETE",
    });
    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      window.alert(
        extraerMensajeError(
          detalle,
          "No se pudo eliminar: el docente puede tener secciones asignadas."
        )
      );
      return;
    }
    cargarDashboard();
    cargarDocentes(campoBuscarDocentes ? campoBuscarDocentes.value.trim() : "");
  } catch (error) {
    window.alert("No se pudo conectar con la API.");
  }
}

// ------------------------- Listado de docentes -------------------------

async function cargarDocentes() {
  if (!cuerpoTablaDocentes) return;
  try {
    const buscar = campoBuscarDocentes ? campoBuscarDocentes.value.trim() : "";
    const estado = filtroDocenteEstado ? filtroDocenteEstado.value : "";

    const parametros = new URLSearchParams();
    if (buscar) parametros.append("buscar", buscar);
    if (estado) parametros.append("estado", estado);

    const query = parametros.toString() ? `?${parametros.toString()}` : "";
    const respuesta = await apiFetch(`${URL_BASE_API}/docentes${query}`);
    if (!respuesta.ok) throw new Error("docentes no disponible");
    const docentes = await respuesta.json();
    renderizarTablaDocentes(docentes);
  } catch (error) {
    cuerpoTablaDocentes.innerHTML = "";
    if (textoSinResultadosDocentes) {
      textoSinResultadosDocentes.textContent = "No se pudo cargar la lista de docentes.";
      textoSinResultadosDocentes.classList.remove("oculto");
    }
  }
}

function renderizarTablaDocentes(docentes) {
  if (!cuerpoTablaDocentes) return;
  cuerpoTablaDocentes.innerHTML = "";

  if (docentes.length === 0) {
    if (textoSinResultadosDocentes) {
      textoSinResultadosDocentes.textContent = "No se encontraron docentes con ese criterio.";
      textoSinResultadosDocentes.classList.remove("oculto");
    }
    return;
  }
  if (textoSinResultadosDocentes) {
    textoSinResultadosDocentes.classList.add("oculto");
  }

  docentes.forEach((docente) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td><strong>${docente.numero_empleado}</strong></td>
      <td>${docente.nombres} ${docente.apellidos}</td>
      <td>${docente.correo}</td>
      <td>${docente.especialidad}</td>
      <td>${pastillaEstado(docente.estado)}</td>
      <td class="acciones-fila">
        <button type="button" class="boton-icono info" data-accion="ver-clases" title="Ver clases asignadas a este docente">📚 Clases</button>
        <button type="button" class="boton-icono" data-accion="editar" title="Editar docente">Editar</button>
        <button type="button" class="boton-icono peligro" data-accion="eliminar" title="Eliminar docente">Eliminar</button>
      </td>
    `;
    fila.querySelector('[data-accion="ver-clases"]').addEventListener("click", () =>
      abrirModalClasesDocente(docente)
    );
    fila.querySelector('[data-accion="editar"]').addEventListener("click", () =>
      editarDocente(docente)
    );
    fila.querySelector('[data-accion="eliminar"]').addEventListener("click", () =>
      eliminarDocente(docente)
    );
    cuerpoTablaDocentes.appendChild(fila);
  });
}

campoBuscarDocentes?.addEventListener("input", () => {
  clearTimeout(temporizadorBusquedaDocentes);
  temporizadorBusquedaDocentes = setTimeout(() => {
    cargarDocentes();
  }, 300);
});

filtroDocenteEstado?.addEventListener("change", () => {
  cargarDocentes();
});

botonLimpiarFiltrosDocentes?.addEventListener("click", () => {
  if (campoBuscarDocentes) campoBuscarDocentes.value = "";
  if (filtroDocenteEstado) filtroDocenteEstado.value = "";
  cargarDocentes();
});

function configurarNavegacionSidebar() {
  const items = document.querySelectorAll(".sidebar-nav .nav-item");
  const tituloSeccion = document.getElementById("titulo-seccion-actual");

  items.forEach((item) => {
    item.onclick = (evento) => {
      evento.preventDefault();
      // 1. Quitar estado activo de todos los enlaces y activarlo en el seleccionado
      items.forEach((el) => el.classList.remove("activo"));
      item.classList.add("activo");

      // 2. Obtener la sección seleccionada
      const seccionId = item.dataset.seccion;
      const spanTexto = item.querySelector("span:last-child");
      const textoItem = spanTexto ? spanTexto.textContent.trim() : item.textContent.trim();

      // 3. Cambiar título en la barra superior
      if (tituloSeccion) {
        tituloSeccion.textContent = textoItem;
      }

      // 4. Cambiar la vista visible (SPA)
      cambiarSeccionActiva(seccionId, textoItem);

      // 5. En móviles o tablets, cerrar la barra lateral
      if (sidebar && sidebar.classList.contains("abierta")) {
        sidebar.classList.remove("abierta");
        overlaySidebar?.classList.add("oculto");
      }
    };
  });
}

/**
 * Muestra el módulo correspondiente y oculta los demás
 */
function cambiarSeccionActiva(seccionId, nombreModulo) {
  const modulos = [
    "dashboard",
    "estudiantes",
    "docentes",
    "carreras",
    "asignaturas",
    "aulas",
    "periodos",
    "secciones",
    "matriculas",
    "calificaciones",
    "reportes",
    "usuarios",
  ];

  modulos.forEach((id) => {
    document.getElementById(`seccion-${id}`)?.classList.add("oculto");
  });

  const destino = document.getElementById(`seccion-${seccionId}`);
  destino?.classList.remove("oculto");

  if (seccionId === "dashboard") {
    cargarDashboard();
  } else if (seccionId === "estudiantes") {
    cargarEstudiantes(campoBuscar?.value.trim() || "");
  } else if (seccionId === "docentes") {
    cargarDocentes(campoBuscarDocentes ? campoBuscarDocentes.value.trim() : "");
  } else if (seccionId === "carreras") {
    cargarCarrerasTabla(campoBuscarCarreras ? campoBuscarCarreras.value.trim() : "");
  } else if (seccionId === "asignaturas") {
    cargarModuloAsignaturas();
  } else if (seccionId === "aulas") {
    cargarAulasTabla();
  } else if (seccionId === "periodos") {
    cargarPeriodosTabla();
  } else if (seccionId === "secciones") {
    cargarModuloSecciones();
  } else if (seccionId === "matriculas") {
    cargarModuloMatriculas();
  } else if (seccionId === "calificaciones") {
    cargarModuloCalificaciones();
  } else if (seccionId === "reportes") {
    cargarModuloReportes();
  } else if (seccionId === "usuarios") {
    cargarUsuariosTabla();
  }
}

// ------------------------- Crear / editar carrera -------------------------

formularioCarrera?.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mensajeFormularioCarrera.textContent = "";
  mensajeFormularioCarrera.className = "mensaje-error";

  const datos = {
    codigo: campoCarreraCodigo.value.trim().toUpperCase(),
    nombre: campoCarreraNombre.value.trim(),
    duracion_anios: Number(campoCarreraDuracion.value),
    activo: campoCarreraActivo.value === "true",
  };

  const idEnEdicion = campoCarreraFormId.value;
  const esEdicion = Boolean(idEnEdicion);

  botonGuardarCarrera.disabled = true;
  botonGuardarCarrera.textContent = "Guardando...";

  try {
    const respuesta = await apiFetch(
      `${URL_BASE_API}/carreras${esEdicion ? `/${idEnEdicion}` : ""}`,
      {
        method: esEdicion ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      }
    );

    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      mensajeFormularioCarrera.textContent = extraerMensajeError(
        detalle,
        "No se pudo guardar la carrera. Revise los datos."
      );
      return;
    }

    mensajeFormularioCarrera.textContent = esEdicion
      ? "Carrera actualizada correctamente."
      : "Carrera creada correctamente.";
    mensajeFormularioCarrera.className = "mensaje-exito";

    cancelarEdicionCarrera();
    cargarDashboard();
    cargarCarreras(); // Actualiza el <select> de estudiantes
    cargarCarrerasTabla(campoBuscarCarreras ? campoBuscarCarreras.value.trim() : "");
  } catch (error) {
    mensajeFormularioCarrera.textContent = "No se pudo conectar con la API.";
  } finally {
    botonGuardarCarrera.disabled = false;
    botonGuardarCarrera.textContent = campoCarreraFormId.value
      ? "Guardar cambios"
      : "Guardar carrera";
  }
});

function editarCarrera(carrera) {
  campoCarreraFormId.value = carrera.id;
  campoCarreraCodigo.value = carrera.codigo;
  campoCarreraNombre.value = carrera.nombre;
  campoCarreraDuracion.value = carrera.duracion_anios;
  campoCarreraActivo.value = carrera.activo ? "true" : "false";

  tituloFormularioCarrera.textContent = `Editar carrera — ${carrera.nombre}`;
  botonGuardarCarrera.textContent = "Guardar cambios";
  botonCancelarCarrera?.classList.remove("oculto");
  mensajeFormularioCarrera.textContent = "";
  formularioCarrera.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicionCarrera() {
  formularioCarrera?.reset();
  if (campoCarreraFormId) campoCarreraFormId.value = "";
  if (campoCarreraDuracion) campoCarreraDuracion.value = "4";
  if (tituloFormularioCarrera) tituloFormularioCarrera.textContent = "Nueva carrera";
  if (botonGuardarCarrera) botonGuardarCarrera.textContent = "Guardar carrera";
  botonCancelarCarrera?.classList.add("oculto");
}

botonCancelarCarrera?.addEventListener("click", () => {
  cancelarEdicionCarrera();
  if (mensajeFormularioCarrera) mensajeFormularioCarrera.textContent = "";
});

async function eliminarCarrera(carrera) {
  const confirmado = window.confirm(
    `¿Eliminar la carrera "${carrera.nombre}"? Esta acción no se puede deshacer.`
  );
  if (!confirmado) return;

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/carreras/${carrera.id}`, {
      method: "DELETE",
    });
    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      window.alert(
        extraerMensajeError(
          detalle,
          "No se pudo eliminar: la carrera tiene estudiantes o asignaturas."
        )
      );
      return;
    }
    cargarDashboard();
    cargarCarreras(); // Actualiza el <select>
    cargarCarrerasTabla(campoBuscarCarreras ? campoBuscarCarreras.value.trim() : "");
  } catch (error) {
    window.alert("No se pudo conectar con la API.");
  }
}

// ------------------------- Listado de carreras (tabla) -------------------------

async function cargarCarrerasTabla() {
  if (!cuerpoTablaCarreras) return;
  try {
    const buscar = campoBuscarCarreras ? campoBuscarCarreras.value.trim() : "";
    const estado = filtroCarreraEstado ? filtroCarreraEstado.value : "";

    const parametros = new URLSearchParams();
    if (buscar) parametros.append("buscar", buscar);
    if (estado === "true") parametros.append("solo_activas", "true");

    const query = parametros.toString() ? `?${parametros.toString()}` : "";
    const respuesta = await apiFetch(`${URL_BASE_API}/carreras${query}`);
    if (!respuesta.ok) throw new Error("carreras no disponible");
    let carreras = await respuesta.json();
    if (estado === "false") {
      carreras = carreras.filter((c) => !c.activo);
    }
    renderizarTablaCarreras(carreras);
  } catch (error) {
    cuerpoTablaCarreras.innerHTML = "";
    if (textoSinResultadosCarreras) {
      textoSinResultadosCarreras.textContent = "No se pudo cargar la lista de carreras.";
      textoSinResultadosCarreras.classList.remove("oculto");
    }
  }
}

function renderizarTablaCarreras(carreras) {
  if (!cuerpoTablaCarreras) return;
  cuerpoTablaCarreras.innerHTML = "";

  if (carreras.length === 0) {
    if (textoSinResultadosCarreras) {
      textoSinResultadosCarreras.textContent = "No se encontraron carreras con ese criterio.";
      textoSinResultadosCarreras.classList.remove("oculto");
    }
    return;
  }
  if (textoSinResultadosCarreras) {
    textoSinResultadosCarreras.classList.add("oculto");
  }

  carreras.forEach((carrera) => {
    const fila = document.createElement("tr");
    const estadoTexto = carrera.activo ? "Activa" : "Inactiva";
    const pastilla = carrera.activo
      ? `<span class="pastilla-estado pastilla-activo">${estadoTexto}</span>`
      : `<span class="pastilla-estado pastilla-neutral">${estadoTexto}</span>`;
    fila.innerHTML = `
      <td><strong>${carrera.codigo}</strong></td>
      <td>${carrera.nombre}</td>
      <td>${carrera.duracion_anios} año${carrera.duracion_anios > 1 ? "s" : ""}</td>
      <td>${pastilla}</td>
      <td class="acciones-fila">
        <button type="button" class="boton-icono" data-accion="editar" title="Editar carrera">Editar</button>
        <button type="button" class="boton-icono peligro" data-accion="eliminar" title="Eliminar carrera">Eliminar</button>
      </td>
    `;
    fila.querySelector('[data-accion="editar"]').addEventListener("click", () =>
      editarCarrera(carrera)
    );
    fila.querySelector('[data-accion="eliminar"]').addEventListener("click", () =>
      eliminarCarrera(carrera)
    );
    cuerpoTablaCarreras.appendChild(fila);
  });
}

campoBuscarCarreras?.addEventListener("input", () => {
  clearTimeout(temporizadorBusquedaCarreras);
  temporizadorBusquedaCarreras = setTimeout(() => {
    cargarCarrerasTabla();
  }, 300);
});

filtroCarreraEstado?.addEventListener("change", () => {
  cargarCarrerasTabla();
});

botonLimpiarFiltrosCarreras?.addEventListener("click", () => {
  if (campoBuscarCarreras) campoBuscarCarreras.value = "";
  if (filtroCarreraEstado) filtroCarreraEstado.value = "";
  cargarCarrerasTabla();
});

// ------------------------- Funciones de Modales y Menú Móvil -------------------------

// Control de apertura y cierre del menú móvil lateral
botonMenuMovil?.addEventListener("click", () => {
  if (!sidebar) return;
  sidebar.classList.toggle("abierta");
  overlaySidebar?.classList.toggle("oculto");
});

overlaySidebar?.addEventListener("click", () => {
  sidebar?.classList.remove("abierta");
  overlaySidebar.classList.add("oculto");
});

// Modal de Matrículas del Estudiante
async function abrirModalMatriculasEstudiante(estudiante) {
  if (!modalMatriculasEstudiante) return;
  tituloModalEstudiante.textContent = `${estudiante.nombres} ${estudiante.apellidos}`;
  subtituloModalEstudiante.textContent = `Cuenta: ${estudiante.cuenta} · Carrera: ${estudiante.carrera_nombre} · Estado: ${estudiante.estado}`;

  cuerpoTablaMatriculasEstudiante.innerHTML = `
    <tr><td colspan="7" style="text-align: center; padding: 22px; color: var(--tinta-secundaria);">
      Cargando asignaturas matriculadas...
    </td></tr>
  `;
  mensajeVacioMatriculas.classList.add("oculto");
  totalAsignaturasEstudiante.textContent = "—";
  totalUvEstudiante.textContent = "—";
  modalMatriculasEstudiante.classList.remove("oculto");

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/estudiantes/${estudiante.id}/matriculas`);
    if (!respuesta.ok) throw new Error("No se pudieron cargar las matrículas");
    const matriculas = await respuesta.json();
    renderizarMatriculasEstudianteModal(matriculas);
  } catch (err) {
    cuerpoTablaMatriculasEstudiante.innerHTML = `
      <tr><td colspan="7" style="text-align: center; color: var(--estado-critico); padding: 18px;">
        No se pudo consultar el historial de matrículas del estudiante.
      </td></tr>
    `;
  }
}

function renderizarMatriculasEstudianteModal(matriculas) {
  cuerpoTablaMatriculasEstudiante.innerHTML = "";
  if (!matriculas || matriculas.length === 0) {
    mensajeVacioMatriculas.classList.remove("oculto");
    totalAsignaturasEstudiante.textContent = "0";
    totalUvEstudiante.textContent = "0";
    return;
  }

  mensajeVacioMatriculas.classList.add("oculto");
  totalAsignaturasEstudiante.textContent = matriculas.length;
  const totalUVs = matriculas.reduce((suma, m) => suma + (m.unidades_valorativas || 0), 0);
  totalUvEstudiante.textContent = totalUVs;

  matriculas.forEach((m) => {
    const fila = document.createElement("tr");
    const nota = m.nota_final !== null && m.nota_final !== undefined ? `${m.nota_final}%` : "—";
    fila.innerHTML = `
      <td>
        <strong>${m.asignatura_codigo}</strong> — ${m.asignatura_nombre}
        <small style="display:block; color:var(--tinta-tenue)">${m.unidades_valorativas} UV</small>
      </td>
      <td><strong>${m.seccion_codigo}</strong></td>
      <td>${m.periodo}</td>
      <td>${m.docente || "No asignado"}</td>
      <td>${m.dias} · ${m.horario}</td>
      <td><strong>${nota}</strong></td>
      <td>${pastillaEstadoMatricula(m.estado)}</td>
    `;
    cuerpoTablaMatriculasEstudiante.appendChild(fila);
  });
}

function pastillaEstadoMatricula(estado) {
  if (estado === "APROBADA") {
    return `<span class="pastilla-estado pastilla-activo">Aprobada</span>`;
  }
  if (estado === "REPROBADA" || estado === "CANCELADA") {
    return `<span class="pastilla-estado" style="color:var(--estado-critico); background:var(--estado-critico-fondo);">${estado}</span>`;
  }
  return `<span class="pastilla-estado pastilla-activo" style="color:var(--acento); background:var(--acento-suave);">Matriculada</span>`;
}

function cerrarModalMatriculasEstudiante() {
  modalMatriculasEstudiante?.classList.add("oculto");
}

botonCerrarModalEstudiante?.addEventListener("click", cerrarModalMatriculasEstudiante);
botonCerrarModalEstudiantePie?.addEventListener("click", cerrarModalMatriculasEstudiante);

// Modal de Clases Asignadas al Docente
async function abrirModalClasesDocente(docente) {
  if (!modalClasesDocente) return;
  tituloModalDocente.textContent = `${docente.nombres} ${docente.apellidos}`;
  subtituloModalDocente.textContent = `Nº Empleado: ${docente.numero_empleado} · Especialidad: ${docente.especialidad} · Estado: ${docente.estado}`;

  cuerpoTablaClasesDocente.innerHTML = `
    <tr><td colspan="7" style="text-align: center; padding: 22px; color: var(--tinta-secundaria);">
      Cargando clases asignadas...
    </td></tr>
  `;
  mensajeVacioClasesDocente.classList.add("oculto");
  totalClasesDocente.textContent = "—";
  totalAlumnosDocente.textContent = "—";
  modalClasesDocente.classList.remove("oculto");

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/docentes/${docente.id}/secciones`);
    if (!respuesta.ok) throw new Error("No se pudieron cargar las clases");
    const secciones = await respuesta.json();
    renderizarClasesDocenteModal(secciones);
  } catch (err) {
    cuerpoTablaClasesDocente.innerHTML = `
      <tr><td colspan="7" style="text-align: center; color: var(--estado-critico); padding: 18px;">
        No se pudieron consultar las clases asignadas al docente.
      </td></tr>
    `;
  }
}

function renderizarClasesDocenteModal(secciones) {
  cuerpoTablaClasesDocente.innerHTML = "";
  if (!secciones || secciones.length === 0) {
    mensajeVacioClasesDocente.classList.remove("oculto");
    totalClasesDocente.textContent = "0";
    totalAlumnosDocente.textContent = "0";
    return;
  }

  mensajeVacioClasesDocente.classList.add("oculto");
  totalClasesDocente.textContent = secciones.length;
  const totalAlumnos = secciones.reduce((suma, s) => suma + (s.matriculados || 0), 0);
  totalAlumnosDocente.textContent = totalAlumnos;

  secciones.forEach((s) => {
    const fila = document.createElement("tr");
    const cupoInfo = `<strong>${s.matriculados}</strong> / ${s.cupo_maximo} <small style="display:block; color:var(--tinta-tenue)">(${s.cupos_disponibles} disp.)</small>`;
    fila.innerHTML = `
      <td>
        <strong>${s.asignatura_codigo}</strong> — ${s.asignatura_nombre}
        <small style="display:block; color:var(--tinta-tenue)">${s.unidades_valorativas} UV</small>
      </td>
      <td><strong>${s.seccion_codigo}</strong></td>
      <td>${s.periodo}</td>
      <td>${s.dias} · ${s.horario}</td>
      <td>${s.aula_codigo || "Virtual / Sin aula"}</td>
      <td>${cupoInfo}</td>
      <td>${pastillaEstadoSeccion(s.estado)}</td>
    `;
    cuerpoTablaClasesDocente.appendChild(fila);
  });
}

function pastillaEstadoSeccion(estado) {
  if (estado === "ABIERTA") {
    return `<span class="pastilla-estado pastilla-activo">Abierta</span>`;
  }
  if (estado === "CERRADA") {
    return `<span class="pastilla-estado pastilla-neutral">Cerrada</span>`;
  }
  return `<span class="pastilla-estado pastilla-neutral">${estado}</span>`;
}

function cerrarModalClasesDocente() {
  modalClasesDocente?.classList.add("oculto");
}

botonCerrarModalDocente?.addEventListener("click", cerrarModalClasesDocente);
botonCerrarModalDocentePie?.addEventListener("click", cerrarModalClasesDocente);

// Cierre de modales al presionar la tecla Escape o pulsar en el backdrop oscuro
window.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    cerrarModalMatriculasEstudiante();
    cerrarModalClasesDocente();
  }
});

[modalMatriculasEstudiante, modalClasesDocente].forEach((modal) => {
  modal?.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      modal.classList.add("oculto");
    }
  });
});

// ==================== MÓDULO DE MATRÍCULAS ====================

let cacheEstudiantesMatricula = [];
let cacheSeccionesMatricula = [];
let cacheAsignaturasMatricula = [];
let cachePeriodosMatricula = [];
let temporizadorBusquedaMatriculas = null;

async function cargarModuloMatriculas() {
  await Promise.all([
    cargarPeriodosMatricula(),
    cargarEstudiantesMatricula(),
    cargarAsignaturasMatricula(),
    cargarSeccionesMatricula(),
  ]);
  actualizarSeccionesParaEstudiante();
  cargarMatriculas();
}

async function cargarPeriodosMatricula() {
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/periodos`);
    if (!respuesta.ok) return;
    cachePeriodosMatricula = await respuesta.json();

    if (selectMatriculaPeriodo) {
      selectMatriculaPeriodo.innerHTML = "";
      cachePeriodosMatricula.forEach((p) => {
        const opcion = document.createElement("option");
        opcion.value = p.id;
        opcion.textContent = `Período ${p.nombre}${p.activo ? " (Activo)" : ""}`;
        if (p.activo) opcion.selected = true;
        selectMatriculaPeriodo.appendChild(opcion);
      });
    }

    if (filtroMatriculaPeriodo) {
      filtroMatriculaPeriodo.innerHTML = '<option value="">Todos los períodos</option>';
      cachePeriodosMatricula.forEach((p) => {
        const opcion = document.createElement("option");
        opcion.value = p.id;
        opcion.textContent = `Período ${p.nombre}${p.activo ? " (Activo)" : ""}`;
        filtroMatriculaPeriodo.appendChild(opcion);
      });
    }
  } catch (error) {
    console.error("Error al cargar períodos:", error);
  }
}

async function cargarEstudiantesMatricula() {
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/estudiantes?estado=ACTIVO&limite=100`);
    if (!respuesta.ok) return;
    cacheEstudiantesMatricula = await respuesta.json();

    if (selectMatriculaEstudiante) {
      selectMatriculaEstudiante.innerHTML = '<option value="">Seleccione un estudiante activo...</option>';
      cacheEstudiantesMatricula.forEach((e) => {
        const opcion = document.createElement("option");
        opcion.value = e.id;
        opcion.dataset.carrera = e.carrera_id;
        opcion.dataset.carreraNombre = e.carrera_nombre || e.carrera_codigo;
        opcion.textContent = `${e.cuenta} — ${e.nombres} ${e.apellidos} (${e.carrera_codigo})`;
        selectMatriculaEstudiante.appendChild(opcion);
      });
    }
  } catch (error) {
    console.error("Error al cargar estudiantes para matrícula:", error);
  }
}

async function cargarAsignaturasMatricula() {
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/asignaturas`);
    if (respuesta.ok) {
      cacheAsignaturasMatricula = await respuesta.json();
    }
  } catch (error) {
    console.error("Error al cargar asignaturas:", error);
  }
}

async function cargarSeccionesMatricula() {
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/secciones`);
    if (respuesta.ok) {
      cacheSeccionesMatricula = await respuesta.json();
    }
  } catch (error) {
    console.error("Error al cargar secciones para matrícula:", error);
  }
}

function actualizarSeccionesParaEstudiante() {
  if (!selectMatriculaSeccion) return;
  const estudianteId = selectMatriculaEstudiante?.value;
  const periodoId = Number(selectMatriculaPeriodo?.value) || null;

  if (!estudianteId) {
    selectMatriculaSeccion.innerHTML = '<option value="">Primero seleccione un estudiante...</option>';
    selectMatriculaSeccion.disabled = true;
    ocultarPreviewSeccion();
    return;
  }

  const estudianteOpcion = selectMatriculaEstudiante.selectedOptions[0];
  const carreraId = estudianteOpcion ? Number(estudianteOpcion.dataset.carrera) : null;

  // Filtrar asignaturas pertenecientes a la carrera del estudiante
  const asignaturasCarreraIds = new Set(
    cacheAsignaturasMatricula
      .filter((a) => !carreraId || a.carrera_id === carreraId)
      .map((a) => a.id)
  );

  // Filtrar secciones abiertas para el periodo seleccionado y la carrera del estudiante
  const seccionesDisponibles = cacheSeccionesMatricula.filter((s) => {
    const periodoCoincide = !periodoId || s.periodo_id === periodoId;
    const abierta = s.estado === "ABIERTA";
    const esDeCarrera = asignaturasCarreraIds.size === 0 || asignaturasCarreraIds.has(s.asignatura_id);
    return periodoCoincide && abierta && esDeCarrera;
  });

  selectMatriculaSeccion.disabled = false;
  if (seccionesDisponibles.length === 0) {
    selectMatriculaSeccion.innerHTML = '<option value="">No hay secciones abiertas para este estudiante en este período</option>';
    ocultarPreviewSeccion();
    return;
  }

  selectMatriculaSeccion.innerHTML = '<option value="">Seleccione una sección...</option>';
  seccionesDisponibles.forEach((s) => {
    const opcion = document.createElement("option");
    opcion.value = s.id;
    const cuposTexto = s.cupos_disponibles <= 0 ? "SIN CUPOS" : `${s.cupos_disponibles} cupos disp.`;
    const requisitoTexto = s.requisito_codigo ? ` | Req: ${s.requisito_codigo}` : "";
    opcion.textContent = `[${s.codigo}] ${s.asignatura_codigo} - ${s.asignatura_nombre} | ${s.dias} ${s.hora_inicio}-${s.hora_fin} (${cuposTexto})${requisitoTexto}`;
    selectMatriculaSeccion.appendChild(opcion);
  });

  ocultarPreviewSeccion();
}

function actualizarPreviewSeccion() {
  const seccionId = Number(selectMatriculaSeccion?.value);
  if (!seccionId) {
    ocultarPreviewSeccion();
    return;
  }

  const seccion = cacheSeccionesMatricula.find((s) => s.id === seccionId);
  if (!seccion) {
    ocultarPreviewSeccion();
    return;
  }

  tarjetaSeccionPreview?.classList.remove("oculto");
  if (previewAsignatura) {
    previewAsignatura.textContent = `${seccion.asignatura_codigo} — ${seccion.asignatura_nombre}`;
  }
  if (previewHorario) {
    previewHorario.textContent = `${seccion.dias} de ${seccion.hora_inicio} a ${seccion.hora_fin}`;
  }
  if (previewAulaDocente) {
    previewAulaDocente.textContent = `Aula: ${seccion.aula_codigo || "Sin asignar"} | Docente: ${seccion.docente_nombre}`;
  }
  if (previewCupos) {
    if (seccion.cupos_disponibles > 0) {
      previewCupos.className = "pastilla-estado pastilla-activo";
      previewCupos.textContent = `${seccion.cupos_disponibles} de ${seccion.cupo_maximo} cupos disponibles`;
      if (botonGuardarMatricula) botonGuardarMatricula.disabled = false;
    } else {
      previewCupos.className = "pastilla-estado pastilla-neutral";
      previewCupos.style.color = "var(--estado-critico)";
      previewCupos.style.backgroundColor = "var(--estado-critico-fondo)";
      previewCupos.textContent = `Sección LLENA (0 de ${seccion.cupo_maximo} cupos)`;
      if (botonGuardarMatricula) botonGuardarMatricula.disabled = true;
    }
  }

  // Mostrar requisito previo si existe
  if (previewRequisitoContainer && previewRequisito) {
    if (seccion.requisito_codigo) {
      previewRequisito.textContent = `Debe tener aprobada: ${seccion.requisito_codigo} — ${seccion.requisito_nombre || ""}`;
      previewRequisitoContainer.classList.remove("oculto");
    } else {
      previewRequisitoContainer.classList.add("oculto");
    }
  }
}

function ocultarPreviewSeccion() {
  tarjetaSeccionPreview?.classList.add("oculto");
  if (botonGuardarMatricula) botonGuardarMatricula.disabled = false;
}

async function cargarMatriculas() {
  if (!cuerpoTablaMatriculas) return;
  const buscar = campoBuscarMatriculas?.value.trim() || "";
  const periodoId = filtroMatriculaPeriodo?.value || "";
  const estado = filtroMatriculaEstado?.value || "";

  const params = new URLSearchParams();
  if (buscar) params.append("buscar", buscar);
  if (periodoId) params.append("periodo_id", periodoId);
  if (estado) params.append("estado", estado);

  cuerpoTablaMatriculas.innerHTML = `
    <tr>
      <td colspan="9" style="text-align: center; padding: 24px;">
        Cargando matrículas...
      </td>
    </tr>
  `;
  textoSinResultadosMatriculas?.classList.add("oculto");

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/matriculas?${params.toString()}`);
    if (!respuesta.ok) {
      cuerpoTablaMatriculas.innerHTML = `
        <tr>
          <td colspan="9" style="text-align: center; color: var(--estado-critico); padding: 20px;">
            Error al consultar las matrículas.
          </td>
        </tr>
      `;
      return;
    }

    const matriculas = await respuesta.json();
    renderizarTablaMatriculas(matriculas);
  } catch (error) {
    cuerpoTablaMatriculas.innerHTML = `
      <tr>
        <td colspan="9" style="text-align: center; color: var(--estado-critico); padding: 20px;">
          No se pudo conectar con el servidor.
        </td>
      </tr>
    `;
  }
}

function renderizarTablaMatriculas(matriculas) {
  cuerpoTablaMatriculas.innerHTML = "";

  // Actualizar conteos
  const total = matriculas.length;
  const activas = matriculas.filter((m) => m.estado === "MATRICULADA").length;
  const canceladas = matriculas.filter((m) => m.estado === "CANCELADA").length;
  const aprobadas = matriculas.filter((m) => m.estado === "APROBADA").length;

  if (contadorTotalMatriculas) contadorTotalMatriculas.textContent = `Total: ${total}`;
  if (contadorActivasMatriculas) contadorActivasMatriculas.textContent = `Activas: ${activas}`;
  if (contadorCanceladasMatriculas) contadorCanceladasMatriculas.textContent = `Canceladas: ${canceladas}`;
  if (contadorAprobadasMatriculas) contadorAprobadasMatriculas.textContent = `Aprobadas: ${aprobadas}`;

  if (!matriculas || matriculas.length === 0) {
    textoSinResultadosMatriculas?.classList.remove("oculto");
    return;
  }
  textoSinResultadosMatriculas?.classList.add("oculto");

  const esAdmin = usuarioActual?.rol === "ADMIN";

  matriculas.forEach((m) => {
    const fila = document.createElement("tr");
    const fecha = m.fecha_matricula ? m.fecha_matricula.substring(0, 10) : "—";
    const horario = m.horario ? `${m.dias || ""} ${m.horario}` : "—";
    const aula = m.aula_codigo ? `Aula ${m.aula_codigo}` : "Sin aula";

    let accionesHtml = '<div class="acciones-fila">';
    if (m.estado === "MATRICULADA") {
      accionesHtml += `
        <button type="button" class="boton-icono peligro" data-accion="cancelar-matricula" data-id="${m.id}" title="Cancelar matrícula y liberar cupo">
          🚫 Cancelar
        </button>
      `;
    }
    if (esAdmin) {
      accionesHtml += `
        <button type="button" class="boton-icono peligro" data-accion="eliminar-matricula" data-id="${m.id}" title="Eliminar registro">
          🗑️
        </button>
      `;
    }
    accionesHtml += "</div>";

    fila.innerHTML = `
      <td>
        <strong>${m.estudiante_nombre}</strong>
        <small class="etiqueta" style="display:block; margin:2px 0 0 0;">${m.estudiante_cuenta}</small>
      </td>
      <td>
        <strong>${m.asignatura_codigo}</strong> - ${m.asignatura_nombre}
        <small style="display:block; color:var(--tinta-tenue);">${m.unidades_valorativas ? `${m.unidades_valorativas} UV` : ""}</small>
      </td>
      <td><span class="chip-usuario" style="font-size:12px; padding:2px 8px;">Secc. ${m.seccion_codigo}</span></td>
      <td>${m.periodo_nombre}</td>
      <td>
        ${horario}
        <small style="display:block; color:var(--tinta-tenue);">${aula}</small>
      </td>
      <td>${m.docente_nombre || "—"}</td>
      <td><small>${fecha}</small></td>
      <td>${pastillaEstadoMatricula(m.estado)}</td>
      <td>${accionesHtml}</td>
    `;

    // Eventos de acciones
    const botonCancelar = fila.querySelector('[data-accion="cancelar-matricula"]');
    if (botonCancelar) {
      botonCancelar.addEventListener("click", () => cancelarMatriculaDesdeTabla(m.id, m.estudiante_nombre, m.asignatura_codigo));
    }

    const botonEliminar = fila.querySelector('[data-accion="eliminar-matricula"]');
    if (botonEliminar) {
      botonEliminar.addEventListener("click", () => eliminarMatriculaDesdeTabla(m.id, m.estudiante_nombre, m.asignatura_codigo));
    }

    cuerpoTablaMatriculas.appendChild(fila);
  });
}

async function cancelarMatriculaDesdeTabla(matriculaId, nombreEstudiante, asignaturaCodigo) {
  const confirmacion = confirm(
    `¿Desea cancelar la matrícula de ${nombreEstudiante} en ${asignaturaCodigo}?\nEl cupo quedará disponible nuevamente.`
  );
  if (!confirmacion) return;

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/matriculas/${matriculaId}/cancelar`, {
      method: "PATCH",
    });

    if (!respuesta.ok) {
      const error = await respuesta.json().catch(() => null);
      alert(extraerMensajeError(error, "No se pudo cancelar la matrícula."));
      return;
    }

    // Refrescar datos
    await cargarSeccionesMatricula();
    actualizarSeccionesParaEstudiante();
    cargarMatriculas();
    cargarDashboard();
  } catch (error) {
    alert("Error de conexión al intentar cancelar la matrícula.");
  }
}

async function eliminarMatriculaDesdeTabla(matriculaId, nombreEstudiante, asignaturaCodigo) {
  const confirmacion = confirm(
    `⚠️ ATENCIÓN (Rol ADMIN):\n¿Está seguro de eliminar definitivamente la matrícula #${matriculaId} (${nombreEstudiante} - ${asignaturaCodigo})?\nEsta acción es irreversible.`
  );
  if (!confirmacion) return;

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/matriculas/${matriculaId}`, {
      method: "DELETE",
    });

    if (!respuesta.ok) {
      const error = await respuesta.json().catch(() => null);
      alert(extraerMensajeError(error, "No se pudo eliminar la matrícula."));
      return;
    }

    // Refrescar
    await cargarSeccionesMatricula();
    actualizarSeccionesParaEstudiante();
    cargarMatriculas();
    cargarDashboard();
  } catch (error) {
    alert("Error de conexión al intentar eliminar la matrícula.");
  }
}

// Event Listeners del módulo de matrículas
formularioMatricula?.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mensajeFormularioMatricula.textContent = "";
  mensajeFormularioMatricula.className = "mensaje-error";

  const estudianteId = Number(selectMatriculaEstudiante?.value);
  const seccionId = Number(selectMatriculaSeccion?.value);

  if (!estudianteId || !seccionId) {
    mensajeFormularioMatricula.textContent = "Por favor seleccione un estudiante y una sección válida.";
    return;
  }

  botonGuardarMatricula.disabled = true;
  botonGuardarMatricula.textContent = "Matriculando...";

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/matriculas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estudiante_id: estudianteId, seccion_id: seccionId }),
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      mensajeFormularioMatricula.textContent = extraerMensajeError(
        detalle,
        "No se pudo completar la matrícula. Verifique los requisitos y cupos."
      );
      return;
    }

    mensajeFormularioMatricula.textContent = "¡Estudiante matriculado exitosamente!";
    mensajeFormularioMatricula.className = "mensaje-exito";

    // Refrescar datos y listas
    await cargarSeccionesMatricula();
    actualizarSeccionesParaEstudiante();
    cargarMatriculas();
    cargarDashboard();
  } catch (error) {
    mensajeFormularioMatricula.textContent = "Error de red al intentar matricular.";
  } finally {
    botonGuardarMatricula.disabled = false;
    botonGuardarMatricula.textContent = "Matricular estudiante";
  }
});

botonLimpiarMatricula?.addEventListener("click", () => {
  if (formularioMatricula) formularioMatricula.reset();
  ocultarPreviewSeccion();
  if (mensajeFormularioMatricula) {
    mensajeFormularioMatricula.textContent = "";
    mensajeFormularioMatricula.className = "mensaje-error";
  }
  actualizarSeccionesParaEstudiante();
});

selectMatriculaEstudiante?.addEventListener("change", () => {
  actualizarSeccionesParaEstudiante();
});

selectMatriculaPeriodo?.addEventListener("change", () => {
  actualizarSeccionesParaEstudiante();
});

selectMatriculaSeccion?.addEventListener("change", () => {
  actualizarPreviewSeccion();
});

campoBuscarMatriculas?.addEventListener("input", () => {
  clearTimeout(temporizadorBusquedaMatriculas);
  temporizadorBusquedaMatriculas = setTimeout(() => {
    cargarMatriculas();
  }, 300);
});

filtroMatriculaPeriodo?.addEventListener("change", () => {
  cargarMatriculas();
});

filtroMatriculaEstado?.addEventListener("change", () => {
  cargarMatriculas();
});

botonLimpiarFiltrosMatriculas?.addEventListener("click", () => {
  if (campoBuscarMatriculas) campoBuscarMatriculas.value = "";
  if (filtroMatriculaPeriodo) filtroMatriculaPeriodo.value = "";
  if (filtroMatriculaEstado) filtroMatriculaEstado.value = "";
  cargarMatriculas();
});

// ==================== MÓDULO DE SECCIONES ====================

async function cargarModuloSecciones() {
  await Promise.all([
    cargarPeriodosSeccionForm(),
    cargarAsignaturasSeccionForm(),
    cargarDocentesSeccionForm(),
    cargarAulasSeccionForm(),
  ]);
  await cargarSeccionesTabla();
}

async function cargarPeriodosSeccionForm() {
  if (!selectSeccionPeriodo && !filtroSeccionesPeriodo) return;
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/periodos`);
    if (!respuesta.ok) return;
    cacheSeccionesPeriodos = await respuesta.json();

    if (selectSeccionPeriodo) {
      const valorPrevio = selectSeccionPeriodo.value;
      selectSeccionPeriodo.innerHTML = '<option value="">Seleccione un período...</option>';
      cacheSeccionesPeriodos.forEach((p) => {
        const opcion = document.createElement("option");
        opcion.value = p.id;
        opcion.textContent = `${p.anio}-${p.numero} (${p.estado})`;
        if (!valorPrevio && (p.estado === "EN_CURSO" || p.activo)) {
          opcion.selected = true;
        }
        selectSeccionPeriodo.appendChild(opcion);
      });
      if (valorPrevio) selectSeccionPeriodo.value = valorPrevio;
    }

    if (filtroSeccionesPeriodo) {
      const valorPrevio = filtroSeccionesPeriodo.value;
      filtroSeccionesPeriodo.innerHTML = '<option value="">Todos los períodos</option>';
      cacheSeccionesPeriodos.forEach((p) => {
        const opcion = document.createElement("option");
        opcion.value = p.id;
        opcion.textContent = `${p.anio}-${p.numero}`;
        filtroSeccionesPeriodo.appendChild(opcion);
      });
      if (valorPrevio) filtroSeccionesPeriodo.value = valorPrevio;
    }
  } catch (error) {
    console.error("Error al cargar períodos para secciones:", error);
  }
}

async function cargarAsignaturasSeccionForm() {
  if (!selectSeccionAsignatura && !filtroSeccionesAsignatura) return;
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/asignaturas`);
    if (!respuesta.ok) return;
    cacheSeccionesAsignaturas = await respuesta.json();

    if (selectSeccionAsignatura) {
      const valorPrevio = selectSeccionAsignatura.value;
      selectSeccionAsignatura.innerHTML = '<option value="">Seleccione una asignatura...</option>';
      cacheSeccionesAsignaturas
        .filter((a) => a.activo)
        .forEach((a) => {
          const opcion = document.createElement("option");
          opcion.value = a.id;
          const req = a.requisito_id ? ` (Req: Asig #${a.requisito_id})` : "";
          opcion.textContent = `${a.codigo} — ${a.nombre} (${a.unidades_valorativas} UV)${req}`;
          selectSeccionAsignatura.appendChild(opcion);
        });
      if (valorPrevio) selectSeccionAsignatura.value = valorPrevio;
    }

    if (filtroSeccionesAsignatura) {
      const valorPrevio = filtroSeccionesAsignatura.value;
      filtroSeccionesAsignatura.innerHTML = '<option value="">Todas las asignaturas</option>';
      cacheSeccionesAsignaturas.forEach((a) => {
        const opcion = document.createElement("option");
        opcion.value = a.id;
        opcion.textContent = `${a.codigo} — ${a.nombre}`;
        filtroSeccionesAsignatura.appendChild(opcion);
      });
      if (valorPrevio) filtroSeccionesAsignatura.value = valorPrevio;
    }
  } catch (error) {
    console.error("Error al cargar asignaturas para secciones:", error);
  }
}

async function cargarDocentesSeccionForm() {
  if (!selectSeccionDocente) return;
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/docentes`);
    if (!respuesta.ok) return;
    cacheSeccionesDocentes = await respuesta.json();

    const valorPrevio = selectSeccionDocente.value;
    selectSeccionDocente.innerHTML = '<option value="">Seleccione un docente...</option>';
    cacheSeccionesDocentes
      .filter((d) => d.estado === "ACTIVO")
      .forEach((d) => {
        const opcion = document.createElement("option");
        opcion.value = d.id;
        opcion.textContent = `${d.nombres} ${d.apellidos} (${d.especialidad || "Docente"})`;
        selectSeccionDocente.appendChild(opcion);
      });
    if (valorPrevio) selectSeccionDocente.value = valorPrevio;
  } catch (error) {
    console.error("Error al cargar docentes para secciones:", error);
  }
}

async function cargarAulasSeccionForm() {
  if (!selectSeccionAula) return;
  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/aulas?solo_activas=true`);
    if (!respuesta.ok) return;
    cacheSeccionesAulas = await respuesta.json();

    const valorPrevio = selectSeccionAula.value;
    selectSeccionAula.innerHTML = '<option value="">Sin aula asignada (opcional)</option>';
    cacheSeccionesAulas.forEach((au) => {
      const opcion = document.createElement("option");
      opcion.value = au.id;
      opcion.textContent = `${au.codigo} — Edificio ${au.edificio} (Capacidad: ${au.capacidad})`;
      selectSeccionAula.appendChild(opcion);
    });
    if (valorPrevio) selectSeccionAula.value = valorPrevio;
  } catch (error) {
    console.error("Error al cargar aulas para secciones:", error);
  }
}

async function cargarSeccionesTabla() {
  if (!cuerpoTablaSecciones) return;
  const buscar = campoBuscarSecciones?.value.trim() || "";
  const periodoId = filtroSeccionesPeriodo?.value || "";
  const asignaturaId = filtroSeccionesAsignatura?.value || "";
  const estado = filtroSeccionesEstado?.value || "";

  const params = new URLSearchParams();
  if (buscar) params.append("buscar", buscar);
  if (periodoId) params.append("periodo_id", periodoId);
  if (asignaturaId) params.append("asignatura_id", asignaturaId);
  if (estado) params.append("estado", estado);

  cuerpoTablaSecciones.innerHTML = `
    <tr>
      <td colspan="9" style="text-align: center; padding: 24px; color: var(--tinta-secundaria);">
        Cargando secciones académicas...
      </td>
    </tr>
  `;

  try {
    const url = `${URL_BASE_API}/secciones${params.toString() ? `?${params.toString()}` : ""}`;
    const respuesta = await apiFetch(url);
    if (!respuesta.ok) {
      cuerpoTablaSecciones.innerHTML = `
        <tr>
          <td colspan="9" style="text-align: center; color: var(--estado-critico); padding: 20px;">
            No se pudieron obtener las secciones.
          </td>
        </tr>
      `;
      return;
    }

    cacheSeccionesLista = await respuesta.json();
    renderizarTablaSecciones(cacheSeccionesLista);
  } catch (error) {
    console.error("Error al consultar secciones:", error);
    cuerpoTablaSecciones.innerHTML = `
      <tr>
        <td colspan="9" style="text-align: center; color: var(--estado-critico); padding: 20px;">
          Error al conectar con la API de secciones.
        </td>
      </tr>
    `;
  }
}

function renderizarTablaSecciones(secciones) {
  if (!cuerpoTablaSecciones) return;
  cuerpoTablaSecciones.innerHTML = "";

  if (secciones.length === 0) {
    textoSinResultadosSecciones?.classList.remove("oculto");
    return;
  }
  textoSinResultadosSecciones?.classList.add("oculto");

  const esAdmin = usuarioActual?.rol === "ADMIN";

  secciones.forEach((sec) => {
    const fila = document.createElement("tr");

    // Pastilla de cupos
    let cuposHtml = "";
    if (sec.cupos_disponibles <= 0) {
      cuposHtml = `<span class="pastilla-estado pastilla-neutral" style="color: var(--estado-critico); background: var(--estado-critico-fondo); font-weight: 600;">Lleno (${sec.matriculados}/${sec.cupo_maximo})</span>`;
    } else {
      cuposHtml = `<span class="pastilla-estado pastilla-activo">${sec.cupos_disponibles} disp. (${sec.matriculados}/${sec.cupo_maximo})</span>`;
    }

    // Pastilla de estado
    let estadoHtml = "";
    if (sec.estado === "ABIERTA") {
      estadoHtml = `<span class="pastilla-estado pastilla-activo">Abierta</span>`;
    } else if (sec.estado === "CERRADA") {
      estadoHtml = `<span class="pastilla-estado pastilla-neutral" style="color: var(--estado-alerta, #856404); background: var(--estado-alerta-fondo, #fff3cd);">Cerrada</span>`;
    } else {
      estadoHtml = `<span class="pastilla-estado pastilla-neutral">Finalizada</span>`;
    }

    // Requisito badge si tiene
    const reqBadge = sec.requisito_codigo
      ? `<br><small class="pastilla-estado pastilla-neutral" style="font-size: 11px; margin-top: 3px;" title="Requisito: ${sec.requisito_nombre || sec.requisito_codigo}">Req: ${sec.requisito_codigo}</small>`
      : "";

    fila.innerHTML = `
      <td><strong>${sec.periodo_nombre}</strong></td>
      <td><span class="pastilla-estado pastilla-neutral" style="font-weight: 700;">${sec.codigo}</span></td>
      <td>
        <strong>${sec.asignatura_codigo}</strong> — ${sec.asignatura_nombre}
        ${reqBadge}
      </td>
      <td>${sec.docente_nombre}</td>
      <td>
        <span style="font-weight: 600;">${sec.dias}</span>
        <br><small style="color: var(--tinta-secundaria); font-weight: 500;">${sec.hora_inicio} - ${sec.hora_fin}</small>
      </td>
      <td>${sec.aula_codigo ? `Aula ${sec.aula_codigo}` : '<span style="color: var(--tinta-tenue);">Sin asignar</span>'}</td>
      <td>${cuposHtml}</td>
      <td>${estadoHtml}</td>
      <td class="acciones-fila">
        <button type="button" class="boton-secundario boton-chico boton-lista-seccion" title="Ver alumnos matriculados">Alumnos</button>
        ${
          esAdmin
            ? `<button type="button" class="boton-secundario boton-chico boton-editar-seccion" title="Editar sección">Editar</button>
               <button type="button" class="boton-peligro boton-chico boton-eliminar-seccion" title="Eliminar sección">Eliminar</button>`
            : ""
        }
      </td>
    `;

    fila.querySelector(".boton-lista-seccion")?.addEventListener("click", () => {
      abrirModalListaSeccion(sec);
    });

    if (esAdmin) {
      fila.querySelector(".boton-editar-seccion")?.addEventListener("click", () => {
        editarSeccion(sec);
      });
      fila.querySelector(".boton-eliminar-seccion")?.addEventListener("click", () => {
        eliminarSeccion(sec);
      });
    }

    cuerpoTablaSecciones.appendChild(fila);
  });
}

function editarSeccion(sec) {
  if (!formularioSeccion) return;
  campoSeccionFormId.value = sec.id;
  selectSeccionPeriodo.value = sec.periodo_id;
  selectSeccionAsignatura.value = sec.asignatura_id;
  selectSeccionDocente.value = sec.docente_id;
  selectSeccionAula.value = sec.aula_id || "";
  campoSeccionCodigo.value = sec.codigo;
  selectSeccionDias.value = sec.dias;
  campoSeccionHoraInicio.value = sec.hora_inicio;
  campoSeccionHoraFin.value = sec.hora_fin;
  campoSeccionCupoMaximo.value = sec.cupo_maximo;
  selectSeccionEstado.value = sec.estado;

  tituloFormularioSeccion.textContent = `Editar sección — [${sec.codigo}] ${sec.asignatura_codigo}`;
  botonGuardarSeccion.textContent = "Guardar cambios";
  botonCancelarSeccion?.classList.remove("oculto");
  mensajeFormularioSeccion.textContent = "";

  formularioSeccion.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelarEdicionSeccion() {
  formularioSeccion?.reset();
  if (campoSeccionFormId) campoSeccionFormId.value = "";
  if (tituloFormularioSeccion) tituloFormularioSeccion.textContent = "Nueva sección académica";
  if (botonGuardarSeccion) botonGuardarSeccion.textContent = "Guardar sección";
  if (botonCancelarSeccion) botonCancelarSeccion.classList.add("oculto");
  if (mensajeFormularioSeccion) mensajeFormularioSeccion.textContent = "";
  if (campoSeccionCupoMaximo) campoSeccionCupoMaximo.value = "30";
  if (campoSeccionHoraInicio) campoSeccionHoraInicio.value = "08:00";
  if (campoSeccionHoraFin) campoSeccionHoraFin.value = "09:00";
}

async function eliminarSeccion(sec) {
  const confirmacion = window.confirm(
    `¿Está seguro de eliminar la sección "${sec.codigo}" de "${sec.asignatura_codigo} - ${sec.asignatura_nombre}"?\nEsta acción no se puede deshacer.`
  );
  if (!confirmacion) return;

  try {
    const respuesta = await apiFetch(`${URL_BASE_API}/secciones/${sec.id}`, {
      method: "DELETE",
    });

    if (!respuesta.ok) {
      const errorJson = await respuesta.json().catch(() => null);
      alert(
        extraerMensajeError(
          errorJson,
          "No se pudo eliminar la sección. Es probable que tenga alumnos matriculados."
        )
      );
      return;
    }

    // Actualizar secciones en la tabla y en el módulo de matrícula
    await cargarSeccionesTabla();
    if (typeof cargarSeccionesMatricula === "function") {
      await cargarSeccionesMatricula();
    }
    cargarDashboard();
  } catch (error) {
    alert("Error de conexión al intentar eliminar la sección.");
  }
}

formularioSeccion?.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  mensajeFormularioSeccion.textContent = "";
  mensajeFormularioSeccion.className = "mensaje-error";

  const idEnEdicion = campoSeccionFormId?.value;
  const esEdicion = Boolean(idEnEdicion);

  const aulaIdVal = selectSeccionAula?.value;
  const datos = {
    codigo: campoSeccionCodigo.value.trim().toUpperCase(),
    asignatura_id: Number(selectSeccionAsignatura.value),
    docente_id: Number(selectSeccionDocente.value),
    periodo_id: Number(selectSeccionPeriodo.value),
    aula_id: aulaIdVal ? Number(aulaIdVal) : null,
    dias: selectSeccionDias.value.trim().toUpperCase(),
    hora_inicio: campoSeccionHoraInicio.value.trim(),
    hora_fin: campoSeccionHoraFin.value.trim(),
    cupo_maximo: Number(campoSeccionCupoMaximo.value),
    estado: selectSeccionEstado.value,
  };

  botonGuardarSeccion.disabled = true;
  botonGuardarSeccion.textContent = "Guardando...";

  try {
    const respuesta = await apiFetch(
      `${URL_BASE_API}/secciones${esEdicion ? `/${idEnEdicion}` : ""}`,
      {
        method: esEdicion ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      }
    );

    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(() => null);
      mensajeFormularioSeccion.textContent = extraerMensajeError(
        detalle,
        "No se pudo guardar la sección. Verifique que no haya choques de horario o aula."
      );
      return;
    }

    mensajeFormularioSeccion.textContent = esEdicion
      ? "Sección actualizada correctamente."
      : "Sección creada exitosamente.";
    mensajeFormularioSeccion.className = "mensaje-exito";

    cancelarEdicionSeccion();
    await cargarSeccionesTabla();
    if (typeof cargarSeccionesMatricula === "function") {
      await cargarSeccionesMatricula();
    }
    cargarDashboard();
  } catch (error) {
    mensajeFormularioSeccion.textContent = "Error de red al conectar con la API.";
  } finally {
    botonGuardarSeccion.disabled = false;
    botonGuardarSeccion.textContent = campoSeccionFormId?.value
      ? "Guardar cambios"
      : "Guardar sección";
  }
});

botonCancelarSeccion?.addEventListener("click", () => {
  cancelarEdicionSeccion();
});

campoBuscarSecciones?.addEventListener("input", () => {
  clearTimeout(temporizadorBusquedaSecciones);
  temporizadorBusquedaSecciones = setTimeout(() => {
    cargarSeccionesTabla();
  }, 300);
});

filtroSeccionesPeriodo?.addEventListener("change", () => {
  cargarSeccionesTabla();
});

filtroSeccionesAsignatura?.addEventListener("change", () => {
  cargarSeccionesTabla();
});

filtroSeccionesEstado?.addEventListener("change", () => {
  cargarSeccionesTabla();
});

botonLimpiarFiltrosSecciones?.addEventListener("click", () => {
  if (campoBuscarSecciones) campoBuscarSecciones.value = "";
  if (filtroSeccionesPeriodo) filtroSeccionesPeriodo.value = "";
  if (filtroSeccionesAsignatura) filtroSeccionesAsignatura.value = "";
  if (filtroSeccionesEstado) filtroSeccionesEstado.value = "";
  cargarSeccionesTabla();
});

// ------------------------- Inicio: Validar Sesión Existente -------------------------

async function verificarSesionExistente() {
  const token = obtenerToken();
  if (!token) return;

  try {
    const respuesta = await fetch(`${URL_BASE_API}/auth/yo`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (respuesta.ok) {
      const perfil = await respuesta.json();
      usuarioActual = { ...perfil, access_token: token };
      mostrarDashboard();
    } else {
      limpiarSesion();
    }
  } catch (error) {
    // Si la API aún no responde, se mantiene en la vista de login
  }
}

// Ejecutar verificación al cargar la página
verificarSesionExistente();


// =========================================================================
// ACCESOS RÁPIDOS DEL DASHBOARD
// =========================================================================
document.querySelectorAll("[data-ir]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const destino = btn.dataset.ir;
    const nav = document.querySelector(`.sidebar-nav .nav-item[data-seccion="${destino}"]`);
    if (nav) nav.click();
  });
});

// =========================================================================
// MODAL: LISTA DE ESTUDIANTES DE SECCIÓN
// =========================================================================
const modalListaSeccion = document.getElementById("modal-lista-seccion");
const cerrarListaSec1 = document.getElementById("boton-cerrar-modal-lista-seccion");
const cerrarListaSec2 = document.getElementById("boton-cerrar-modal-lista-seccion-pie");

function cerrarModalListaSeccion() {
  modalListaSeccion?.classList.add("oculto");
}

cerrarListaSec1?.addEventListener("click", cerrarModalListaSeccion);
cerrarListaSec2?.addEventListener("click", cerrarModalListaSeccion);
modalListaSeccion?.addEventListener("click", (e) => {
  if (e.target === modalListaSeccion) cerrarModalListaSeccion();
});

async function abrirModalListaSeccion(sec) {
  if (!modalListaSeccion) return;
  const subtitulo = document.getElementById("subtitulo-modal-lista-seccion");
  const tbody = document.getElementById("cuerpo-tabla-lista-seccion");
  const vacio = document.getElementById("mensaje-vacio-lista-seccion");

  subtitulo.textContent = `${sec.asignatura_codigo} · Sección ${sec.codigo} · Período ${sec.periodo_nombre}`;
  tbody.innerHTML = '<tr><td colspan="5">Cargando estudiantes...</td></tr>';
  vacio?.classList.add("oculto");
  modalListaSeccion.classList.remove("oculto");

  try {
    const resp = await apiFetch(`${URL_BASE_API}/reportes/lista-seccion/${sec.id}`);
    if (!resp.ok) throw new Error();
    const datos = await resp.json();

    document.getElementById("lista-sec-matriculados").textContent = datos.cantidad_matriculados;
    document.getElementById("lista-sec-cupos").textContent = datos.cupos_disponibles;

    tbody.innerHTML = "";
    if (!datos.estudiantes.length) {
      vacio?.classList.remove("oculto");
      return;
    }

    datos.estudiantes.forEach((est) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="mono"><strong>${est.cuenta}</strong></td>
        <td>${est.estudiante}</td>
        <td>${est.correo}</td>
        <td class="mono">${est.nota_final !== null && est.nota_final !== undefined ? Number(est.nota_final).toFixed(2) : "—"}</td>
        <td>${pastillaEstadoMatricula(est.estado)}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="5">Error al cargar la lista de la sección.</td></tr>';
  }
}

// =========================================================================
// MODAL: CAMBIAR CONTRASEÑA
// =========================================================================
const modalCambiarClave = document.getElementById("modal-cambiar-clave");
const formCambiarClave = document.getElementById("formulario-cambiar-clave");
const msgCambiarClave = document.getElementById("mensaje-cambiar-clave");

function cerrarModalClave() {
  modalCambiarClave?.classList.add("oculto");
  formCambiarClave?.reset();
  if (msgCambiarClave) {
    msgCambiarClave.textContent = "";
    msgCambiarClave.className = "mensaje-error";
  }
}

document.getElementById("boton-cambiar-clave")?.addEventListener("click", () => {
  cerrarModalClave();
  modalCambiarClave?.classList.remove("oculto");
});
document.getElementById("boton-cerrar-modal-clave")?.addEventListener("click", cerrarModalClave);
document.getElementById("boton-cancelar-clave")?.addEventListener("click", cerrarModalClave);
modalCambiarClave?.addEventListener("click", (e) => {
  if (e.target === modalCambiarClave) cerrarModalClave();
});

formCambiarClave?.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgCambiarClave.textContent = "";
  msgCambiarClave.className = "mensaje-error";

  const payload = {
    clave_actual: document.getElementById("clave-actual").value,
    clave_nueva: document.getElementById("clave-nueva").value,
  };

  try {
    const resp = await apiFetch(`${URL_BASE_API}/auth/cambiar-clave`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      msgCambiarClave.textContent = extraerMensajeError(data, "No se pudo cambiar la contraseña.");
      return;
    }
    msgCambiarClave.textContent = data.mensaje || "Contraseña actualizada.";
    msgCambiarClave.className = "mensaje-exito";
    formCambiarClave.reset();
    setTimeout(cerrarModalClave, 1200);
  } catch {
    msgCambiarClave.textContent = "Error de conexión con la API.";
  }
});

// =========================================================================
// MÓDULO: ASIGNATURAS
// =========================================================================
const formAsignatura = document.getElementById("formulario-asignatura");
const msgAsignatura = document.getElementById("mensaje-formulario-asignatura");
const tbodyAsignaturas = document.getElementById("cuerpo-tabla-asignaturas");
const buscarAsignaturas = document.getElementById("campo-buscar-asignaturas");
const filtroAsigCarrera = document.getElementById("filtro-asignatura-carrera");
let cacheAsignaturas = [];
let tempBuscarAsig = null;

async function cargarModuloAsignaturas() {
  await cargarSelectCarrerasAsignaturas();
  await cargarAsignaturasTabla();
}

async function cargarSelectCarrerasAsignaturas() {
  try {
    const resp = await apiFetch(`${URL_BASE_API}/carreras`);
    if (!resp.ok) return;
    const carreras = await resp.json();

    const selForm = document.getElementById("asignatura-carrera");
    if (selForm) {
      const prev = selForm.value;
      selForm.innerHTML = "";
      carreras
        .filter((c) => c.activo)
        .forEach((c) => {
          const opt = document.createElement("option");
          opt.value = c.id;
          opt.textContent = `${c.codigo} — ${c.nombre}`;
          selForm.appendChild(opt);
        });
      if (prev) selForm.value = prev;
    }

    if (filtroAsigCarrera) {
      const prevF = filtroAsigCarrera.value;
      filtroAsigCarrera.innerHTML = '<option value="">Todas las carreras</option>';
      carreras.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = `${c.codigo} — ${c.nombre}`;
        filtroAsigCarrera.appendChild(opt);
      });
      if (prevF) filtroAsigCarrera.value = prevF;
    }
  } catch {}
}

function poblarSelectRequisitos(asignaturas) {
  const sel = document.getElementById("asignatura-requisito");
  if (!sel) return;
  const idActual = document.getElementById("asignatura-form-id")?.value;
  const prev = sel.value;
  sel.innerHTML = '<option value="">Sin requisito</option>';
  asignaturas.forEach((a) => {
    if (idActual && String(a.id) === String(idActual)) return;
    const opt = document.createElement("option");
    opt.value = a.id;
    opt.textContent = `${a.codigo} — ${a.nombre}`;
    sel.appendChild(opt);
  });
  if (prev) sel.value = prev;
}

async function cargarAsignaturasTabla() {
  if (!tbodyAsignaturas) return;
  const params = new URLSearchParams();
  const q = buscarAsignaturas?.value.trim();
  const cid = filtroAsigCarrera?.value;
  if (q) params.set("buscar", q);
  if (cid) params.set("carrera_id", cid);

  try {
    const resp = await apiFetch(`${URL_BASE_API}/asignaturas?${params.toString()}`);
    if (!resp.ok) throw new Error();
    const lista = await resp.json();
    if (!q && !cid) {
      cacheAsignaturas = lista;
      poblarSelectRequisitos(lista);
    } else if (!cacheAsignaturas.length) {
      const allResp = await apiFetch(`${URL_BASE_API}/asignaturas`);
      if (allResp.ok) {
        cacheAsignaturas = await allResp.json();
        poblarSelectRequisitos(cacheAsignaturas);
      }
    }
    renderizarTablaAsignaturas(lista);
  } catch {
    tbodyAsignaturas.innerHTML = '<tr><td colspan="7">Error al cargar asignaturas.</td></tr>';
  }
}

function renderizarTablaAsignaturas(lista) {
  tbodyAsignaturas.innerHTML = "";
  const vacio = document.getElementById("texto-sin-resultados-asignaturas");
  if (!lista.length) {
    vacio?.classList.remove("oculto");
    return;
  }
  vacio?.classList.add("oculto");
  const esAdmin = usuarioActual?.rol === "ADMIN";

  lista.forEach((a) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="mono"><strong>${a.codigo}</strong></td>
      <td>${a.nombre}</td>
      <td class="mono">${a.unidades_valorativas} UV</td>
      <td>${a.carrera_nombre}</td>
      <td>${a.requisito_codigo ? `<span class="pastilla-estado">${a.requisito_codigo}</span>` : "—"}</td>
      <td>${a.activo ? '<span class="pastilla-estado pastilla-activo">Activa</span>' : '<span class="pastilla-estado pastilla-inactivo">Inactiva</span>'}</td>
      <td class="celda-acciones">
        ${
          esAdmin
            ? `<button type="button" class="boton-secundario boton-chico btn-edit-asig">Editar</button>
               <button type="button" class="boton-peligro boton-chico btn-del-asig">Eliminar</button>`
            : "—"
        }
      </td>
    `;
    if (esAdmin) {
      tr.querySelector(".btn-edit-asig")?.addEventListener("click", () => {
        document.getElementById("asignatura-form-id").value = a.id;
        document.getElementById("asignatura-codigo").value = a.codigo;
        document.getElementById("asignatura-nombre").value = a.nombre;
        document.getElementById("asignatura-uv").value = a.unidades_valorativas;
        document.getElementById("asignatura-carrera").value = a.carrera_id;
        poblarSelectRequisitos(cacheAsignaturas);
        document.getElementById("asignatura-requisito").value = a.requisito_id || "";
        document.getElementById("asignatura-activo").value = a.activo ? "true" : "false";
        document.getElementById("titulo-formulario-asignatura").textContent = `Editando ${a.codigo}`;
        document.getElementById("boton-guardar-asignatura").textContent = "Guardar cambios";
        document.getElementById("boton-cancelar-asignatura").classList.remove("oculto");
        msgAsignatura.textContent = "";
      });
      tr.querySelector(".btn-del-asig")?.addEventListener("click", async () => {
        if (!confirm(`¿Eliminar la asignatura ${a.codigo} - ${a.nombre}?`)) return;
        const resp = await apiFetch(`${URL_BASE_API}/asignaturas/${a.id}`, { method: "DELETE" });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          alert(extraerMensajeError(data, "No se pudo eliminar."));
          return;
        }
        await cargarAsignaturasTabla();
        cargarDashboard();
      });
    }
    tbodyAsignaturas.appendChild(tr);
  });
}

function cancelarEdicionAsignatura() {
  formAsignatura?.reset();
  const idF = document.getElementById("asignatura-form-id");
  if (idF) idF.value = "";
  document.getElementById("titulo-formulario-asignatura").textContent = "Nueva asignatura";
  document.getElementById("boton-guardar-asignatura").textContent = "Guardar asignatura";
  document.getElementById("boton-cancelar-asignatura")?.classList.add("oculto");
  poblarSelectRequisitos(cacheAsignaturas);
}

document.getElementById("boton-cancelar-asignatura")?.addEventListener("click", cancelarEdicionAsignatura);

formAsignatura?.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgAsignatura.textContent = "";
  msgAsignatura.className = "mensaje-error";

  const id = document.getElementById("asignatura-form-id").value;
  const reqVal = document.getElementById("asignatura-requisito").value;
  const datos = {
    codigo: document.getElementById("asignatura-codigo").value.trim().toUpperCase(),
    nombre: document.getElementById("asignatura-nombre").value.trim(),
    unidades_valorativas: Number(document.getElementById("asignatura-uv").value),
    carrera_id: Number(document.getElementById("asignatura-carrera").value),
    requisito_id: reqVal ? Number(reqVal) : null,
    activo: document.getElementById("asignatura-activo").value === "true",
  };

  try {
    const resp = await apiFetch(`${URL_BASE_API}/asignaturas${id ? `/${id}` : ""}`, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      msgAsignatura.textContent = extraerMensajeError(data, "Error al guardar asignatura.");
      return;
    }
    msgAsignatura.textContent = id ? "Asignatura actualizada." : "Asignatura registrada.";
    msgAsignatura.className = "mensaje-exito";
    cancelarEdicionAsignatura();
    await cargarAsignaturasTabla();
    cargarDashboard();
  } catch {
    msgAsignatura.textContent = "Error de conexión.";
  }
});

buscarAsignaturas?.addEventListener("input", () => {
  clearTimeout(tempBuscarAsig);
  tempBuscarAsig = setTimeout(cargarAsignaturasTabla, 300);
});
filtroAsigCarrera?.addEventListener("change", cargarAsignaturasTabla);
document.getElementById("boton-limpiar-filtros-asignaturas")?.addEventListener("click", () => {
  if (buscarAsignaturas) buscarAsignaturas.value = "";
  if (filtroAsigCarrera) filtroAsigCarrera.value = "";
  const filtroEst = document.getElementById("filtro-asignatura-estado");
  if (filtroEst) filtroEst.value = "";
  cargarAsignaturasTabla();
});

// =========================================================================
// MÓDULO: AULAS
// =========================================================================
const formAula = document.getElementById("formulario-aula");
const msgAula = document.getElementById("mensaje-formulario-aula");
const tbodyAulas = document.getElementById("cuerpo-tabla-aulas");
const campoBuscarAulas = document.getElementById("campo-buscar-aulas");
const filtroAulaEstado = document.getElementById("filtro-aula-estado");
const botonLimpiarFiltrosAulas = document.getElementById("boton-limpiar-filtros-aulas");
let tempBuscarAulas;

async function cargarAulasTabla() {
  if (!tbodyAulas) return;
  try {
    const buscar = campoBuscarAulas?.value.trim() || "";
    const url = buscar
      ? `${URL_BASE_API}/aulas?buscar=${encodeURIComponent(buscar)}`
      : `${URL_BASE_API}/aulas`;
    const resp = await apiFetch(url);
    if (!resp.ok) throw new Error();
    let lista = await resp.json();
    const est = filtroAulaEstado?.value;
    if (est === "true") lista = lista.filter((a) => a.activo);
    if (est === "false") lista = lista.filter((a) => !a.activo);

    tbodyAulas.innerHTML = "";
    const vacio = document.getElementById("texto-sin-resultados-aulas");
    if (!lista.length) {
      vacio?.classList.remove("oculto");
      return;
    }
    vacio?.classList.add("oculto");
    const esAdmin = usuarioActual?.rol === "ADMIN";

    lista.forEach((a) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="mono"><strong>${a.codigo}</strong></td>
        <td>${a.edificio}</td>
        <td class="mono">${a.capacidad} personas</td>
        <td>${a.activo ? '<span class="pastilla-estado pastilla-activo">Activa</span>' : '<span class="pastilla-estado pastilla-inactivo">Inactiva</span>'}</td>
        <td class="celda-acciones">
          ${
            esAdmin
              ? `<button type="button" class="boton-secundario boton-chico btn-edit-aula">Editar</button>
                 <button type="button" class="boton-peligro boton-chico btn-del-aula">Eliminar</button>`
              : "—"
          }
        </td>
      `;
      if (esAdmin) {
        tr.querySelector(".btn-edit-aula")?.addEventListener("click", () => {
          document.getElementById("aula-form-id").value = a.id;
          document.getElementById("aula-codigo").value = a.codigo;
          document.getElementById("aula-edificio").value = a.edificio;
          document.getElementById("aula-capacidad").value = a.capacidad;
          document.getElementById("aula-activo").value = a.activo ? "true" : "false";
          document.getElementById("titulo-formulario-aula").textContent = `Editando aula ${a.codigo}`;
          document.getElementById("boton-guardar-aula").textContent = "Guardar cambios";
          document.getElementById("boton-cancelar-aula")?.classList.remove("oculto");
          msgAula.textContent = "";
        });
        tr.querySelector(".btn-del-aula")?.addEventListener("click", async () => {
          if (!confirm(`¿Eliminar el aula ${a.codigo}?`)) return;
          const del = await apiFetch(`${URL_BASE_API}/aulas/${a.id}`, { method: "DELETE" });
          const data = await del.json().catch(() => ({}));
          if (!del.ok) {
            alert(extraerMensajeError(data, "No se pudo eliminar el aula."));
            return;
          }
          cargarAulasTabla();
        });
      }
      tbodyAulas.appendChild(tr);
    });
  } catch {
    tbodyAulas.innerHTML = '<tr><td colspan="5">Error al cargar aulas.</td></tr>';
  }
}

function cancelarEdicionAula() {
  formAula?.reset();
  const idF = document.getElementById("aula-form-id");
  if (idF) idF.value = "";
  document.getElementById("titulo-formulario-aula").textContent = "Nueva aula";
  document.getElementById("boton-guardar-aula").textContent = "Guardar aula";
  document.getElementById("boton-cancelar-aula")?.classList.add("oculto");
}

document.getElementById("boton-cancelar-aula")?.addEventListener("click", cancelarEdicionAula);
filtroAulaEstado?.addEventListener("change", cargarAulasTabla);
campoBuscarAulas?.addEventListener("input", () => {
  clearTimeout(tempBuscarAulas);
  tempBuscarAulas = setTimeout(cargarAulasTabla, 280);
});
botonLimpiarFiltrosAulas?.addEventListener("click", () => {
  if (campoBuscarAulas) campoBuscarAulas.value = "";
  if (filtroAulaEstado) filtroAulaEstado.value = "";
  cargarAulasTabla();
});

formAula?.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgAula.textContent = "";
  msgAula.className = "mensaje-error";
  const id = document.getElementById("aula-form-id").value;
  const datos = {
    codigo: document.getElementById("aula-codigo").value.trim().toUpperCase(),
    edificio: document.getElementById("aula-edificio").value.trim(),
    capacidad: Number(document.getElementById("aula-capacidad").value),
    activo: document.getElementById("aula-activo").value === "true",
  };
  try {
    const resp = await apiFetch(`${URL_BASE_API}/aulas${id ? `/${id}` : ""}`, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      msgAula.textContent = extraerMensajeError(data, "No se pudo guardar el aula.");
      return;
    }
    msgAula.textContent = id ? "Aula actualizada." : "Aula registrada.";
    msgAula.className = "mensaje-exito";
    cancelarEdicionAula();
    cargarAulasTabla();
  } catch {
    msgAula.textContent = "Error de conexión.";
  }
});

// =========================================================================
// MÓDULO: PERÍODOS ACADÉMICOS
// =========================================================================
const formPeriodo = document.getElementById("formulario-periodo");
const msgPeriodo = document.getElementById("mensaje-formulario-periodo");
const tbodyPeriodos = document.getElementById("cuerpo-tabla-periodos");

async function cargarPeriodosTabla() {
  if (!tbodyPeriodos) return;
  try {
    const resp = await apiFetch(`${URL_BASE_API}/periodos`);
    if (!resp.ok) throw new Error();
    const lista = await resp.json();
    tbodyPeriodos.innerHTML = "";
    const esAdmin = usuarioActual?.rol === "ADMIN";

    lista.forEach((p) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="mono"><strong>${p.nombre}</strong></td>
        <td class="mono">${p.fecha_inicio}</td>
        <td class="mono">${p.fecha_fin}</td>
        <td>${p.activo ? '<span class="pastilla-estado pastilla-activo">Activo</span>' : '<span class="pastilla-estado">Inactivo</span>'}</td>
        <td class="celda-acciones">
          ${
            esAdmin
              ? `<button type="button" class="boton-secundario boton-chico btn-edit-per">Editar</button>
                 <button type="button" class="boton-peligro boton-chico btn-del-per">Eliminar</button>`
              : "—"
          }
        </td>
      `;
      if (esAdmin) {
        tr.querySelector(".btn-edit-per")?.addEventListener("click", () => {
          document.getElementById("periodo-form-id").value = p.id;
          document.getElementById("periodo-anio").value = p.anio;
          document.getElementById("periodo-numero").value = p.numero;
          document.getElementById("periodo-inicio").value = p.fecha_inicio;
          document.getElementById("periodo-fin").value = p.fecha_fin;
          document.getElementById("periodo-activo").value = p.activo ? "true" : "false";
          document.getElementById("titulo-formulario-periodo").textContent = `Editando período ${p.nombre}`;
          document.getElementById("boton-guardar-periodo").textContent = "Guardar cambios";
          document.getElementById("boton-cancelar-periodo")?.classList.remove("oculto");
          msgPeriodo.textContent = "";
        });
        tr.querySelector(".btn-del-per")?.addEventListener("click", async () => {
          if (!confirm(`¿Eliminar el período ${p.nombre}?`)) return;
          const del = await apiFetch(`${URL_BASE_API}/periodos/${p.id}`, { method: "DELETE" });
          const data = await del.json().catch(() => ({}));
          if (!del.ok) {
            alert(extraerMensajeError(data, "No se pudo eliminar el período."));
            return;
          }
          cargarPeriodosTabla();
          cargarDashboard();
        });
      }
      tbodyPeriodos.appendChild(tr);
    });
  } catch {
    tbodyPeriodos.innerHTML = '<tr><td colspan="5">Error al cargar períodos.</td></tr>';
  }
}

function cancelarEdicionPeriodo() {
  formPeriodo?.reset();
  const idF = document.getElementById("periodo-form-id");
  if (idF) idF.value = "";
  document.getElementById("titulo-formulario-periodo").textContent = "Nuevo período académico";
  document.getElementById("boton-guardar-periodo").textContent = "Guardar período";
  document.getElementById("boton-cancelar-periodo")?.classList.add("oculto");
}

document.getElementById("boton-cancelar-periodo")?.addEventListener("click", cancelarEdicionPeriodo);

formPeriodo?.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgPeriodo.textContent = "";
  msgPeriodo.className = "mensaje-error";
  const id = document.getElementById("periodo-form-id").value;
  const datos = {
    anio: Number(document.getElementById("periodo-anio").value),
    numero: Number(document.getElementById("periodo-numero").value),
    fecha_inicio: document.getElementById("periodo-inicio").value,
    fecha_fin: document.getElementById("periodo-fin").value,
    activo: document.getElementById("periodo-activo").value === "true",
  };
  try {
    const resp = await apiFetch(`${URL_BASE_API}/periodos${id ? `/${id}` : ""}`, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      msgPeriodo.textContent = extraerMensajeError(data, "No se pudo guardar el período.");
      return;
    }
    msgPeriodo.textContent = id ? "Período actualizado." : "Período creado.";
    msgPeriodo.className = "mensaje-exito";
    cancelarEdicionPeriodo();
    cargarPeriodosTabla();
    cargarDashboard();
  } catch {
    msgPeriodo.textContent = "Error de conexión.";
  }
});

// =========================================================================
// MÓDULO: CALIFICACIONES
// =========================================================================
const califFiltroPeriodo = document.getElementById("calif-filtro-periodo");
const califSelectSeccion = document.getElementById("calif-select-seccion");
const califTbody = document.getElementById("cuerpo-tabla-calificaciones");
const califMsg = document.getElementById("mensaje-calificaciones");
const califVacio = document.getElementById("texto-vacio-calificaciones");
let califSeccionesCache = [];

async function cargarModuloCalificaciones() {
  try {
    const [respPer, respSec] = await Promise.all([
      apiFetch(`${URL_BASE_API}/periodos`),
      apiFetch(`${URL_BASE_API}/secciones`),
    ]);
    if (respPer.ok && califFiltroPeriodo) {
      const periodos = await respPer.json();
      const prev = califFiltroPeriodo.value;
      califFiltroPeriodo.innerHTML = '<option value="">Todos los períodos</option>';
      periodos.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.activo ? `${p.nombre} (Activo)` : p.nombre;
        califFiltroPeriodo.appendChild(opt);
      });
      if (prev) califFiltroPeriodo.value = prev;
    }
    if (respSec.ok) {
      califSeccionesCache = await respSec.json();
      poblarSelectSeccionesCalif();
    }
  } catch {}
}

function poblarSelectSeccionesCalif() {
  if (!califSelectSeccion) return;
  const pid = califFiltroPeriodo?.value;
  const prev = califSelectSeccion.value;
  const filtradas = pid
    ? califSeccionesCache.filter((s) => String(s.periodo_id) === String(pid))
    : califSeccionesCache;

  califSelectSeccion.innerHTML = '<option value="">Seleccione una sección...</option>';
  filtradas.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = `[${s.periodo_nombre}] ${s.asignatura_codigo} ${s.asignatura_nombre} · Sec ${s.codigo}`;
    califSelectSeccion.appendChild(opt);
  });
  if (prev && filtradas.some((s) => String(s.id) === String(prev))) {
    califSelectSeccion.value = prev;
  }
}

califFiltroPeriodo?.addEventListener("change", () => {
  poblarSelectSeccionesCalif();
  if (califTbody) califTbody.innerHTML = "";
  document.getElementById("calif-info-seccion")?.classList.add("oculto");
  califVacio?.classList.remove("oculto");
});

califSelectSeccion?.addEventListener("change", cargarListaCalificacionesSeccion);

async function cargarListaCalificacionesSeccion() {
  const secId = califSelectSeccion?.value;
  if (!secId) {
    if (califTbody) califTbody.innerHTML = "";
    document.getElementById("calif-info-seccion")?.classList.add("oculto");
    califVacio?.classList.remove("oculto");
    return;
  }

  califMsg.textContent = "";
  califMsg.className = "mensaje-error";
  califVacio?.classList.add("oculto");

  const secObj = califSeccionesCache.find((s) => String(s.id) === String(secId));
  if (secObj) {
    document.getElementById("calif-info-seccion")?.classList.remove("oculto");
    document.getElementById("calif-sec-asignatura").textContent = `${secObj.asignatura_codigo} — ${secObj.asignatura_nombre} (Sec. ${secObj.codigo})`;
    document.getElementById("calif-sec-docente").textContent = secObj.docente_nombre;
    document.getElementById("calif-sec-horario").textContent = `${secObj.periodo_nombre} · ${secObj.dias} ${secObj.hora_inicio}-${secObj.hora_fin}`;
  }

  try {
    const [respLista, respCalifs] = await Promise.all([
      apiFetch(`${URL_BASE_API}/reportes/lista-seccion/${secId}`),
      apiFetch(`${URL_BASE_API}/calificaciones?seccion_id=${secId}`),
    ]);
    if (!respLista.ok) throw new Error();
    const listaData = await respLista.json();
    const califs = respCalifs.ok ? await respCalifs.json() : [];
    const mapCalifs = new Map(califs.map((c) => [c.matricula_id, c]));

    document.getElementById("calif-sec-cantidad").textContent = listaData.cantidad_matriculados;
    califTbody.innerHTML = "";

    if (!listaData.estudiantes.length) {
      califVacio.textContent = "Esta sección no tiene estudiantes matriculados activos.";
      califVacio?.classList.remove("oculto");
      return;
    }

    const esAdmin = usuarioActual?.rol === "ADMIN";

    listaData.estudiantes.forEach((est) => {
      const cal = mapCalifs.get(est.matricula_id);
      const p1 = cal ? cal.primer_parcial : "";
      const p2 = cal ? cal.segundo_parcial : "";
      const p3 = cal ? cal.tercer_parcial : "";
      const obs = cal?.observacion || "";
      const nf = cal ? Number(cal.nota_final).toFixed(2) : "—";
      const resHtml = cal
        ? cal.resultado === "APROBADA"
          ? '<span class="pastilla-estado pastilla-activo">APROBADA</span>'
          : '<span class="pastilla-estado pastilla-inactivo">REPROBADA</span>'
        : '<span class="pastilla-estado">PENDIENTE</span>';

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="mono"><strong>${est.cuenta}</strong></td>
        <td>${est.estudiante}</td>
        <td><input type="number" class="input-nota inp-p1" min="0" max="100" step="0.01" value="${p1}" placeholder="0-100" /></td>
        <td><input type="number" class="input-nota inp-p2" min="0" max="100" step="0.01" value="${p2}" placeholder="0-100" /></td>
        <td><input type="number" class="input-nota inp-p3" min="0" max="100" step="0.01" value="${p3}" placeholder="0-100" /></td>
        <td class="mono celda-nf"><strong>${nf}</strong></td>
        <td class="celda-res">${resHtml}</td>
        <td><input type="text" class="input-observacion inp-obs" maxlength="250" value="${obs}" placeholder="Observación..." /></td>
        <td class="celda-acciones">
          <button type="button" class="boton-primario boton-chico btn-guardar-nota">Guardar</button>
          ${
            cal && esAdmin
              ? `<button type="button" class="boton-peligro boton-chico btn-reabrir-nota" title="Eliminar nota y reabrir">Reabrir</button>`
              : ""
          }
        </td>
      `;

      const inp1 = tr.querySelector(".inp-p1");
      const inp2 = tr.querySelector(".inp-p2");
      const inp3 = tr.querySelector(".inp-p3");
      const celdaNf = tr.querySelector(".celda-nf");
      const celdaRes = tr.querySelector(".celda-res");

      const recalcularPreview = () => {
        const v1 = parseFloat(inp1.value);
        const v2 = parseFloat(inp2.value);
        const v3 = parseFloat(inp3.value);
        if (!isNaN(v1) && !isNaN(v2) && !isNaN(v3)) {
          const prom = ((v1 + v2 + v3) / 3).toFixed(2);
          celdaNf.innerHTML = `<strong>${prom}</strong>`;
          celdaRes.innerHTML =
            Number(prom) >= 65
              ? '<span class="pastilla-estado pastilla-activo">APROBADA</span>'
              : '<span class="pastilla-estado pastilla-inactivo">REPROBADA</span>';
        }
      };
      [inp1, inp2, inp3].forEach((i) => i.addEventListener("input", recalcularPreview));

      tr.querySelector(".btn-guardar-nota").addEventListener("click", async () => {
        const v1 = parseFloat(inp1.value);
        const v2 = parseFloat(inp2.value);
        const v3 = parseFloat(inp3.value);
        if (isNaN(v1) || isNaN(v2) || isNaN(v3)) {
          califMsg.textContent = `Ingresa las tres notas parciales para ${est.estudiante}.`;
          califMsg.className = "mensaje-error";
          return;
        }
        const obsVal = tr.querySelector(".inp-obs").value.trim() || null;
        const resp = await apiFetch(
          `${URL_BASE_API}/calificaciones/matricula/${est.matricula_id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              primer_parcial: v1,
              segundo_parcial: v2,
              tercer_parcial: v3,
              observacion: obsVal,
            }),
          }
        );
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          califMsg.textContent = extraerMensajeError(data, "Error al guardar calificación.");
          califMsg.className = "mensaje-error";
          return;
        }
        califMsg.textContent = `Calificación guardada para ${est.estudiante}: ${data.nota_final} (${data.resultado}).`;
        califMsg.className = "mensaje-exito";
        await cargarListaCalificacionesSeccion();
      });

      tr.querySelector(".btn-reabrir-nota")?.addEventListener("click", async () => {
        if (!confirm(`¿Eliminar la calificación de ${est.estudiante} y reabrir la matrícula?`)) return;
        const resp = await apiFetch(
          `${URL_BASE_API}/calificaciones/matricula/${est.matricula_id}`,
          { method: "DELETE" }
        );
        if (resp.ok) {
          califMsg.textContent = `Calificación eliminada para ${est.estudiante}.`;
          califMsg.className = "mensaje-exito";
          await cargarListaCalificacionesSeccion();
        }
      });

      califTbody.appendChild(tr);
    });
  } catch {
    califTbody.innerHTML = '<tr><td colspan="9">Error al cargar la lista de calificaciones.</td></tr>';
  }
}

// =========================================================================
// MÓDULO: REPORTES Y ACTAS (HISTORIAL, ACTA SECCIÓN, CARGA DOCENTE, CSV)
// =========================================================================
let tabReporteActual = "historial";

document.querySelectorAll("[data-tab-reporte]").forEach((btn) => {
  btn.addEventListener("click", () => {
    tabReporteActual = btn.dataset.tabReporte;
    document.querySelectorAll("[data-tab-reporte]").forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    document.querySelectorAll(".panel-reporte").forEach((p) => p.classList.add("oculto"));
    document.getElementById(`tab-reporte-${tabReporteActual}`)?.classList.remove("oculto");
  });
});

async function cargarModuloReportes() {
  try {
    const [rEst, rSec, rDoc, rPer] = await Promise.all([
      apiFetch(`${URL_BASE_API}/estudiantes?limite=100`),
      apiFetch(`${URL_BASE_API}/secciones`),
      apiFetch(`${URL_BASE_API}/docentes`),
      apiFetch(`${URL_BASE_API}/periodos`),
    ]);

    if (rEst.ok) {
      const sel = document.getElementById("rep-select-estudiante");
      const lista = await rEst.json();
      sel.innerHTML = '<option value="">Seleccione un estudiante...</option>';
      lista.forEach((e) => {
        const opt = document.createElement("option");
        opt.value = e.id;
        opt.textContent = `${e.cuenta} — ${e.nombres} ${e.apellidos}`;
        sel.appendChild(opt);
      });
    }

    if (rSec.ok) {
      const sel = document.getElementById("rep-select-seccion");
      const lista = await rSec.json();
      sel.innerHTML = '<option value="">Seleccione una sección...</option>';
      lista.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = `[${s.periodo_nombre}] ${s.asignatura_codigo} ${s.asignatura_nombre} (Sec. ${s.codigo})`;
        sel.appendChild(opt);
      });
    }

    if (rDoc.ok) {
      const sel = document.getElementById("rep-select-docente");
      const lista = await rDoc.json();
      sel.innerHTML = '<option value="">Seleccione un docente...</option>';
      lista.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = `${d.numero_empleado} — ${d.nombres} ${d.apellidos}`;
        sel.appendChild(opt);
      });
    }

    if (rPer.ok) {
      const sel = document.getElementById("rep-carga-periodo");
      const lista = await rPer.json();
      sel.innerHTML = '<option value="">Todos los períodos</option>';
      lista.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.nombre;
        sel.appendChild(opt);
      });
    }
  } catch {}
}

document.getElementById("rep-btn-cargar-historial")?.addEventListener("click", async () => {
  const id = document.getElementById("rep-select-estudiante").value;
  if (!id) return;
  const resp = await apiFetch(`${URL_BASE_API}/reportes/historial-estudiante/${id}`);
  if (!resp.ok) return;
  const data = await resp.json();
  document.getElementById("rep-historial-resultado")?.classList.remove("oculto");
  document.getElementById("rep-hist-nombre").textContent = `${data.estudiante.cuenta} · ${data.estudiante.nombres} ${data.estudiante.apellidos}`;
  document.getElementById("rep-hist-carrera").textContent = data.estudiante.carrera_nombre;
  document.getElementById("rep-hist-cursadas").textContent = data.resumen.asignaturas_cursadas;
  document.getElementById("rep-hist-uv").textContent = data.resumen.unidades_valorativas_aprobadas;

  const tbody = document.getElementById("rep-hist-tbody");
  tbody.innerHTML = "";
  data.historial.forEach((h) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="mono">${h.periodo}</td>
      <td class="mono"><strong>${h.asignatura_codigo}</strong></td>
      <td>${h.asignatura}</td>
      <td class="mono">${h.unidades_valorativas}</td>
      <td class="mono">${h.seccion}</td>
      <td class="mono">${h.nota_final !== null && h.nota_final !== undefined ? Number(h.nota_final).toFixed(2) : "—"}</td>
      <td>${pastillaEstadoMatricula(h.estado)}</td>
    `;
    tbody.appendChild(tr);
  });
});

document.getElementById("rep-btn-cargar-acta")?.addEventListener("click", async () => {
  const id = document.getElementById("rep-select-seccion").value;
  if (!id) return;
  const resp = await apiFetch(`${URL_BASE_API}/reportes/lista-seccion/${id}`);
  if (!resp.ok) return;
  const data = await resp.json();
  document.getElementById("rep-acta-resultado")?.classList.remove("oculto");
  document.getElementById("rep-acta-asignatura").textContent = `${data.seccion.asignatura_codigo} ${data.seccion.asignatura} (Sec. ${data.seccion.seccion} · ${data.seccion.periodo})`;
  document.getElementById("rep-acta-docente").textContent = data.seccion.docente;
  document.getElementById("rep-acta-matriculados").textContent = data.cantidad_matriculados;
  document.getElementById("rep-acta-cupos").textContent = data.cupos_disponibles;

  const tbody = document.getElementById("rep-acta-tbody");
  tbody.innerHTML = "";
  data.estudiantes.forEach((e) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="mono"><strong>${e.cuenta}</strong></td>
      <td>${e.estudiante}</td>
      <td>${e.correo}</td>
      <td class="mono">${e.nota_final !== null && e.nota_final !== undefined ? Number(e.nota_final).toFixed(2) : "—"}</td>
      <td>${pastillaEstadoMatricula(e.estado)}</td>
    `;
    tbody.appendChild(tr);
  });
});

document.getElementById("rep-btn-cargar-carga")?.addEventListener("click", async () => {
  const id = document.getElementById("rep-select-docente").value;
  if (!id) return;
  const pid = document.getElementById("rep-carga-periodo").value;
  const url = pid
    ? `${URL_BASE_API}/reportes/carga-docente/${id}?periodo_id=${pid}`
    : `${URL_BASE_API}/reportes/carga-docente/${id}`;
  const resp = await apiFetch(url);
  if (!resp.ok) return;
  const data = await resp.json();
  document.getElementById("rep-carga-resultado")?.classList.remove("oculto");
  document.getElementById("rep-carga-docente").textContent = data.docente.nombre;
  document.getElementById("rep-carga-empleado").textContent = data.docente.numero_empleado;
  document.getElementById("rep-carga-total").textContent = data.total_secciones;

  const tbody = document.getElementById("rep-carga-tbody");
  tbody.innerHTML = "";
  data.secciones.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="mono">${s.periodo}</td>
      <td class="mono"><strong>${s.asignatura_codigo}</strong></td>
      <td>${s.asignatura}</td>
      <td class="mono">${s.seccion}</td>
      <td>${s.dias} · ${s.hora_inicio} - ${s.hora_fin}</td>
      <td class="mono">${s.estudiantes}</td>
    `;
    tbody.appendChild(tr);
  });
});

document.getElementById("boton-imprimir-reporte")?.addEventListener("click", () => {
  window.print();
});

document.getElementById("boton-exportar-csv")?.addEventListener("click", () => {
  const panel = document.getElementById(`tab-reporte-${tabReporteActual}`);
  const tabla = panel?.querySelector("table");
  if (!tabla) return;
  const filas = Array.from(tabla.querySelectorAll("tr"));
  if (filas.length <= 1) {
    alert("Primero genera un reporte con datos para exportar.");
    return;
  }
  const csv = filas
    .map((f) =>
      Array.from(f.querySelectorAll("th, td"))
        .map((c) => `"${c.innerText.replace(/"/g, '""').trim()}"`)
        .join(",")
    )
    .join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = `reporte_${tabReporteActual}_${new Date().toISOString().slice(0, 10)}.csv`;
  enlace.click();
});

// =========================================================================
// MÓDULO: USUARIOS (SOLO ADMIN)
// =========================================================================
const formUsuario = document.getElementById("formulario-usuario");
const msgUsuario = document.getElementById("mensaje-formulario-usuario");
const tbodyUsuarios = document.getElementById("cuerpo-tabla-usuarios");

async function cargarUsuariosTabla() {
  if (!tbodyUsuarios || usuarioActual?.rol !== "ADMIN") return;
  try {
    const resp = await apiFetch(`${URL_BASE_API}/auth/usuarios`);
    if (!resp.ok) return;
    const lista = await resp.json();
    tbodyUsuarios.innerHTML = "";

    lista.forEach((u) => {
      const tr = document.createElement("tr");
      const esPropio = u.id === usuarioActual.id;
      tr.innerHTML = `
        <td class="mono"><strong>${u.usuario}</strong></td>
        <td>${u.nombre_completo}</td>
        <td><span class="pastilla-estado pastilla-info">${u.rol}</span></td>
        <td>${u.activo ? '<span class="pastilla-estado pastilla-activo">Activo</span>' : '<span class="pastilla-estado pastilla-inactivo">Inactivo</span>'}</td>
        <td class="celda-acciones">
          ${
            esPropio
              ? '<span style="font-size:12px; color:var(--tinta-tenue);">Sesión actual</span>'
              : `<button type="button" class="boton-secundario boton-chico btn-toggle-usr">${u.activo ? "Desactivar" : "Activar"}</button>`
          }
        </td>
      `;
      tr.querySelector(".btn-toggle-usr")?.addEventListener("click", async () => {
        const r = await apiFetch(`${URL_BASE_API}/auth/usuarios/${u.id}/estado`, { method: "PATCH" });
        if (r.ok) cargarUsuariosTabla();
      });
      tbodyUsuarios.appendChild(tr);
    });
  } catch {}
}

formUsuario?.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgUsuario.textContent = "";
  msgUsuario.className = "mensaje-error";

  const datos = {
    usuario: document.getElementById("usuario-nombre-login").value.trim().toLowerCase(),
    nombre_completo: document.getElementById("usuario-nombre-completo").value.trim(),
    clave: document.getElementById("usuario-clave").value,
    rol: document.getElementById("usuario-rol").value,
  };

  try {
    const resp = await apiFetch(`${URL_BASE_API}/auth/usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      msgUsuario.textContent = extraerMensajeError(data, "No se pudo crear el usuario.");
      return;
    }
    msgUsuario.textContent = `Usuario ${data.usuario} creado correctamente.`;
    msgUsuario.className = "mensaje-exito";
    formUsuario.reset();
    cargarUsuariosTabla();
  } catch {
    msgUsuario.textContent = "Error de conexión.";
  }
});

// =========================================================================
// FILTROS ADICIONALES — ASIGNATURAS, PERÍODOS, CALIFICACIONES, USUARIOS
// =========================================================================

// --- ASIGNATURAS: filtro por estado (activa/inactiva) -------------------
(function () {
  const filtroAsignaturaEstado = document.getElementById("filtro-asignatura-estado");
  if (!filtroAsignaturaEstado) return;

  filtroAsignaturaEstado.addEventListener("change", () => {
    // cargarAsignaturasTabla already reads filtroAsigCarrera, we patch it to also read estado
    const ev = new CustomEvent("filtro-asig-estado-change");
    document.dispatchEvent(ev);
  });

  // We intercept: after cargarAsignaturasTabla renders rows, filter by estado client-side
  // Better approach: re-call and patch. Use MutationObserver on tbody.
  const tbodyAsig = document.getElementById("cuerpo-tabla-asignaturas");
  if (!tbodyAsig) return;

  function aplicarFiltroEstadoAsig() {
    const val = filtroAsignaturaEstado.value;
    if (!val) {
      tbodyAsig.querySelectorAll("tr[data-asig-activo]").forEach((r) => r.classList.remove("oculto-filtro"));
    } else {
      const esperado = val === "true" ? "true" : "false";
      tbodyAsig.querySelectorAll("tr[data-asig-activo]").forEach((r) => {
        r.classList.toggle("oculto-filtro", r.dataset.asigActivo !== esperado);
      });
    }
    // Show/hide empty message
    const visible = tbodyAsig.querySelectorAll("tr[data-asig-activo]:not(.oculto-filtro)");
    document.getElementById("texto-sin-resultados-asignaturas")?.classList.toggle("oculto", visible.length > 0);
  }

  filtroAsignaturaEstado.addEventListener("change", aplicarFiltroEstadoAsig);

  // Patch the existing cargarAsignaturasTabla to stamp data-asig-activo on each row
  const _origCargarAsig = window.cargarAsignaturasTabla;
  if (_origCargarAsig) {
    window.cargarAsignaturasTabla = async function (...args) {
      await _origCargarAsig.apply(this, args);
      // Stamp data attribute
      const rows = tbodyAsig.querySelectorAll("tr");
      rows.forEach((tr) => {
        // Detect by presence of pastilla-activo / pastilla-inactivo in 5th cell
        const cells = tr.querySelectorAll("td");
        if (cells.length >= 5) {
          const estadoCell = cells[4]; // 5th col = Estado
          const activo = estadoCell.querySelector(".pastilla-activo") !== null;
          tr.dataset.asigActivo = activo ? "true" : "false";
        }
      });
      aplicarFiltroEstadoAsig();
    };
  }
})();

// --- PERÍODOS: búsqueda por nombre + filtro estado ----------------------
(function () {
  const tbodyPeriodos = document.getElementById("cuerpo-tabla-periodos");
  if (!tbodyPeriodos) return;

  const campoBuscarPeriodos = document.getElementById("campo-buscar-periodos");
  const filtroPerEst = document.getElementById("filtro-periodo-estado");
  const botonLimpiarPer = document.getElementById("boton-limpiar-filtros-periodos");

  let _tempBuscarPer;
  campoBuscarPeriodos?.addEventListener("input", () => {
    clearTimeout(_tempBuscarPer);
    _tempBuscarPer = setTimeout(aplicarFiltrosPeriodo, 250);
  });
  filtroPerEst?.addEventListener("change", aplicarFiltrosPeriodo);
  botonLimpiarPer?.addEventListener("click", () => {
    if (campoBuscarPeriodos) campoBuscarPeriodos.value = "";
    if (filtroPerEst) filtroPerEst.value = "";
    aplicarFiltrosPeriodo();
  });

  function aplicarFiltrosPeriodo() {
    const texto = (campoBuscarPeriodos?.value || "").toLowerCase().trim();
    const estado = filtroPerEst?.value || "";
    let hayVisible = false;

    tbodyPeriodos.querySelectorAll("tr[data-per-id]").forEach((tr) => {
      const nombre = (tr.dataset.perNombre || "").toLowerCase();
      const activo = tr.dataset.perActivo;
      const matchTexto = !texto || nombre.includes(texto);
      const matchEstado = !estado || activo === estado;
      const visible = matchTexto && matchEstado;
      tr.classList.toggle("oculto-filtro", !visible);
      if (visible) hayVisible = true;
    });

    document.getElementById("texto-sin-resultados-periodos")?.classList.toggle("oculto", hayVisible);
  }

  // Patch cargarPeriodosTabla to stamp data attributes
  const _origCargarPer = window.cargarPeriodosTabla;
  if (_origCargarPer) {
    window.cargarPeriodosTabla = async function (...args) {
      await _origCargarPer.apply(this, args);
      // After render, stamp data attrs using cell values
      let idx = 0;
      tbodyPeriodos.querySelectorAll("tr").forEach((tr, i) => {
        const cells = tr.querySelectorAll("td");
        if (cells.length >= 4) {
          const nombre = cells[0]?.textContent?.trim() || "";
          const activo = cells[3]?.querySelector(".pastilla-activo") !== null ? "true" : "false";
          tr.dataset.perId = i;
          tr.dataset.perNombre = nombre;
          tr.dataset.perActivo = activo;
        }
      });
      aplicarFiltrosPeriodo();
    };
  }
})();

// --- CALIFICACIONES: filtro por estudiante y resultado ------------------
(function () {
  const califBuscarEst = document.getElementById("calif-buscar-estudiante");
  const califFiltroRes = document.getElementById("calif-filtro-resultado");
  const califTbody = document.getElementById("cuerpo-tabla-calificaciones");
  if (!califTbody) return;

  let _tempBuscarCalif;

  function aplicarFiltrosCalif() {
    const texto = (califBuscarEst?.value || "").toLowerCase().trim();
    const resultado = califFiltroRes?.value || "";
    let hayVisible = false;

    califTbody.querySelectorAll("tr[data-calif-cuenta]").forEach((tr) => {
      const cuenta = (tr.dataset.califCuenta || "").toLowerCase();
      const nombre = (tr.dataset.califNombre || "").toLowerCase();
      const res = tr.dataset.califResultado || "";
      const matchTexto = !texto || cuenta.includes(texto) || nombre.includes(texto);
      const matchRes = !resultado || res === resultado;
      const visible = matchTexto && matchRes;
      tr.classList.toggle("oculto-filtro", !visible);
      if (visible) hayVisible = true;
    });

    const vacio = document.getElementById("texto-vacio-calificaciones");
    if (vacio && califTbody.querySelectorAll("tr[data-calif-cuenta]").length > 0) {
      vacio.classList.toggle("oculto", hayVisible);
    }
  }

  califBuscarEst?.addEventListener("input", () => {
    clearTimeout(_tempBuscarCalif);
    _tempBuscarCalif = setTimeout(aplicarFiltrosCalif, 250);
  });
  califFiltroRes?.addEventListener("change", aplicarFiltrosCalif);

  // Limpiar filtros calificaciones
  document.getElementById("boton-limpiar-filtros-calificaciones")?.addEventListener("click", () => {
    if (califBuscarEst) califBuscarEst.value = "";
    if (califFiltroRes) califFiltroRes.value = "";
    aplicarFiltrosCalif();
  });

  // Patch cargarListaCalificacionesSeccion to stamp data attrs on each row
  const _origCargarCalif = window.cargarListaCalificacionesSeccion;
  if (_origCargarCalif) {
    window.cargarListaCalificacionesSeccion = async function (...args) {
      await _origCargarCalif.apply(this, args);
      // Stamp data attrs
      califTbody.querySelectorAll("tr").forEach((tr) => {
        const cells = tr.querySelectorAll("td");
        if (cells.length >= 7) {
          const cuenta = cells[0]?.textContent?.trim() || "";
          const nombre = cells[1]?.textContent?.trim() || "";
          const resCell = cells[6];
          let resultado = "";
          if (resCell?.querySelector(".pastilla-activo")) resultado = "APROBADA";
          else if (resCell?.querySelector(".pastilla-inactivo")) resultado = "REPROBADA";
          else resultado = "PENDIENTE";
          tr.dataset.califCuenta = cuenta;
          tr.dataset.califNombre = nombre;
          tr.dataset.califResultado = resultado;
        }
      });
      aplicarFiltrosCalif();
    };
  }
})();

// --- USUARIOS: búsqueda + filtros de rol y estado -----------------------
(function () {
  const tbodyUsuarios = document.getElementById("cuerpo-tabla-usuarios");
  if (!tbodyUsuarios) return;

  const campoBuscarUsuarios = document.getElementById("campo-buscar-usuarios");
  const filtroUsuarioRol = document.getElementById("filtro-usuario-rol");
  const filtroUsuarioEstado = document.getElementById("filtro-usuario-estado");
  const botonLimpiarUsuarios = document.getElementById("boton-limpiar-filtros-usuarios");

  let _tempBuscarUsr;

  function aplicarFiltrosUsuarios() {
    const texto = (campoBuscarUsuarios?.value || "").toLowerCase().trim();
    const rol = filtroUsuarioRol?.value || "";
    const estado = filtroUsuarioEstado?.value || "";
    let hayVisible = false;

    tbodyUsuarios.querySelectorAll("tr[data-usr-id]").forEach((tr) => {
      const usuario = (tr.dataset.usrUsuario || "").toLowerCase();
      const nombre = (tr.dataset.usrNombre || "").toLowerCase();
      const usrRol = tr.dataset.usrRol || "";
      const usrActivo = tr.dataset.usrActivo || "";
      const matchTexto = !texto || usuario.includes(texto) || nombre.includes(texto);
      const matchRol = !rol || usrRol === rol;
      const matchEstado = !estado || usrActivo === estado;
      const visible = matchTexto && matchRol && matchEstado;
      tr.classList.toggle("oculto-filtro", !visible);
      if (visible) hayVisible = true;
    });

    document.getElementById("texto-sin-resultados-usuarios")?.classList.toggle("oculto", hayVisible);
  }

  campoBuscarUsuarios?.addEventListener("input", () => {
    clearTimeout(_tempBuscarUsr);
    _tempBuscarUsr = setTimeout(aplicarFiltrosUsuarios, 250);
  });
  filtroUsuarioRol?.addEventListener("change", aplicarFiltrosUsuarios);
  filtroUsuarioEstado?.addEventListener("change", aplicarFiltrosUsuarios);
  botonLimpiarUsuarios?.addEventListener("click", () => {
    if (campoBuscarUsuarios) campoBuscarUsuarios.value = "";
    if (filtroUsuarioRol) filtroUsuarioRol.value = "";
    if (filtroUsuarioEstado) filtroUsuarioEstado.value = "";
    aplicarFiltrosUsuarios();
  });

  // Patch cargarUsuariosTabla to stamp data attrs
  const _origCargarUsuarios = window.cargarUsuariosTabla;
  if (_origCargarUsuarios) {
    window.cargarUsuariosTabla = async function (...args) {
      await _origCargarUsuarios.apply(this, args);
      tbodyUsuarios.querySelectorAll("tr").forEach((tr) => {
        const cells = tr.querySelectorAll("td");
        if (cells.length >= 4) {
          const usuario = cells[0]?.textContent?.trim() || "";
          const nombre = cells[1]?.textContent?.trim() || "";
          const rol = cells[2]?.textContent?.trim() || "";
          const activo = cells[3]?.querySelector(".pastilla-activo") !== null ? "true" : "false";
          tr.dataset.usrId = usuario;
          tr.dataset.usrUsuario = usuario;
          tr.dataset.usrNombre = nombre;
          tr.dataset.usrRol = rol;
          tr.dataset.usrActivo = activo;
        }
      });
      aplicarFiltrosUsuarios();
    };
  }
})();

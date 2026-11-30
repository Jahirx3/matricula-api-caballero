def test_inicio_y_dashboard(cliente, headers_admin):
    # La raíz "/" ahora sirve el frontend (login + dashboard) desde la
    # carpeta frontend/, en vez de devolver un JSON de bienvenida.
    respuesta = cliente.get("/")
    assert respuesta.status_code == 200
    assert "text/html" in respuesta.headers["content-type"]

    salud = cliente.get("/salud")
    assert salud.status_code == 200
    assert salud.json()["estado"] == "OK"

    dashboard = cliente.get("/api/v1/reportes/dashboard", headers=headers_admin)
    assert dashboard.status_code == 200
    assert dashboard.json()["estudiantes_activos"] == 4
    assert dashboard.json()["periodo_activo"] == "2026-3"


def test_login_correcto_e_incorrecto(cliente):
    correcto = cliente.post(
        "/api/v1/auth/login", json={"usuario": "admin", "clave": "admin123"}
    )
    assert correcto.status_code == 200
    assert correcto.json()["rol"] == "ADMIN"
    assert "access_token" in correcto.json()

    incorrecto = cliente.post(
        "/api/v1/auth/login", json={"usuario": "admin", "clave": "clave-mala"}
    )
    assert incorrecto.status_code == 401


def test_jwt_protege_endpoints(cliente):
    """Verifica que los endpoints protegidos rechacen peticiones sin token."""
    sin_token = cliente.get("/api/v1/estudiantes")
    assert sin_token.status_code == 401

    sin_token_dashboard = cliente.get("/api/v1/reportes/dashboard")
    assert sin_token_dashboard.status_code == 401


def test_jwt_rechaza_token_invalido(cliente):
    """Verifica que un token adulterado sea rechazado."""
    headers_falsos = {"Authorization": "Bearer token-inventado-12345"}
    respuesta = cliente.get("/api/v1/estudiantes", headers=headers_falsos)
    assert respuesta.status_code == 401


def test_rbac_docente_no_puede_crear_estudiante(cliente, headers_docente):
    """Verifica que un docente no puede crear estudiantes (solo ADMIN)."""
    nuevo = {
        "cuenta": "20269999",
        "nombres": "Test",
        "apellidos": "RBAC",
        "correo": "rbac@universidad.edu",
        "fecha_nacimiento": "2004-06-15",
        "carrera_id": 1,
        "estado": "ACTIVO",
    }
    respuesta = cliente.post("/api/v1/estudiantes", json=nuevo, headers=headers_docente)
    assert respuesta.status_code == 403
    assert "permiso" in respuesta.json()["detail"].lower()


def test_endpoint_yo_devuelve_perfil(cliente, headers_admin):
    """Verifica que GET /auth/yo devuelve el perfil del token activo."""
    respuesta = cliente.get("/api/v1/auth/yo", headers=headers_admin)
    assert respuesta.status_code == 200
    assert respuesta.json()["rol"] == "ADMIN"
    assert respuesta.json()["usuario"] == "admin"


def test_datos_iniciales_y_relaciones(cliente, headers_admin):
    respuesta = cliente.get("/api/v1/secciones", headers=headers_admin)
    assert respuesta.status_code == 200
    assert len(respuesta.json()) == 5
    assert respuesta.json()[0]["asignatura_codigo"]
    assert "cupos_disponibles" in respuesta.json()[0]


def test_crear_y_consultar_estudiante(cliente, headers_admin):
    nuevo = {
        "cuenta": "20262020",
        "nombres": "Pedro",
        "apellidos": "Castillo",
        "correo": "pedro@universidad.edu",
        "telefono": "9999-2020",
        "fecha_nacimiento": "2004-06-15",
        "carrera_id": 1,
        "estado": "ACTIVO",
    }
    creada = cliente.post("/api/v1/estudiantes", json=nuevo, headers=headers_admin)
    assert creada.status_code == 201
    estudiante_id = creada.json()["id"]
    assert creada.json()["carrera_codigo"] == "IS"

    consulta = cliente.get(f"/api/v1/estudiantes/{estudiante_id}", headers=headers_admin)
    assert consulta.status_code == 200
    assert consulta.json()["cuenta"] == "20262020"


def test_rechazar_cuenta_duplicada(cliente, headers_admin):
    duplicado = {
        "cuenta": "20261001",
        "nombres": "Otra",
        "apellidos": "Persona",
        "correo": "otra@universidad.edu",
        "fecha_nacimiento": "2003-01-01",
        "carrera_id": 1,
        "estado": "ACTIVO",
    }
    respuesta = cliente.post("/api/v1/estudiantes", json=duplicado, headers=headers_admin)
    assert respuesta.status_code == 409


def test_matricula_valida_y_duplicada(cliente, headers_admin):
    # Ana aprobó IS-110 y puede matricular Bases de Datos I, que lo exige.
    respuesta = cliente.post(
        "/api/v1/matriculas", json={"estudiante_id": 1, "seccion_id": 3},
        headers=headers_admin,
    )
    assert respuesta.status_code == 201
    assert respuesta.json()["asignatura_codigo"] == "IS-220"

    repetida = cliente.post(
        "/api/v1/matriculas", json={"estudiante_id": 1, "seccion_id": 3},
        headers=headers_admin,
    )
    assert repetida.status_code == 409


def test_rechazar_requisito_pendiente(cliente, headers_admin):
    # Sofía no tiene aprobada Programación I.
    respuesta = cliente.post(
        "/api/v1/matriculas", json={"estudiante_id": 3, "seccion_id": 2},
        headers=headers_admin,
    )
    assert respuesta.status_code == 409
    assert "requisito" in respuesta.json()["detail"].lower()


def test_rechazar_choque_de_horario(cliente, headers_admin):
    nueva_seccion = {
        "codigo": "0800",
        "asignatura_id": 1,
        "docente_id": 2,
        "periodo_id": 2,
        "aula_id": 3,
        "dias": "LU-MI",
        "hora_inicio": "08:00",
        "hora_fin": "10:00",
        "cupo_maximo": 30,
        "estado": "ABIERTA",
    }
    seccion = cliente.post("/api/v1/secciones", json=nueva_seccion, headers=headers_admin)
    assert seccion.status_code == 201

    respuesta = cliente.post(
        "/api/v1/matriculas",
        json={"estudiante_id": 1, "seccion_id": seccion.json()["id"]},
        headers=headers_admin,
    )
    assert respuesta.status_code == 409
    assert "choque" in respuesta.json()["detail"].lower()


def test_calcular_nota_y_actualizar_estado(cliente, headers_admin):
    respuesta = cliente.put(
        "/api/v1/calificaciones/matricula/3",
        json={
            "primer_parcial": 80,
            "segundo_parcial": 70,
            "tercer_parcial": 60,
            "observacion": "Promedio calculado por la API",
        },
        headers=headers_admin,
    )
    assert respuesta.status_code == 200
    assert respuesta.json()["nota_final"] == 70
    assert respuesta.json()["resultado"] == "APROBADA"

    matricula = cliente.get("/api/v1/matriculas/3", headers=headers_admin)
    assert matricula.json()["estado"] == "APROBADA"


def test_cancelar_matricula_libera_cupo(cliente, headers_admin):
    antes = cliente.get("/api/v1/secciones/2", headers=headers_admin).json()["cupos_disponibles"]
    cancelada = cliente.patch("/api/v1/matriculas/3/cancelar", headers=headers_admin)
    assert cancelada.status_code == 200
    despues = cliente.get("/api/v1/secciones/2", headers=headers_admin).json()["cupos_disponibles"]
    assert despues == antes + 1


def test_reportes_de_historial_y_lista(cliente, headers_admin):
    historial = cliente.get("/api/v1/reportes/historial-estudiante/1", headers=headers_admin)
    assert historial.status_code == 200
    assert historial.json()["resumen"]["unidades_valorativas_aprobadas"] == 4

    lista = cliente.get("/api/v1/reportes/lista-seccion/2", headers=headers_admin)
    assert lista.status_code == 200
    assert lista.json()["cantidad_matriculados"] == 2


def test_validacion_pydantic_devuelve_422(cliente, headers_admin):
    invalido = {
        "cuenta": "12345",
        "nombres": "A",
        "apellidos": "B",
        "correo": "esto-no-es-correo",
        "fecha_nacimiento": "2030-01-01",
        "carrera_id": 1,
    }
    respuesta = cliente.post("/api/v1/estudiantes", json=invalido, headers=headers_admin)
    assert respuesta.status_code == 422


def test_matriculas_de_estudiante_reto_opcional(cliente, headers_admin):
    # Estudiante 1 (Ana) tiene matrículas en la BD inicial
    respuesta = cliente.get("/api/v1/estudiantes/1/matriculas", headers=headers_admin)
    assert respuesta.status_code == 200
    datos = respuesta.json()
    assert isinstance(datos, list)
    assert len(datos) > 0
    assert "asignatura_nombre" in datos[0]
    assert "seccion_codigo" in datos[0]

    # Estudiante inexistente devuelve 404
    respuesta_404 = cliente.get("/api/v1/estudiantes/9999/matriculas", headers=headers_admin)
    assert respuesta_404.status_code == 404


def test_secciones_de_docente(cliente, headers_admin):
    # Docente 1 tiene secciones asignadas en los datos iniciales
    respuesta = cliente.get("/api/v1/docentes/1/secciones", headers=headers_admin)
    assert respuesta.status_code == 200
    datos = respuesta.json()
    assert isinstance(datos, list)
    assert len(datos) > 0
    assert "asignatura_nombre" in datos[0]
    assert "seccion_codigo" in datos[0]
    assert "cupos_disponibles" in datos[0]

    # Docente inexistente devuelve 404
    respuesta_404 = cliente.get("/api/v1/docentes/9999/secciones", headers=headers_admin)
    assert respuesta_404.status_code == 404


def test_filtro_docentes_por_especialidad(cliente, headers_admin):
    respuesta = cliente.get(
        "/api/v1/docentes?especialidad=Software", headers=headers_admin
    )
    assert respuesta.status_code == 200
    datos = respuesta.json()
    assert isinstance(datos, list)
    assert all("Software" in d["especialidad"] for d in datos)


def test_modulo_matriculas_busqueda_y_detalles(cliente, headers_admin):
    # Probar que listar_matriculas incluye los campos extendidos y soporta búsqueda
    respuesta = cliente.get("/api/v1/matriculas?buscar=Ana", headers=headers_admin)
    assert respuesta.status_code == 200
    datos = respuesta.json()
    assert len(datos) >= 1
    primera = datos[0]
    assert "estudiante_cuenta" in primera
    assert "estudiante_nombre" in primera
    assert "horario" in primera
    assert "docente_nombre" in primera


def test_rechazar_dos_secciones_misma_asignatura(cliente, headers_admin):
    # Ana ya está matriculada en la sección 2 (IS-210, Programación II en periodo 2).
    # Creamos otra sección de IS-210 en el mismo período a diferente hora:
    otra_seccion = {
        "codigo": "1100",
        "asignatura_id": 2,
        "docente_id": 1,
        "periodo_id": 2,
        "aula_id": 1,
        "dias": "MA-JU",
        "hora_inicio": "11:00",
        "hora_fin": "13:00",
        "cupo_maximo": 20,
        "estado": "ABIERTA",
    }
    creada = cliente.post("/api/v1/secciones", json=otra_seccion, headers=headers_admin)
    assert creada.status_code == 201

    # Intentar matricular a Ana en esta segunda sección de la misma asignatura en el mismo período
    respuesta = cliente.post(
        "/api/v1/matriculas",
        json={"estudiante_id": 1, "seccion_id": creada.json()["id"]},
        headers=headers_admin,
    )
    assert respuesta.status_code == 409
    assert "ya tiene matriculada esta asignatura" in respuesta.json()["detail"].lower()


def test_eliminar_matricula_rbac(cliente, headers_admin, headers_docente):
    # Un docente NO puede eliminar matrículas
    sin_permiso = cliente.delete("/api/v1/matriculas/4", headers=headers_docente)
    assert sin_permiso.status_code == 403

    # El ADMIN sí puede eliminarla
    con_permiso = cliente.delete("/api/v1/matriculas/4", headers=headers_admin)
    assert con_permiso.status_code == 200
    assert "eliminadas" in con_permiso.json()["mensaje"].lower()


def test_modulo_secciones_busqueda_y_gestion(cliente, headers_admin):
    # Probar búsqueda por código de sección
    res_codigo = cliente.get("/api/v1/secciones?buscar=0700", headers=headers_admin)
    assert res_codigo.status_code == 200
    secciones = res_codigo.json()
    assert len(secciones) > 0
    assert any("0700" in s["codigo"] for s in secciones)

    # Probar búsqueda por nombre de asignatura
    res_asig = cliente.get("/api/v1/secciones?buscar=Programación", headers=headers_admin)
    assert res_asig.status_code == 200
    assert len(res_asig.json()) > 0

    # Probar crear sección válida
    nueva = {
        "codigo": "TEST-1",
        "asignatura_id": 1,
        "docente_id": 1,
        "periodo_id": 1,
        "aula_id": 1,
        "dias": "VI",
        "hora_inicio": "16:00",
        "hora_fin": "18:00",
        "cupo_maximo": 25,
        "estado": "ABIERTA",
    }
    creada = cliente.post("/api/v1/secciones", json=nueva, headers=headers_admin)
    assert creada.status_code == 201
    sec_id = creada.json()["id"]

    # Probar actualizar la sección (dentro de la capacidad de 30 del aula 1)
    nueva["cupo_maximo"] = 28
    actualizada = cliente.put(f"/api/v1/secciones/{sec_id}", json=nueva, headers=headers_admin)
    assert actualizada.status_code == 200
    assert actualizada.json()["cupo_maximo"] == 28

    # Probar eliminar la sección recién creada (sin matrículas)
    eliminada = cliente.delete(f"/api/v1/secciones/{sec_id}", headers=headers_admin)
    assert eliminada.status_code == 200
    assert "correctamente" in eliminada.json()["mensaje"].lower()



def test_rechazar_asignatura_ya_aprobada(cliente, headers_admin):
    # Ana (id=1) ya aprobó IS-110 en el período 1. Creamos una sección en período 2 sin choque de horario.
    nueva_seccion = {
        "codigo": "1900",
        "asignatura_id": 1,
        "docente_id": 2,
        "periodo_id": 2,
        "aula_id": 3,
        "dias": "VI",
        "hora_inicio": "15:00",
        "hora_fin": "17:00",
        "cupo_maximo": 25,
        "estado": "ABIERTA",
    }
    seccion = cliente.post("/api/v1/secciones", json=nueva_seccion, headers=headers_admin)
    assert seccion.status_code == 201

    respuesta = cliente.post(
        "/api/v1/matriculas",
        json={"estudiante_id": 1, "seccion_id": seccion.json()["id"]},
        headers=headers_admin,
    )
    assert respuesta.status_code == 409
    assert "ya aprobó" in respuesta.json()["detail"].lower()


def test_gestion_usuarios_y_cambio_clave(cliente, headers_admin, headers_docente):
    # Docente no puede listar ni crear usuarios
    assert cliente.get("/api/v1/auth/usuarios", headers=headers_docente).status_code == 403

    # Admin lista usuarios iniciales
    lista = cliente.get("/api/v1/auth/usuarios", headers=headers_admin)
    assert lista.status_code == 200
    assert len(lista.json()) >= 2

    # Admin crea nuevo usuario docente
    creado = cliente.post(
        "/api/v1/auth/usuarios",
        json={
            "usuario": "docente2",
            "nombre_completo": "Laura Gómez",
            "clave": "clave123",
            "rol": "DOCENTE",
        },
        headers=headers_admin,
    )
    assert creado.status_code == 201
    nuevo_id = creado.json()["id"]

    # Login con el nuevo usuario
    login = cliente.post(
        "/api/v1/auth/login",
        json={"usuario": "docente2", "clave": "clave123"},
    )
    assert login.status_code == 200
    token_nuevo = login.json()["access_token"]
    headers_nuevo = {"Authorization": f"Bearer {token_nuevo}"}

    # Cambiar su propia contraseña
    cambio = cliente.post(
        "/api/v1/auth/cambiar-clave",
        json={"clave_actual": "clave123", "clave_nueva": "nueva456"},
        headers=headers_nuevo,
    )
    assert cambio.status_code == 200

    # Verificar login con nueva contraseña
    login2 = cliente.post(
        "/api/v1/auth/login",
        json={"usuario": "docente2", "clave": "nueva456"},
    )
    assert login2.status_code == 200

    # Admin desactiva el usuario
    desact = cliente.patch(
        f"/api/v1/auth/usuarios/{nuevo_id}/estado",
        headers=headers_admin,
    )
    assert desact.status_code == 200
    assert desact.json()["activo"] is False


def test_resumen_carreras(cliente, headers_admin):
    respuesta = cliente.get("/api/v1/reportes/resumen-carreras", headers=headers_admin)
    assert respuesta.status_code == 200
    datos = respuesta.json()
    assert isinstance(datos, list)
    assert len(datos) >= 2
    assert "estudiantes_activos" in datos[0]
    assert "asignaturas_activas" in datos[0]

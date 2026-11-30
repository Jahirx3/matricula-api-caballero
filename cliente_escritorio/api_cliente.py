"""Cliente HTTP hacia la API del Sistema Académico.

Aplica el patrón de diseño Singleton: sin importar cuántas ventanas de la
aplicación necesiten hablar con la API, todas comparten la misma instancia
de ClienteAPI (y por lo tanto la misma sesión HTTP). Esto se explica en
clase junto con UML avanzado / patrones de diseño (Parcial I).
"""

from __future__ import annotations

import requests

BASE_URL = "http://127.0.0.1:8000/api/v1"


class ClienteAPI:
    _instancia: "ClienteAPI | None" = None

    def __new__(cls, *args, **kwargs):
        if cls._instancia is None:
            cls._instancia = super().__new__(cls)
            cls._instancia._inicializado = False
        return cls._instancia

    def __init__(self, base_url: str = BASE_URL):
        if self._inicializado:
            return
        self.base_url = base_url
        self.sesion = requests.Session()
        self.usuario_actual: dict | None = None
        self._inicializado = True

    # ---- Autenticación -------------------------------------------------
    def iniciar_sesion(self, usuario: str, clave: str) -> dict:
        respuesta = self.sesion.post(
            f"{self.base_url}/auth/login",
            json={"usuario": usuario, "clave": clave},
            timeout=5,
        )
        respuesta.raise_for_status()
        self.usuario_actual = respuesta.json()
        token = self.usuario_actual.get("access_token")
        if token:
            self.sesion.headers.update({"Authorization": f"Bearer {token}"})
        return self.usuario_actual

    def cerrar_sesion(self) -> None:
        self.usuario_actual = None
        self.sesion.headers.pop("Authorization", None)

    # ---- Reportes / dashboard -------------------------------------------
    def obtener_dashboard(self) -> dict:
        respuesta = self.sesion.get(f"{self.base_url}/reportes/dashboard", timeout=5)
        respuesta.raise_for_status()
        return respuesta.json()

    # ---- Estudiantes -----------------------------------------------------
    def listar_estudiantes(self, buscar: str | None = None) -> list[dict]:
        parametros = {"buscar": buscar} if buscar else {}
        respuesta = self.sesion.get(
            f"{self.base_url}/estudiantes", params=parametros, timeout=5
        )
        respuesta.raise_for_status()
        return respuesta.json()

    # ---- Matrículas ------------------------------------------------------
    def listar_matriculas(
        self,
        buscar: str | None = None,
        estudiante_id: int | None = None,
        seccion_id: int | None = None,
        periodo_id: int | None = None,
        estado: str | None = None,
    ) -> list[dict]:
        parametros = {}
        if buscar:
            parametros["buscar"] = buscar
        if estudiante_id:
            parametros["estudiante_id"] = estudiante_id
        if seccion_id:
            parametros["seccion_id"] = seccion_id
        if periodo_id:
            parametros["periodo_id"] = periodo_id
        if estado:
            parametros["estado"] = estado
        respuesta = self.sesion.get(
            f"{self.base_url}/matriculas", params=parametros, timeout=5
        )
        respuesta.raise_for_status()
        return respuesta.json()

    def crear_matricula(self, estudiante_id: int, seccion_id: int) -> dict:
        respuesta = self.sesion.post(
            f"{self.base_url}/matriculas",
            json={"estudiante_id": estudiante_id, "seccion_id": seccion_id},
            timeout=5,
        )
        respuesta.raise_for_status()
        return respuesta.json()

    def cancelar_matricula(self, matricula_id: int) -> dict:
        respuesta = self.sesion.patch(
            f"{self.base_url}/matriculas/{matricula_id}/cancelar",
            timeout=5,
        )
        respuesta.raise_for_status()
        return respuesta.json()

    # ---- Secciones -------------------------------------------------------
    def listar_secciones(
        self,
        buscar: str | None = None,
        asignatura_id: int | None = None,
        docente_id: int | None = None,
        periodo_id: int | None = None,
        estado: str | None = None,
        solo_con_cupo: bool = False,
    ) -> list[dict]:
        parametros = {}
        if buscar:
            parametros["buscar"] = buscar
        if asignatura_id:
            parametros["asignatura_id"] = asignatura_id
        if docente_id:
            parametros["docente_id"] = docente_id
        if periodo_id:
            parametros["periodo_id"] = periodo_id
        if estado:
            parametros["estado"] = estado
        if solo_con_cupo:
            parametros["solo_con_cupo"] = "true"
        respuesta = self.sesion.get(
            f"{self.base_url}/secciones", params=parametros, timeout=5
        )
        respuesta.raise_for_status()
        return respuesta.json()

    def crear_seccion(self, datos: dict) -> dict:
        respuesta = self.sesion.post(
            f"{self.base_url}/secciones", json=datos, timeout=5
        )
        respuesta.raise_for_status()
        return respuesta.json()

    def actualizar_seccion(self, seccion_id: int, datos: dict) -> dict:
        respuesta = self.sesion.put(
            f"{self.base_url}/secciones/{seccion_id}", json=datos, timeout=5
        )
        respuesta.raise_for_status()
        return respuesta.json()

    def eliminar_seccion(self, seccion_id: int) -> dict:
        respuesta = self.sesion.delete(
            f"{self.base_url}/secciones/{seccion_id}", timeout=5
        )
        respuesta.raise_for_status()
        return respuesta.json()


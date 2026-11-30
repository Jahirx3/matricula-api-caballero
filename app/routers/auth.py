import sqlite3

from fastapi import APIRouter, Depends, HTTPException, status

from app.database import conexion_lectura, hash_clave, transaccion
from app.helpers import filas_a_lista, obtener_o_404
from app.schemas import (
    CambioClaveEntrada,
    MensajeRespuesta,
    UsuarioCrear,
    UsuarioListadoRespuesta,
    UsuarioLogin,
    UsuarioLoginRespuesta,
    UsuarioRespuesta,
)
from app.security import crear_token_acceso, obtener_usuario_actual, requerir_rol


router = APIRouter(prefix="/auth", tags=["Autenticación"])


@router.post("/login", response_model=UsuarioLoginRespuesta)
def iniciar_sesion(datos: UsuarioLogin):
    """VALIDAR
    """
    with conexion_lectura() as conexion:
        fila = conexion.execute(
            "SELECT * FROM usuarios WHERE usuario = ?", (datos.usuario,)
        ).fetchone()

    if fila is None or fila["clave_hash"] != hash_clave(datos.clave):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario o contraseña incorrectos",
        )

    if not fila["activo"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Este usuario está inactivo",
        )

    # Creamos el token JWT con los datos relevantes del usuario
    token = crear_token_acceso({
        "sub": fila["usuario"],
        "id": fila["id"],
        "rol": fila["rol"],
        "nombre": fila["nombre_completo"],
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "id": fila["id"],
        "usuario": fila["usuario"],
        "nombre_completo": fila["nombre_completo"],
        "rol": fila["rol"],
    }


@router.get("/yo", response_model=UsuarioRespuesta)
def obtener_perfil_actual(usuario: dict = Depends(obtener_usuario_actual)):
    """Retorna la información del usuario actualmente autenticado mediante su token JWT.

    Permite al frontend validar si la sesión sigue activa al recargar la aplicación.
    """
    return usuario


@router.post("/cambiar-clave", response_model=MensajeRespuesta)
def cambiar_clave(
    datos: CambioClaveEntrada,
    usuario: dict = Depends(obtener_usuario_actual),
):
    """Permite al usuario autenticado actualizar su propia contraseña."""
    with transaccion() as conexion:
        fila = conexion.execute(
            "SELECT id, clave_hash FROM usuarios WHERE id = ?", (usuario["id"],)
        ).fetchone()
        if fila is None or fila["clave_hash"] != hash_clave(datos.clave_actual):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="La contraseña actual es incorrecta.",
            )
        if datos.clave_actual == datos.clave_nueva:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="La nueva contraseña debe ser distinta a la actual.",
            )
        conexion.execute(
            "UPDATE usuarios SET clave_hash = ? WHERE id = ?",
            (hash_clave(datos.clave_nueva), usuario["id"]),
        )
    return {"mensaje": "Contraseña actualizada correctamente."}


@router.get(
    "/usuarios",
    response_model=list[UsuarioListadoRespuesta],
    dependencies=[Depends(requerir_rol("ADMIN"))],
)
def listar_usuarios():
    """Lista los usuarios del sistema (solo ADMIN)."""
    with conexion_lectura() as conexion:
        filas = conexion.execute(
            """
            SELECT id, usuario, nombre_completo, rol, activo, creado_en
            FROM usuarios
            ORDER BY rol, usuario
            """
        ).fetchall()
    return filas_a_lista(filas)


@router.post(
    "/usuarios",
    response_model=UsuarioListadoRespuesta,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(requerir_rol("ADMIN"))],
)
def crear_usuario(datos: UsuarioCrear):
    """Crea un nuevo usuario del sistema (solo ADMIN)."""
    try:
        with transaccion() as conexion:
            cursor = conexion.execute(
                """
                INSERT INTO usuarios (usuario, nombre_completo, clave_hash, rol, activo)
                VALUES (?, ?, ?, ?, ?)
                """,
                (
                    datos.usuario.lower(),
                    datos.nombre_completo,
                    hash_clave(datos.clave),
                    datos.rol,
                    1 if datos.activo else 0,
                ),
            )
            fila = conexion.execute(
                """
                SELECT id, usuario, nombre_completo, rol, activo, creado_en
                FROM usuarios WHERE id = ?
                """,
                (cursor.lastrowid,),
            ).fetchone()
            return dict(fila)
    except sqlite3.IntegrityError as error:
        raise HTTPException(409, "El nombre de usuario ya existe.") from error


@router.patch(
    "/usuarios/{usuario_id}/estado",
    response_model=UsuarioListadoRespuesta,
    dependencies=[Depends(requerir_rol("ADMIN"))],
)
def cambiar_estado_usuario(
    usuario_id: int,
    usuario_actual: dict = Depends(obtener_usuario_actual),
):
    """Activa o desactiva un usuario del sistema (solo ADMIN)."""
    if usuario_id == usuario_actual["id"]:
        raise HTTPException(409, "No puedes desactivar tu propio usuario activo.")
    with transaccion() as conexion:
        fila = obtener_o_404(conexion, "usuarios", usuario_id, "Usuario")
        nuevo_estado = 0 if fila["activo"] else 1
        conexion.execute(
            "UPDATE usuarios SET activo = ? WHERE id = ?",
            (nuevo_estado, usuario_id),
        )
        actualizado = conexion.execute(
            """
            SELECT id, usuario, nombre_completo, rol, activo, creado_en
            FROM usuarios WHERE id = ?
            """,
            (usuario_id,),
        ).fetchone()
        return dict(actualizado)

from pydantic import BaseModel
from typing import Optional
from datetime import datetime

# ── PROYECTOS ──
class ProyectoCreate(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    tecnologia: Optional[str] = None

class ProyectoResponse(ProyectoCreate):
    id: int
    completado: bool
    creado_en: datetime

    class Config:
        from_attributes = True

# ── TAREAS ──
class TareaCreate(BaseModel):
    titulo: str
    prioridad: Optional[str] = "media"
    estado: Optional[str] = "pendiente"
    tecnologia: Optional[str] = None
    proyecto_id: Optional[int] = None

class TareaUpdate(BaseModel):
    titulo: Optional[str] = None
    prioridad: Optional[str] = None
    estado: Optional[str] = None
    tecnologia: Optional[str] = None

class TareaResponse(TareaCreate):
    id: int
    creado_en: datetime

    class Config:
        from_attributes = True
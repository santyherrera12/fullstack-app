from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func
from backend.database import Base

class Proyecto(Base):
    __tablename__ = "proyectos"

    id          = Column(Integer, primary_key=True, index=True)
    nombre      = Column(String, nullable=False)
    descripcion = Column(String)
    tecnologia  = Column(String)
    completado  = Column(Boolean, default=False)
    creado_en   = Column(DateTime, server_default=func.now())

class Tarea(Base):
    __tablename__ = "tareas"

    id           = Column(Integer, primary_key=True, index=True)
    titulo       = Column(String, nullable=False)
    prioridad    = Column(String, default="media")
    estado       = Column(String, default="pendiente")
    tecnologia   = Column(String)
    proyecto_id  = Column(Integer, nullable=True)
    creado_en    = Column(DateTime, server_default=func.now())
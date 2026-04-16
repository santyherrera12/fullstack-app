from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import Proyecto, Tarea
from backend.schemas import ProyectoCreate, ProyectoResponse, TareaCreate, TareaUpdate, TareaResponse
from typing import List

router = APIRouter()

# ── PROYECTOS ──
@router.get("/proyectos", response_model=List[ProyectoResponse])
def listar_proyectos(db: Session = Depends(get_db)):
    return db.query(Proyecto).all()

@router.post("/proyectos", response_model=ProyectoResponse, status_code=201)
def crear_proyecto(proyecto: ProyectoCreate, db: Session = Depends(get_db)):
    nuevo = Proyecto(**proyecto.model_dump())
    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    return nuevo

@router.delete("/proyectos/{id}", status_code=204)
def eliminar_proyecto(id: int, db: Session = Depends(get_db)):
    proyecto = db.query(Proyecto).filter(Proyecto.id == id).first()
    if not proyecto:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")
    db.delete(proyecto)
    db.commit()

# ── TAREAS ──
@router.get("/tareas", response_model=List[TareaResponse])
def listar_tareas(db: Session = Depends(get_db)):
    return db.query(Tarea).order_by(Tarea.id.desc()).all()

@router.post("/tareas", response_model=TareaResponse, status_code=201)
def crear_tarea(tarea: TareaCreate, db: Session = Depends(get_db)):
    nueva = Tarea(**tarea.model_dump())
    db.add(nueva)
    db.commit()
    db.refresh(nueva)
    return nueva

@router.put("/tareas/{id}", response_model=TareaResponse)
def actualizar_tarea(id: int, datos: TareaUpdate, db: Session = Depends(get_db)):
    tarea = db.query(Tarea).filter(Tarea.id == id).first()
    if not tarea:
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    for campo, valor in datos.model_dump(exclude_unset=True).items():
        setattr(tarea, campo, valor)
    db.commit()
    db.refresh(tarea)
    return tarea

@router.delete("/tareas/{id}", status_code=204)
def eliminar_tarea(id: int, db: Session = Depends(get_db)):
    tarea = db.query(Tarea).filter(Tarea.id == id).first()
    if not tarea:
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    db.delete(tarea)
    db.commit()
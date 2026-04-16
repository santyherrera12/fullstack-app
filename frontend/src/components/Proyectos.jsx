import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://localhost:8000'
const TECNOLOGIAS = ['Python', 'SQL', 'Docker', 'Spark', 'dbt', 'FastAPI', 'React', 'Kafka']

function Proyectos() {
  const [proyectos, setProyectos] = useState([])
  const [loading, setLoading] = useState(true)
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [tecnologia, setTecnologia] = useState('')

  useEffect(() => {
    cargarProyectos()
  }, [])

  async function cargarProyectos() {
    try {
      const res = await axios.get(`${API}/proyectos`)
      setProyectos(res.data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function crearProyecto() {
    if (!nombre.trim()) return
    try {
      const res = await axios.post(`${API}/proyectos`, {
        nombre, descripcion: descripcion || null, tecnologia: tecnologia || null
      })
      setProyectos([res.data, ...proyectos])
      setNombre('')
      setDescripcion('')
      setTecnologia('')
    } catch (e) { console.error(e) }
  }

  async function eliminarProyecto(id) {
    try {
      await axios.delete(`${API}/proyectos/${id}`)
      setProyectos(proyectos.filter(p => p.id !== id))
    } catch (e) { console.error(e) }
  }

  return (
    <div>
      <h2 className="section-title">📁 Proyectos</h2>

      <div className="form-card">
        <input
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && crearProyecto()}
          placeholder="Nombre del proyecto... Ej: ETL Pipeline Ventas"
          style={{ minWidth: '240px' }}
        />
        <input
          value={descripcion}
          onChange={e => setDescripcion(e.target.value)}
          placeholder="Descripción (opcional)"
        />
        <select value={tecnologia} onChange={e => setTecnologia(e.target.value)}>
          <option value="">Tecnología principal</option>
          {TECNOLOGIAS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <button className="btn-add" onClick={crearProyecto}>+ Añadir</button>
      </div>

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : proyectos.length === 0 ? (
        <div className="empty">No hay proyectos. ¡Crea el primero!</div>
      ) : (
        <div className="items-list">
          {proyectos.map(p => (
            <div key={p.id} className="item-card">
              <div style={{ flex: 1 }}>
                <div className="item-title">{p.nombre}</div>
                {p.descripcion && (
                  <div className="item-sub">{p.descripcion}</div>
                )}
              </div>
              {p.tecnologia && (
                <span className="badge badge-tech">{p.tecnologia}</span>
              )}
              <span style={{ fontSize: '0.72rem', color: '#4b5563' }}>
                {new Date(p.creado_en).toLocaleDateString('es-ES')}
              </span>
              <button className="btn-delete" onClick={() => eliminarProyecto(p.id)}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Proyectos
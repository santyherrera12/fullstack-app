import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://localhost:8000'

const TECNOLOGIAS = ['Python', 'SQL', 'Docker', 'Spark', 'dbt', 'FastAPI', 'React', 'Kafka']

function Tareas() {
  const [tareas, setTareas] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState('todas')
  const [titulo, setTitulo] = useState('')
  const [prioridad, setPrioridad] = useState('media')
  const [tecnologia, setTecnologia] = useState('')

  useEffect(() => {
    cargarTareas()
  }, [])

  async function cargarTareas() {
    try {
      const res = await axios.get(`${API}/tareas`)
      setTareas(res.data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function crearTarea() {
    if (!titulo.trim()) return
    try {
      const res = await axios.post(`${API}/tareas`, {
        titulo, prioridad, tecnologia: tecnologia || null
      })
      setTareas([res.data, ...tareas])
      setTitulo('')
      setTecnologia('')
    } catch (e) { console.error(e) }
  }

  async function cambiarEstado(tarea) {
    const nuevoEstado = tarea.estado === 'completada' ? 'pendiente' : 'completada'
    try {
      const res = await axios.put(`${API}/tareas/${tarea.id}`, { estado: nuevoEstado })
      setTareas(tareas.map(t => t.id === tarea.id ? res.data : t))
    } catch (e) { console.error(e) }
  }

  async function eliminarTarea(id) {
    try {
      await axios.delete(`${API}/tareas/${id}`)
      setTareas(tareas.filter(t => t.id !== id))
    } catch (e) { console.error(e) }
  }

  const filtradas = tareas.filter(t => {
    if (filtro === 'pendientes') return t.estado !== 'completada'
    if (filtro === 'completadas') return t.estado === 'completada'
    return true
  })

  return (
    <div>
      <h2 className="section-title">📋 Tareas</h2>

      <div className="form-card">
        <input
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && crearTarea()}
          placeholder="Nueva tarea... Ej: Construir pipeline ETL"
        />
        <select value={prioridad} onChange={e => setPrioridad(e.target.value)}>
          <option value="alta">🔴 Alta</option>
          <option value="media">🟡 Media</option>
          <option value="baja">🟢 Baja</option>
        </select>
        <select value={tecnologia} onChange={e => setTecnologia(e.target.value)}>
          <option value="">Tecnología</option>
          {TECNOLOGIAS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <button className="btn-add" onClick={crearTarea}>+ Añadir</button>
      </div>

      <div className="filters">
        {['todas', 'pendientes', 'completadas'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filtro === f ? 'active' : ''}`}
            onClick={() => setFiltro(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: '0.78rem', color: '#4b5563' }}>
          {filtradas.length} tareas
        </span>
      </div>

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : filtradas.length === 0 ? (
        <div className="empty">No hay tareas. ¡Añade la primera!</div>
      ) : (
        <div className="items-list">
          {filtradas.map(tarea => (
            <div key={tarea.id} className={`item-card ${tarea.estado === 'completada' ? 'completada' : ''}`}>
              <div style={{ flex: 1 }}>
                <div className="item-title">{tarea.titulo}</div>
                <div className="item-sub">
                  {tarea.tecnologia && <span className="badge badge-tech" style={{ marginRight: '6px' }}>{tarea.tecnologia}</span>}
                </div>
              </div>
              <span className={`badge badge-${tarea.prioridad}`}>{tarea.prioridad}</span>
              <button className="btn-estado" onClick={() => cambiarEstado(tarea)}>
                {tarea.estado === 'completada' ? '↩ Reabrir' : '✓ Completar'}
              </button>
              <button className="btn-delete" onClick={() => eliminarTarea(tarea.id)}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Tareas
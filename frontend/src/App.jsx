import { useState } from 'react'
import Proyectos from './components/Proyectos'
import Tareas from './components/Tareas'
import './App.css'

function App() {
  const [vista, setVista] = useState('tareas')

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand">
          <span>⚡</span>
          <div>
            <h1>DataFlow</h1>
            <p>Gestor de proyectos de Data Engineering</p>
          </div>
        </div>
        <nav className="header-nav">
          <button
            className={`nav-btn ${vista === 'tareas' ? 'active' : ''}`}
            onClick={() => setVista('tareas')}
          >
            📋 Tareas
          </button>
          <button
            className={`nav-btn ${vista === 'proyectos' ? 'active' : ''}`}
            onClick={() => setVista('proyectos')}
          >
            📁 Proyectos
          </button>
        </nav>
      </header>

      <main className="main">
        {vista === 'tareas' ? <Tareas /> : <Proyectos />}
      </main>
    </div>
  )
}

export default App

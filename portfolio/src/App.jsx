import { useState } from 'react'
import { profile, skills, projects } from './data.js'

const filters = ['Все', ...new Set(projects.map((p) => p.type))]

export default function App() {
  const [filter, setFilter] = useState('Все')
  const visible = projects.filter((p) => filter === 'Все' || p.type === filter)

  return (
    <main>
      <header>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p>{profile.about}</p>
        <a className="button" href={`mailto:${profile.email}`}>Написать мне</a>
      </header>

      <section>
        <h2>Проекты</h2>
        <div className="filters">
          {filters.map((f) => (
            <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <ul className="projects">
          {visible.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Навыки</h2>
        <p>{skills.join(', ')}</p>
      </section>
    </main>
  )
}


import { useEffect, useState } from 'react'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProjects() {
      try {
        const response = await fetch(
          'https://api.github.com/users/rasika-tech08/repos?per_page=100&sort=updated'
        )

        if (!response.ok) {
          throw new Error('Unable to load repositories.')
        }

        const data = await response.json()

        if (active) {
          const order = [
  'My-first--project',
  'Scientific Calculator',
  'Retail-Copilot',
  'StudyMate AI',
  'Smart Student Management',
  'Calculator Unit Converter',
  'Number Guessing & Word Counter'
]

const filtered = data.filter(repo => !repo.fork)

filtered.sort((a, b) => {
  const indexA = order.indexOf(a.name)
  const indexB = order.indexOf(b.name)

  return (indexA === -1 ? 999 : indexA) -
         (indexB === -1 ? 999 : indexB)
})

setProjects(filtered)
        }
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProjects()

    return () => {
      active = false
    }
  }, [])

  return (
    <section id="projects" className="projects">
      <p className="intro">MY WORK & CREATIONS</p>
      <h1>Featured Projects</h1>

      <p className="repo-status">
        A collection of my development projects and experiments.
      </p>

      <div className="projects-list">
        {loading && <p>Loading GitHub repositories...</p>}

        {error && (
          <p role="alert">
            {error} Please check your internet connection.
            <br />
            <a href="https://github.com/rasika-tech08"
              target="_blank" rel="noreferrer">
              Visit GitHub Profile ↗
            </a>
          </p>
        )}

        {!loading && !error && projects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <span className="project-number">
              PROJECT / {String(index + 1).padStart(2, '0')}
            </span>

            <h2>{project.name.replace(/[-_]/g, ' ')}</h2>

            <p>
              {project.description ||
                'A development project created as part of my technical learning and exploration.'}
            </p>

            <p className="project-language">
              {project.language || 'Development'} 
              {project.stargazers_count > 0 &&
                ` · ${project.stargazers_count} Stars`}
            </p>

            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
            >
              Explore Repository ↗
            </a>
          </article>
        ))}
      </div>

      <a
        href="https://github.com/rasika-tech08"
        target="_blank"
        rel="noreferrer"
        className="btn primary-btn"
        style={{ marginTop: '30px' }}
      >
        View All GitHub Projects ↗
      </a>
    </section>
  )
}

export default Projects

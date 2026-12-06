
function Skills({ skills }) {
  return (
    <section id="skills" className="skills">
      <p className="intro">MY TECHNICAL TOOLKIT</p>
      <h1>Skills & Technologies</h1>

      <p>
        Technologies and tools I explore while learning and
        building projects.
      </p>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

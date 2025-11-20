import React from 'react'
import StudentCard from './components/StudentCard.jsx'
import { activeStudents, alumni } from './data/students.js'

function mostCommonSkill(allStudents) {
  const freq = {}
  allStudents.forEach(s => {
    s.skills.forEach(skill => {
      const k = skill.trim().toLowerCase()
      freq[k] = (freq[k] || 0) + 1
    })
  })
  const entries = Object.entries(freq)
  if (!entries.length) return '—'
  entries.sort((a,b) => b[1]-a[1])
  return entries[0][0]
}

export default function App() {
  const all = [...activeStudents, ...alumni]
  const total = all.length
  const activeCount = activeStudents.length
  const alumniCount = alumni.length
  const common = mostCommonSkill(all)

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch</p>
      </header>

      <section className="list-section">
        <h2>Active Students</h2>
        <div className="cards">
          {activeStudents.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <section className="list-section">
        <h2>Alumni</h2>
        <div className="cards">
          {alumni.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <section className="stats">
        <h2>Directory Statistics</h2>
        <p><strong>Total Students:</strong> {total}</p>
        <p><strong>Active:</strong> {activeCount} &nbsp;|&nbsp; <strong>Alumni:</strong> {alumniCount}</p>
        <p><strong>Most common skill:</strong> {common}</p>
      </section>

      <footer className="footer">
        <p>© 2025 Student Portal | Full Stack Development</p>
        <p>Contact: admin@school.edu</p>
      </footer>
    </div>
  )
}

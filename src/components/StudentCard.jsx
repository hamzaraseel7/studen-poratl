import React from 'react'

export default function StudentCard({ name, rollNumber, course, email, skills, isActive }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3>{name}</h3>
        <span className={`badge ${isActive ? 'active' : 'inactive'}`}>{isActive ? 'Active' : 'Inactive'}</span>
      </div>
      <p><strong>Roll:</strong> {rollNumber}</p>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>
      <div className="skills">
        {skills && skills.map((s, idx) => (
          <span className="skill" key={rollNumber + '-skill-' + idx}>{s}</span>
        ))}
      </div>
    </article>
  )
}

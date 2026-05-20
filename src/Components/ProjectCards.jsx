import React from 'react'

const ProjectCards = ({ title, desc }) => {
  return (
    <div className="bg-white shadow-lg p-5 rounded-xl">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p>{desc}</p>
    </div>
  )
}

export default ProjectCards
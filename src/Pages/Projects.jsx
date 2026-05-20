import React from 'react'
import ProjectCards from '../components/ProjectCards'

const Projects = () => {

  const myProjects = [
    {
      title: "Portfolio Website",
      desc: "React and Tailwind CSS project"
    },
    {
      title: "Netflix-Clone",
      desc: "HTML, CSS,JAVA SCRIPT project"
    },
    {
      title: "Registration Form",
      desc: "HTML, CSS,JAVA SCRIPT project With Live Excel"
    }
  ]

  return (
    <div className="p-10 grid md:grid-cols-3 gap-5">

      {
        myProjects.map((project, index) => (
          <ProjectCards
            key={index}
            title={project.title}
            desc={project.desc}
             />
        ))
      }

    </div>
  )
}

export default Projects
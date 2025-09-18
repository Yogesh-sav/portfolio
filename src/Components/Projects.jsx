import React from 'react'

const Projects = () => {
  const projectList = [
    {
      title: "Hospital Management System",
      desc: "A web-based project designed to streamline hospital operations by managing patient records, doctor appointments, billing, and staff details in a centralized system. The system helps reduce paperwork, improves efficiency, and ensures quick access to important medical information."
      
    },
    {
      title: "Smart Home Security",
      desc: "The Smart Home System project aims to automate and control household devices for improved comfort, security, and energy efficiency. It allows users to remotely manage lights, fans, appliances, and security systems through a centralized interface, making daily life more convenient and connected.",
      
    },
    {
      title: "Food Waste Management",
      desc: "The Food Waste Management project focuses on reducing and managing food waste efficiently. It tracks, sorts, and processes leftover food to minimize environmental impact, promoting sustainability and responsible consumption.",
      
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projectList.map((proj, index) => (
          <div key={index} className="project-card">
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
            <a href={proj.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects

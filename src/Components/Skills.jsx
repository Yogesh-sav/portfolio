import React from 'react'

const Skills = () => {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Git", "Node.js", "Python", "DSA (Data Structures & Algorithms)"];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <ul className="skill-list">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills

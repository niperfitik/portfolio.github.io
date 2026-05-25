import React from 'react';

const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'TypeScript', level: 85 },
  { name: 'Python', level: 80 },
  { name: 'CSS/SCSS', level: 90 },
  { name: 'Node.js', level: 75 },
];

const Skills = () => (
  <div className="skills-list fade-in-up">
    {skills.map((skill) => {
      const filled = Math.round(skill.level / 10);
      const empty = 10 - filled;
      const bar = '█'.repeat(filled) + '░'.repeat(empty);
      return (
        <div key={skill.name} className="skill-item">
          <span className="skill-name">{skill.name.padEnd(12)}</span>
          <span className="skill-bar">[{bar}] {skill.level}%</span>
        </div>
      );
    })}
  </div>
);

export default () => <Skills />;
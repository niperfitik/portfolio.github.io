import React, { useState } from 'react';
import projectsData from '../data/projects';

const Projects = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="projects-list fade-in-up">
      {projectsData.map((p) => (
        <div key={p.id} className={`project-item ${expanded === p.id ? 'expanded' : ''}`}>
          <div className="project-header" onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
            <span className={`project-marker ${expanded === p.id ? 'open' : ''}`}>›</span>
            <span className="project-filename">{p.title}.md</span>
          </div>
          {expanded === p.id && (
            <div className="project-details">
              <p>{p.description}</p>
              <div className="project-links">
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link">[GitHub]</a>
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="project-link">[Demo]</a>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default React.memo(Projects);
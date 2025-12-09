// components/Skills.js - Fixed Version
import React from 'react';
import './Skills.css';

const Skills = () => {
  const designTools = [
    { name: 'Figma', level: 'Intermediate' },
    { name: 'Adobe XD', level: 'Good' },
    { name: 'Photoshop', level: 'Good' },
    // { name: 'Illustrator', level: 'Intermediate' }
  ];

  const devSkills = [
    { name: 'HTML5', level: 'Intermediate' },
    { name: 'CSS3/SCSS', level: 'Good' },
    // { name: 'JavaScript', level: 'Advanced' },
    // { name: 'React.js', level: 'Advanced' },
    { name: 'Bootstrap', level: 'Good' },
    { name: 'Git/GitHub', level: 'Good' }
  ];

  const softSkills = [
    'UI/UX Design',
    // 'Wireframing',
    // 'Prototyping',
    // 'User Research',
    // 'Responsive Design',
    'Team Collaboration'
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title scroll-animate">Skills</h2>
        
        <div className="row">
          {/* Design Tools Column */}
          <div className="col-md-4 mb-4">
            <div className="skills-card scroll-animate">
              <div className="skills-card-header">
                <div className="skills-icon">🎨</div>
                <h3 className="skills-card-title">Design Tools</h3>
              </div>
              <div className="skills-card-body">
                {designTools.map((tool, index) => (
                  <div className="skill-item" key={index}>
                    <div className="skill-info">
                      <span className="skill-name">{tool.name}</span>
                      <span className={`skill-level ${tool.level.toLowerCase()}`}>
                        {tool.level}
                      </span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ 
                          width: tool.level === 'Intermediate' ? '65%' : 
                                 tool.level === 'Good' ? '60%' : '60%' 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Development Column */}
          <div className="col-md-4 mb-4">
            <div className="skills-card scroll-animate">
              <div className="skills-card-header">
                <div className="skills-icon">💻</div>
                <h3 className="skills-card-title">Development</h3>
              </div>
              <div className="skills-card-body">
                {devSkills.map((skill, index) => (
                  <div className="skill-item" key={index}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className={`skill-level ${skill.level.toLowerCase()}`}>
                        {skill.level}
                      </span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ 
                          width: skill.level === 'Intermediate' ? '70%' : 
                                 skill.level === 'Good' ? '65%' : '70%' 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Soft Skills Column */}
          <div className="col-md-4 mb-4">
            <div className="skills-card scroll-animate">
              <div className="skills-card-header">
                <div className="skills-icon">⭐</div>
                <h3 className="skills-card-title">Software Skills</h3>
              </div>
              <div className="skills-card-body soft-skills">
                <div className="soft-skills-grid">
                  {softSkills.map((skill, index) => (
                    <div className="soft-skill-item" key={index}>
                      <div className="soft-skill-icon">
                        {skill === 'UI/UX Design' && '✨'}
                        {/* {skill === 'Wireframing' && '📐'}
                        {skill === 'Prototyping' && '🔄'}
                        {skill === 'User Research' && '🔍'}
                        {skill === 'Responsive Design' && '📱'} */}
                        {skill === 'Team Collaboration' && '👥'}
                      </div>
                      <span className="soft-skill-name">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
// components/About.js
import React from 'react';
import './About.css';

// ⭐ Import CV PDF
import CV from "../assests/projects/RANA PRACHI _CV.pdf";

const About = () => {
  const skills = [
    { name: 'UI/UX Design', level: 70 },
    { name: 'Figma', level: 66 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'Canva', level: 65 },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title scroll-animate">About Me</h2>

        <div className="row">
          {/* LEFT SIDE CONTENT */}
          <div className="col-lg-6">
            <div className="about-content scroll-animate slide-left">
              <h3 className="about-subtitle">Designing With Passion</h3>

              <p>
                “I’m a creative UI/UX designer passionate about crafting beautiful, functional, 
                and user-centered digital experiences. My design philosophy focuses on creating 
                intuitive, accessible, and aesthetically pleasing interfaces that feel easy 
                and enjoyable to use.”
              </p>

              <p>
                As a fresher, I approach every project with curiosity, attention to detail, and 
                a strong desire to solve real user problems through thoughtful design. I believe 
                great design is not just about how it looks, but how it works.”
              </p>

              {/* Personal Info */}
              <div className="about-info">
                <div className="info-item">
                  <span className="info-label">Name:</span>
                  <span className="info-value">Prachi Rana</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">Prachir457@Gmail.Com</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Location:</span>
                  <span className="info-value">Surat, India</span>
                </div>
              </div>

              {/* ⭐ DOWNLOAD CV BUTTON */}
              <a 
                href={CV} 
                download="Prachi-Rana-CV.pdf"
                className="btn btn-primary"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* RIGHT SIDE SKILLS */}
          <div className="col-lg-6">
            <div className="skills-section scroll-animate slide-right">
              <h3 className="skills-title">My Skills</h3>

              {skills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>

                  <div className="skill-bar">
                    <div 
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                      data-level={skill.level}
                    ></div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

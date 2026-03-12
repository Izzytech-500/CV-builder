import React from 'react';
import './TemplateStyles.css';

const ModernTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resumeData;

  return (
    <div className="modern-template">
      <div className="modern-header">
        <h1 className="modern-name">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="modern-contact">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
        </div>
        <div className="modern-links">
          {personalInfo.linkedin && <span>LinkedIn: {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>Website: {personalInfo.website}</span>}
        </div>
      </div>

      <div className="modern-body">
        <div className="modern-sidebar">
          {skills && skills.length > 0 && (
            <section className="modern-section">
              <h2 className="modern-section-title">Skills</h2>
              <ul className="modern-list">
                {skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </section>
          )}

          {education && education.length > 0 && (
            <section className="modern-section">
              <h2 className="modern-section-title">Education</h2>
              {education.map((edu, index) => (
                <div key={index} className="modern-item">
                  <h3>{edu.degree}</h3>
                  <p>{edu.institution}</p>
                  <p className="modern-date">{edu.year}</p>
                </div>
              ))}
            </section>
          )}

          {certifications && certifications.length > 0 && (
            <section className="modern-section">
              <h2 className="modern-section-title">Certifications</h2>
              {certifications.map((cert, index) => (
                <div key={index} className="modern-item">
                  <h3>{cert.name}</h3>
                  <p>{cert.issuer}</p>
                  <p className="modern-date">{cert.year}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        <div className="modern-main">
          {personalInfo.summary && (
            <section className="modern-section">
              <h2 className="modern-section-title">Professional Summary</h2>
              <p className="modern-summary">{personalInfo.summary}</p>
            </section>
          )}

          {experience && experience.length > 0 && (
            <section className="modern-section">
              <h2 className="modern-section-title">Experience</h2>
              {experience.map((exp, index) => (
                <div key={index} className="modern-item">
                  <h3>{exp.position}</h3>
                  <p className="modern-company">{exp.company}</p>
                  <p className="modern-date">{exp.startDate} - {exp.endDate || 'Present'}</p>
                  {exp.description && <p className="modern-description">{exp.description}</p>}
                </div>
              ))}
            </section>
          )}

          {projects && projects.length > 0 && (
            <section className="modern-section">
              <h2 className="modern-section-title">Projects</h2>
              {projects.map((proj, index) => (
                <div key={index} className="modern-item">
                  <h3>{proj.name}</h3>
                  {proj.description && <p className="modern-description">{proj.description}</p>}
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;

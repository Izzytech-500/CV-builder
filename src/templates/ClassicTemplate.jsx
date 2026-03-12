import React from 'react';
import './TemplateStyles.css';

const ClassicTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages } = resumeData;

  return (
    <div className="classic-template">
      <div className="classic-header">
        <h1 className="classic-name">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="classic-contact">
          {personalInfo.email && <span>{personalInfo.email} | </span>}
          {personalInfo.phone && <span>{personalInfo.phone} | </span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
        </div>
        {personalInfo.linkedin && <div className="classic-linkedin">LinkedIn: {personalInfo.linkedin}</div>}
        {personalInfo.website && <div className="classic-website">Website: {personalInfo.website}</div>}
      </div>

      {personalInfo.summary && (
        <section className="classic-section">
          <h2 className="classic-section-title">Professional Summary</h2>
          <p className="classic-summary">{personalInfo.summary}</p>
        </section>
      )}

      {experience && experience.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">Professional Experience</h2>
          {experience.map((exp, index) => (
            <div key={index} className="classic-item">
              <div className="classic-item-header">
                <h3 className="classic-position">{exp.position}</h3>
                <span className="classic-date">{exp.startDate} - {exp.endDate || 'Present'}</span>
              </div>
              <p className="classic-company">{exp.company}</p>
              {exp.description && <p className="classic-description">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {education && education.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="classic-item">
              <div className="classic-item-header">
                <h3 className="classic-degree">{edu.degree}</h3>
                <span className="classic-date">{edu.year}</span>
              </div>
              <p className="classic-institution">{edu.institution}</p>
            </div>
          ))}
        </section>
      )}

      {skills && skills.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">Skills</h2>
          <p className="classic-skills">{skills.join(' • ')}</p>
        </section>
      )}

      {projects && projects.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">Projects</h2>
          {projects.map((proj, index) => (
            <div key={index} className="classic-item">
              <h3 className="classic-project-name">{proj.name}</h3>
              {proj.description && <p className="classic-description">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {certifications && certifications.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">Certifications</h2>
          {certifications.map((cert, index) => (
            <div key={index} className="classic-item">
              <h3>{cert.name}</h3>
              <p>{cert.issuer} | {cert.year}</p>
            </div>
          ))}
        </section>
      )}

      {languages && languages.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">Languages</h2>
          <p className="classic-languages">{languages.join(' • ')}</p>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;

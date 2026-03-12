import React from 'react';
import './TemplateStyles.css';

const CreativeTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages } = resumeData;

  return (
    <div className="creative-template">
      <div className="creative-header">
        <div className="creative-name-wrapper">
          <h1 className="creative-name">{personalInfo.fullName || 'Your Name'}</h1>
        </div>
        <div className="creative-contact">
          {personalInfo.email && <span className="creative-contact-item">📧 {personalInfo.email}</span>}
          {personalInfo.phone && <span className="creative-contact-item">📱 {personalInfo.phone}</span>}
          {personalInfo.address && <span className="creative-contact-item">📍 {personalInfo.address}</span>}
        </div>
        <div className="creative-social">
          {personalInfo.linkedin && <span className="creative-social-item">💼 {personalInfo.linkedin}</span>}
          {personalInfo.website && <span className="creative-social-item">🌐 {personalInfo.website}</span>}
        </div>
      </div>

      {personalInfo.summary && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">✨ About Me</h2>
          </div>
          <p className="creative-summary">{personalInfo.summary}</p>
        </section>
      )}

      {experience && experience.length > 0 && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">💼 Experience</h2>
          </div>
          {experience.map((exp, index) => (
            <div key={index} className="creative-item">
              <div className="creative-item-header">
                <h3 className="creative-position">{exp.position}</h3>
                <span className="creative-date-badge">{exp.startDate} - {exp.endDate || 'Present'}</span>
              </div>
              <p className="creative-company">{exp.company}</p>
              {exp.description && <p className="creative-description">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {skills && skills.length > 0 && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">🎯 Skills</h2>
          </div>
          <div className="creative-skills-container">
            {skills.map((skill, index) => (
              <span key={index} className="creative-skill-tag">{skill}</span>
            ))}
          </div>
        </section>
      )}

      {projects && projects.length > 0 && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">🚀 Projects</h2>
          </div>
          {projects.map((proj, index) => (
            <div key={index} className="creative-item">
              <h3 className="creative-project-name">{proj.name}</h3>
              {proj.description && <p className="creative-description">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {education && education.length > 0 && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">🎓 Education</h2>
          </div>
          {education.map((edu, index) => (
            <div key={index} className="creative-item">
              <h3 className="creative-degree">{edu.degree}</h3>
              <p className="creative-institution">{edu.institution}</p>
              <span className="creative-date-badge">{edu.year}</span>
            </div>
          ))}
        </section>
      )}

      {certifications && certifications.length > 0 && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">🏆 Certifications</h2>
          </div>
          {certifications.map((cert, index) => (
            <div key={index} className="creative-item">
              <h3>{cert.name}</h3>
              <p>{cert.issuer}</p>
              <span className="creative-date-badge">{cert.year}</span>
            </div>
          ))}
        </section>
      )}

      {languages && languages.length > 0 && (
        <section className="creative-section">
          <div className="creative-section-header">
            <h2 className="creative-section-title">🗣️ Languages</h2>
          </div>
          <div className="creative-languages-list">
            {languages.map((lang, index) => (
              <span key={index} className="creative-language-item">{lang}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default CreativeTemplate;

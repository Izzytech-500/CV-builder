import React, { useState, useRef } from 'react';
import PersonalInfoEditor from './components/editors/PersonalInfoEditor';
import ExperienceEditor from './components/editors/ExperienceEditor';
import EducationEditor from './components/editors/EducationEditor';
import SkillsEditor from './components/editors/SkillsEditor';
import ProjectsEditor from './components/editors/ProjectsEditor';
import AdditionalEditor from './components/editors/AdditionalEditor';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import { initialResumeState, resumeTemplates } from './data/resumeData';
import { downloadPDF, exportToJSON, importFromJSON } from './utils/helpers';
import './App.css';

function App() {
  const [resumeData, setResumeData] = useState(initialResumeState);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [activeTab, setActiveTab] = useState('personal');
  const previewRef = useRef();

  const updatePersonalInfo = (data) => {
    setResumeData({ ...resumeData, personalInfo: data });
  };

  const updateExperience = (data) => {
    setResumeData({ ...resumeData, experience: data });
  };

  const updateEducation = (data) => {
    setResumeData({ ...resumeData, education: data });
  };

  const updateSkills = (data) => {
    setResumeData({ ...resumeData, skills: data });
  };

  const updateProjects = (data) => {
    setResumeData({ ...resumeData, projects: data });
  };

  const updateCertifications = (data) => {
    setResumeData({ ...resumeData, certifications: data });
  };

  const updateLanguages = (data) => {
    setResumeData({ ...resumeData, languages: data });
  };

  const handleExportPDF = async () => {
    if (previewRef.current) {
      await downloadPDF(previewRef.current, 'resume');
    }
  };

  const handleExportJSON = () => {
    exportToJSON(resumeData);
  };

  const handleImportJSON = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const data = await importFromJSON(file);
        setResumeData(data);
      } catch (error) {
        alert('Error importing file. Please ensure it\'s a valid JSON file.');
      }
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all data?')) {
      setResumeData(initialResumeState);
    }
  };

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'classic':
        return <ClassicTemplate resumeData={resumeData} />;
      case 'creative':
        return <CreativeTemplate resumeData={resumeData} />;
      default:
        return <ModernTemplate resumeData={resumeData} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📄 Resume & CV Builder</h1>
        <p>Create professional resumes with multiple templates</p>
      </header>

      <div className="app-toolbar">
        <div className="template-selector">
          <label>Choose Template:</label>
          <select 
            value={selectedTemplate} 
            onChange={(e) => setSelectedTemplate(e.target.value)}
          >
            {resumeTemplates.map(template => (
              <option key={template.id} value={template.id}>
                {template.name} - {template.description}
              </option>
            ))}
          </select>
        </div>

        <div className="action-buttons">
          <button onClick={handleExportPDF} className="btn-primary">
            📥 Export PDF
          </button>
          <button onClick={handleExportJSON} className="btn-secondary">
            💾 Save (JSON)
          </button>
          <label className="btn-secondary">
            📂 Load (JSON)
            <input 
              type="file" 
              accept=".json" 
              onChange={handleImportJSON}
              style={{ display: 'none' }}
            />
          </label>
          <button onClick={handleClearAll} className="btn-danger">
            🗑️ Clear All
          </button>
        </div>
      </div>

      <div className="app-content">
        <div className="editor-panel">
          <div className="tabs">
            <button 
              className={activeTab === 'personal' ? 'active' : ''}
              onClick={() => setActiveTab('personal')}
            >
              Personal
            </button>
            <button 
              className={activeTab === 'experience' ? 'active' : ''}
              onClick={() => setActiveTab('experience')}
            >
              Experience
            </button>
            <button 
              className={activeTab === 'education' ? 'active' : ''}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
            <button 
              className={activeTab === 'skills' ? 'active' : ''}
              onClick={() => setActiveTab('skills')}
            >
              Skills
            </button>
            <button 
              className={activeTab === 'projects' ? 'active' : ''}
              onClick={() => setActiveTab('projects')}
            >
              Projects
            </button>
            <button 
              className={activeTab === 'additional' ? 'active' : ''}
              onClick={() => setActiveTab('additional')}
            >
              Additional
            </button>
          </div>

          <div className="editor-content">
            {activeTab === 'personal' && (
              <PersonalInfoEditor 
                data={resumeData.personalInfo} 
                onChange={updatePersonalInfo} 
              />
            )}
            {activeTab === 'experience' && (
              <ExperienceEditor 
                data={resumeData.experience} 
                onChange={updateExperience} 
              />
            )}
            {activeTab === 'education' && (
              <EducationEditor 
                data={resumeData.education} 
                onChange={updateEducation} 
              />
            )}
            {activeTab === 'skills' && (
              <SkillsEditor 
                data={resumeData.skills} 
                onChange={updateSkills} 
              />
            )}
            {activeTab === 'projects' && (
              <ProjectsEditor 
                data={resumeData.projects} 
                onChange={updateProjects} 
              />
            )}
            {activeTab === 'additional' && (
              <AdditionalEditor 
                certifications={resumeData.certifications}
                languages={resumeData.languages}
                onCertificationsChange={updateCertifications}
                onLanguagesChange={updateLanguages}
              />
            )}
          </div>
        </div>

        <div className="preview-panel">
          <h2>Live Preview</h2>
          <div className="preview-container" ref={previewRef}>
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

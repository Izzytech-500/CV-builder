import React from 'react';

const ProjectsEditor = ({ data, onChange }) => {
  const addProject = () => {
    onChange([...data, { name: '', description: '' }]);
  };

  const removeProject = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateProject = (index, field, value) => {
    const updated = data.map((proj, i) => 
      i === index ? { ...proj, [field]: value } : proj
    );
    onChange(updated);
  };

  return (
    <div className="editor-section">
      <h3>Projects</h3>
      {data.map((proj, index) => (
        <div key={index} className="repeater-item">
          <div className="repeater-header">
            <span>Project #{index + 1}</span>
            <button 
              type="button" 
              className="btn-remove"
              onClick={() => removeProject(index)}
            >
              ✕
            </button>
          </div>
          <div className="form-group">
            <label>Project Name</label>
            <input
              type="text"
              value={proj.name}
              onChange={(e) => updateProject(index, 'name', e.target.value)}
              placeholder="Project Title"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={proj.description}
              onChange={(e) => updateProject(index, 'description', e.target.value)}
              rows="3"
              placeholder="Describe the project..."
            />
          </div>
        </div>
      ))}
      <button type="button" className="btn-add" onClick={addProject}>
        + Add Project
      </button>
    </div>
  );
};

export default ProjectsEditor;

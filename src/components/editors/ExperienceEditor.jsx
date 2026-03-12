import React from 'react';

const ExperienceEditor = ({ data, onChange }) => {
  const addExperience = () => {
    onChange([...data, { position: '', company: '', startDate: '', endDate: '', description: '' }]);
  };

  const removeExperience = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateExperience = (index, field, value) => {
    const updated = data.map((exp, i) => 
      i === index ? { ...exp, [field]: value } : exp
    );
    onChange(updated);
  };

  return (
    <div className="editor-section">
      <h3>Work Experience</h3>
      {data.map((exp, index) => (
        <div key={index} className="repeater-item">
          <div className="repeater-header">
            <span>Experience #{index + 1}</span>
            <button 
              type="button" 
              className="btn-remove"
              onClick={() => removeExperience(index)}
            >
              ✕
            </button>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Position</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => updateExperience(index, 'position', e.target.value)}
                placeholder="Software Engineer"
              />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                placeholder="Tech Corp"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="text"
                value={exp.startDate}
                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                placeholder="Jan 2020"
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="text"
                value={exp.endDate}
                onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                placeholder="Present or Dec 2023"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={exp.description}
              onChange={(e) => updateExperience(index, 'description', e.target.value)}
              rows="3"
              placeholder="Describe your responsibilities and achievements..."
            />
          </div>
        </div>
      ))}
      <button type="button" className="btn-add" onClick={addExperience}>
        + Add Experience
      </button>
    </div>
  );
};

export default ExperienceEditor;

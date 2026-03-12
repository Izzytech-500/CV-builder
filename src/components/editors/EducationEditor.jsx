import React from 'react';

const EducationEditor = ({ data, onChange }) => {
  const addEducation = () => {
    onChange([...data, { degree: '', institution: '', year: '' }]);
  };

  const removeEducation = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateEducation = (index, field, value) => {
    const updated = data.map((edu, i) => 
      i === index ? { ...edu, [field]: value } : edu
    );
    onChange(updated);
  };

  return (
    <div className="editor-section">
      <h3>Education</h3>
      {data.map((edu, index) => (
        <div key={index} className="repeater-item">
          <div className="repeater-header">
            <span>Education #{index + 1}</span>
            <button 
              type="button" 
              className="btn-remove"
              onClick={() => removeEducation(index)}
            >
              ✕
            </button>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Degree/Certificate</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                placeholder="Bachelor of Science in Computer Science"
              />
            </div>
            <div className="form-group">
              <label>Institution</label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                placeholder="University Name"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Year</label>
            <input
              type="text"
              value={edu.year}
              onChange={(e) => updateEducation(index, 'year', e.target.value)}
              placeholder="2020-2024 or 2024"
            />
          </div>
        </div>
      ))}
      <button type="button" className="btn-add" onClick={addEducation}>
        + Add Education
      </button>
    </div>
  );
};

export default EducationEditor;

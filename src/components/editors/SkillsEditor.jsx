import React from 'react';

const SkillsEditor = ({ data, onChange }) => {
  const addSkill = () => {
    onChange([...data, '']);
  };

  const removeSkill = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateSkill = (index, value) => {
    const updated = data.map((skill, i) => 
      i === index ? value : skill
    );
    onChange(updated);
  };

  return (
    <div className="editor-section">
      <h3>Skills</h3>
      {data.map((skill, index) => (
        <div key={index} className="repeater-item">
          <div className="skill-input-wrapper">
            <input
              type="text"
              value={skill}
              onChange={(e) => updateSkill(index, e.target.value)}
              placeholder="e.g., JavaScript, Python, Project Management"
            />
            <button 
              type="button" 
              className="btn-remove-small"
              onClick={() => removeSkill(index)}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      <button type="button" className="btn-add" onClick={addSkill}>
        + Add Skill
      </button>
    </div>
  );
};

export default SkillsEditor;

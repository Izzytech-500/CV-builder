import React from 'react';

const AdditionalEditor = ({ certifications, languages, onCertificationsChange, onLanguagesChange }) => {
  const addCertification = () => {
    onCertificationsChange([...certifications, { name: '', issuer: '', year: '' }]);
  };

  const removeCertification = (index) => {
    onCertificationsChange(certifications.filter((_, i) => i !== index));
  };

  const updateCertification = (index, field, value) => {
    const updated = certifications.map((cert, i) => 
      i === index ? { ...cert, [field]: value } : cert
    );
    onCertificationsChange(updated);
  };

  const addLanguage = () => {
    onLanguagesChange([...languages, '']);
  };

  const removeLanguage = (index) => {
    onLanguagesChange(languages.filter((_, i) => i !== index));
  };

  const updateLanguage = (index, value) => {
    const updated = languages.map((lang, i) => 
      i === index ? value : lang
    );
    onLanguagesChange(updated);
  };

  return (
    <div className="editor-section">
      <h3>Certifications</h3>
      {certifications.map((cert, index) => (
        <div key={index} className="repeater-item">
          <div className="repeater-header">
            <span>Certification #{index + 1}</span>
            <button 
              type="button" 
              className="btn-remove"
              onClick={() => removeCertification(index)}
            >
              ✕
            </button>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={cert.name}
                onChange={(e) => updateCertification(index, 'name', e.target.value)}
                placeholder="AWS Certified Solutions Architect"
              />
            </div>
            <div className="form-group">
              <label>Issuer</label>
              <input
                type="text"
                value={cert.issuer}
                onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                placeholder="Amazon Web Services"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Year</label>
            <input
              type="text"
              value={cert.year}
              onChange={(e) => updateCertification(index, 'year', e.target.value)}
              placeholder="2023"
            />
          </div>
        </div>
      ))}
      <button type="button" className="btn-add" onClick={addCertification}>
        + Add Certification
      </button>

      <h3 style={{ marginTop: '30px' }}>Languages</h3>
      {languages.map((lang, index) => (
        <div key={index} className="repeater-item">
          <div className="skill-input-wrapper">
            <input
              type="text"
              value={lang}
              onChange={(e) => updateLanguage(index, e.target.value)}
              placeholder="e.g., English, Spanish, French"
            />
            <button 
              type="button" 
              className="btn-remove-small"
              onClick={() => removeLanguage(index)}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      <button type="button" className="btn-add" onClick={addLanguage}>
        + Add Language
      </button>
    </div>
  );
};

export default AdditionalEditor;

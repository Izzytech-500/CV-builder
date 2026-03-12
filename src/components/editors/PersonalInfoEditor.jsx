import React, { useState } from 'react';
import './EditorStyles.css';

const PersonalInfoEditor = ({ data, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  return (
    <div className="editor-section">
      <h3>Personal Information</h3>
      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={data.fullName}
          onChange={handleChange}
          placeholder="John Doe"
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={data.phone}
            onChange={handleChange}
            placeholder="+1 234 567 8900"
          />
        </div>
      </div>
      <div className="form-group">
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={data.address}
          onChange={handleChange}
          placeholder="City, State, Country"
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>LinkedIn</label>
          <input
            type="text"
            name="linkedin"
            value={data.linkedin}
            onChange={handleChange}
            placeholder="linkedin.com/in/johndoe"
          />
        </div>
        <div className="form-group">
          <label>Website</label>
          <input
            type="text"
            name="website"
            value={data.website}
            onChange={handleChange}
            placeholder="www.johndoe.com"
          />
        </div>
      </div>
      <div className="form-group">
        <label>Professional Summary</label>
        <textarea
          name="summary"
          value={data.summary}
          onChange={handleChange}
          rows="4"
          placeholder="Brief summary about your professional background..."
        />
      </div>
    </div>
  );
};

export default PersonalInfoEditor;

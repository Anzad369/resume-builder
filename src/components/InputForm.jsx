import React from 'react';

function InputForm({
  personalInfo,
  setPersonalInfo,
  educationList,
  setEducationList,
  projects,
  setProjects,
  fontStyle,
  setFontStyle,
  visibleSections,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo((prev) => ({ ...prev, [name]: value }));
  };

  // Education handlers
  const handleEducationChange = (index, field, value) => {
    const updated = [...educationList];
    updated[index][field] = value;
    setEducationList(updated);
  };

  const addEducation = () => {
    setEducationList([...educationList, { degree: '', college: '', startYear: '', endYear: '', gpa: '' }]);
  };

  const removeEducation = (index) => {
    const updated = educationList.filter((_, i) => i !== index);
    setEducationList(updated);
  };

  // Project handlers
  const handleProjectChange = (index, field, value) => {
    const updated = [...projects];
    updated[index][field] = value;
    setProjects(updated);
  };

  const addProject = () => {
    setProjects([
      ...projects,
      { title: '', duration: '', techStack: '', description: '', github: '', demo: '' },
    ]);
  };

  const removeProject = (index) => {
    const updated = projects.filter((_, i) => i !== index);
    setProjects(updated);
  };

  return (
    <div className="input-form">
      {/* Font Style Toggle */}
      <div className="input-controls" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <label htmlFor="font-style">Font Style: </label>
        <select
          id="font-style"
          value={fontStyle}
          onChange={(e) => setFontStyle(e.target.value)}
          style={{ marginLeft: '0.5rem', padding: '0.3rem' }}
        >
          <option value="sans-serif">Sans-serif</option>
          <option value="serif">Serif</option>
          <option value="poppins">Poppins</option>
        </select>
      </div>

      {/* Personal Info */}
      <h2>Personal Information</h2>
      <div className="glass-section">
        <form>
          {[
            { label: 'Full Name', name: 'fullName', placeholder: 'John Doe' },
            { label: 'Job Title / Career Objective', name: 'jobTitle', placeholder: 'Frontend Developer / Software Intern' },
            { label: 'Email Address', name: 'email', placeholder: 'john@example.com' },
            { label: 'Phone Number', name: 'phone', placeholder: '+91 9876543210' },
            { label: 'LinkedIn', name: 'linkedin', placeholder: 'https://linkedin.com/in/yourprofile' },
            { label: 'GitHub', name: 'github', placeholder: 'https://github.com/yourusername' },
            { label: 'Portfolio', name: 'portfolio', placeholder: 'https://yourportfolio.com' },
          ].map(({ label, name, placeholder }) => (
            <div className="form-group" key={name}>
              <label>{label}</label>
              <input
                type="text"
                name={name}
                value={personalInfo[name]}
                onChange={handleChange}
                placeholder={placeholder}
              />
            </div>
          ))}
        </form>
      </div>

      {/* Education Section */}
      {visibleSections.education && (
        <>
          <h2>Education</h2>
          {educationList.map((edu, index) => (
            <div key={index} className="education-entry">
              <div className="form-group">
                <label>Degree</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                  placeholder="e.g. B.Tech in Computer Science"
                />
              </div>

              <div className="form-group">
                <label>College / University</label>
                <input
                  type="text"
                  value={edu.college}
                  onChange={(e) => handleEducationChange(index, 'college', e.target.value)}
                  placeholder="e.g. NIT Calicut"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Start Year</label>
                  <input
                    type="text"
                    value={edu.startYear}
                    onChange={(e) => handleEducationChange(index, 'startYear', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>End Year</label>
                  <input
                    type="text"
                    value={edu.endYear}
                    onChange={(e) => handleEducationChange(index, 'endYear', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>GPA / Percentage</label>
                <input
                  type="text"
                  value={edu.gpa}
                  onChange={(e) => handleEducationChange(index, 'gpa', e.target.value)}
                />
              </div>

              <button type="button" onClick={() => removeEducation(index)}>Delete</button>
            </div>
          ))}
          <button type="button" onClick={addEducation}>+ Add Education</button>
        </>
      )}

      {/* Projects Section */}
      {visibleSections.projects && (
        <>
          <h2>Projects</h2>
          {projects.map((proj, index) => (
            <div key={index} className="project-entry">
              <div className="form-group">
                <label>Project Title</label>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                  placeholder="e.g. CurrencySage"
                />
              </div>

              <div className="form-group">
                <label>Duration / Year</label>
                <input
                  type="text"
                  value={proj.duration}
                  onChange={(e) => handleProjectChange(index, 'duration', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Tech Stack</label>
                <input
                  type="text"
                  value={proj.techStack}
                  onChange={(e) => handleProjectChange(index, 'techStack', e.target.value)}
                  placeholder="React, Node.js, Firebase"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows="3"
                  value={proj.description}
                  onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>GitHub Link</label>
                <input
                  type="text"
                  value={proj.github}
                  onChange={(e) => handleProjectChange(index, 'github', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Live Demo Link</label>
                <input
                  type="text"
                  value={proj.demo}
                  onChange={(e) => handleProjectChange(index, 'demo', e.target.value)}
                />
              </div>

              <button type="button" onClick={() => removeProject(index)}>Delete</button>
            </div>
          ))}
          <button type="button" onClick={addProject}>+ Add Project</button>
        </>
      )}
    </div>
  );
}

export default InputForm;

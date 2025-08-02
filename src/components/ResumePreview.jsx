import React from 'react';

function ResumePreview({ personalInfo, educationList, projects, visibleSections, fontStyle }) {
  return (
    <div className={`resume-preview ${fontStyle}`}>
      {/* ===== Header ===== */}
      <div className="preview-header">
        <h2>{personalInfo.fullName || 'Your Name Here'}</h2>
        {personalInfo.jobTitle && <p><strong>{personalInfo.jobTitle}</strong></p>}
      </div>

      {/* ===== Contact Information ===== */}
      <div className="preview-contact">
        {personalInfo.email && <p>Email: {personalInfo.email}</p>}
        {personalInfo.phone && <p>Phone: {personalInfo.phone}</p>}

        {personalInfo.linkedin && (
          <p>
            LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">{personalInfo.linkedin}</a>
          </p>
        )}
        {personalInfo.github && (
          <p>
            GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer">{personalInfo.github}</a>
          </p>
        )}
        {personalInfo.portfolio && (
          <p>
            Portfolio: <a href={personalInfo.portfolio} target="_blank" rel="noreferrer">{personalInfo.portfolio}</a>
          </p>
        )}
      </div>

      {/* ===== Education Section ===== */}
      {visibleSections.education && educationList.length > 0 && (
        <>
          <hr />
          <h3>Education</h3>
          {educationList.map((edu, index) => (
            <div key={index} className="preview-edu-entry">
              <p>
                <strong>{edu.degree || 'Degree Name'}</strong> — {edu.college || 'Institution'}
              </p>
              <p>{edu.startYear || 'Start'} - {edu.endYear || 'End'}</p>
              {edu.gpa && <p>GPA: {edu.gpa}</p>}
            </div>
          ))}
        </>
      )}

      {/* ===== Projects Section ===== */}
      {visibleSections.projects && projects.length > 0 && (
        <>
          <hr />
          <h3>Projects</h3>
          {projects.map((proj, index) => (
            <div key={index} className="preview-project-entry">
              <p>
                <strong>{proj.title || 'Project Title'}</strong> ({proj.duration || 'Year'})
              </p>
              {proj.techStack && <p><em>{proj.techStack}</em></p>}
              {proj.description && <p>{proj.description}</p>}
              {proj.github && (
                <p>
                  GitHub: <a href={proj.github} target="_blank" rel="noreferrer">{proj.github}</a>
                </p>
              )}
              {proj.demo && (
                <p>
                  Live Demo: <a href={proj.demo} target="_blank" rel="noreferrer">{proj.demo}</a>
                </p>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default ResumePreview;

import React, { useState } from 'react';
import './App.css';
import InputForm from './components/InputForm';
import ResumePreview from './components/ResumePreview';

function App() {
  const [personalInfo, setPersonalInfo] = useState({
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    portfolio: '',
  });

  const [educationList, setEducationList] = useState([
    { degree: '', college: '', startYear: '', endYear: '', gpa: '' },
  ]);

  const [projects, setProjects] = useState([
    { title: '', duration: '', techStack: '', description: '', github: '', demo: '' },
  ]);

  const [isPreviewVisible, setIsPreviewVisible] = useState(false);
  const [fontStyle, setFontStyle] = useState('sans-serif');

  const [visibleSections, setVisibleSections] = useState({
    education: true,
    projects: true,
  });

const handleDownloadPDF = async () => {
  const input = document.getElementById('print-area');
  if (!input) return;

  // Temporarily switch to light mode for export
  input.classList.add('export-mode');

  const canvas = await window.html2canvas(input, { scale: 3, useCORS: true });
  const imgData = canvas.toDataURL('image/png');

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'mm', 'a4');

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save('My_Resume.pdf');

  // Revert back
  input.classList.remove('export-mode');
};





  return (
    <div className={`App ${fontStyle}`}>
      <h1 className="app-title">One-Click Resume Builder</h1>

      {/* Input Form Section */}
      <InputForm
        personalInfo={personalInfo}
        setPersonalInfo={setPersonalInfo}
        educationList={educationList}
        setEducationList={setEducationList}
        projects={projects}
        setProjects={setProjects}
        fontStyle={fontStyle}
        setFontStyle={setFontStyle}
        visibleSections={visibleSections}
        setVisibleSections={setVisibleSections}
      />

      {/* Show Preview Button */}
      {!isPreviewVisible && (
        <button
          onClick={() => setIsPreviewVisible(true)}
          style={{ marginTop: '2rem', padding: '0.75rem 1.5rem', fontSize: '1rem' }}
        >
          Preview Resume
        </button>
      )}

      {/* Resume Preview Section */}
      {isPreviewVisible && (
        <>
          <div id="print-area" className={`resume-card slide-in ${fontStyle}`}>
            <ResumePreview
              personalInfo={personalInfo}
              educationList={educationList}
              projects={projects}
              visibleSections={visibleSections}
              fontStyle={fontStyle}
            />
          </div>

          <div style={{ marginTop: '1rem' }}>
            <button
              onClick={handleDownloadPDF}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.9rem',
                backgroundColor: '#4caf50',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Download as PDF
            </button>

            <button
              onClick={() => setIsPreviewVisible(false)}
              style={{
                marginLeft: '1rem',
                padding: '0.5rem 1rem',
                fontSize: '0.9rem',
                backgroundColor: '#f44336',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Close Preview
            </button>
          </div>

          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#999' }}>
            Tip: A high-quality PDF of your resume will be automatically downloaded.
          </p>
        </>
      )}
    </div>
  );
}

export default App;

import React, { useState } from "react";
import JobModal from "./JobModal";

function JobCard({ job, isApplied, setApplications, applications }) {
  const [showModal, setShowModal] = useState(false);

  const handleApply = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmitApplication = () => {
    setApplications({
      ...applications,
      [job.id]: true,
    });
    setShowModal(false);
  };

  return (
    <>
      <div className="job-card">
        <div className="job-header">
          <div className="job-icon">💼</div>
          <h2 className="job-title">{job.title}</h2>
          {isApplied && <span className="applied-badge">✓</span>}
        </div>

        <div className="job-section">
          <h3 className="section-title">Kualifikasi:</h3>
          <ul className="job-list">
            {job.qualifications.map((qual, idx) => (
              <li key={idx}>{qual}</li>
            ))}
          </ul>
        </div>

        <div className="job-section">
          <h3 className="section-title">Deskripsi Pekerjaan:</h3>
          <ul className="job-list">
            {job.jobDesc.map((desc, idx) => (
              <li key={idx}>{desc}</li>
            ))}
          </ul>
        </div>

        <button
          onClick={handleApply}
          disabled={isApplied}
          className={`apply-btn ${isApplied ? "applied" : ""}`}
        >
          {isApplied ? "Sudah Melamar ✓" : "Lamar Sekarang"}
        </button>
      </div>

      {showModal && (
        <JobModal
          job={job}
          onClose={handleCloseModal}
          onSubmit={handleSubmitApplication}
        />
      )}
    </>
  );
}

export default JobCard;

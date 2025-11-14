import React from "react";
import JobCard from "./JobCard";

function JobList({ jobs, applications, setApplications }) {
  return (
    <div className="job-grid">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isApplied={applications[job.id]}
          setApplications={setApplications}
          applications={applications}
        />
      ))}
    </div>
  );
}

export default JobList;

import React from "react";

const JobDetails = ({ selectedJob }) => {
 return (
    <div style={{ width: "25%", padding: "20px", background: "lightgrey" }}>
      <img src={selectedJob.logo} width="60" />
      <h3>{selectedJob.title}</h3>
      <p>{selectedJob.company}</p>

      <p><b>Type:</b> {selectedJob.type}</p>
      <p><b>Job Type:</b> {selectedJob.jobType}</p>
      <p><b>Salary:</b> ₹ {selectedJob.salary} LPA</p>

      <h4>Description</h4>
      <p>{selectedJob.description}</p>
    </div>
  );
};

export default JobDetails;

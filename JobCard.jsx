import React from "react";
import "./JobCard.css"
const JobCard = ({ title, company, logo, salary, description,type,onDetails }) => {
  return (
    <div className="job-card">
      
      
      <div className="job-header">
        <img src={logo} alt={company} className="logo" />

        <div>
          <h3>{title}</h3>
          <p className="company">{company}</p>
        </div>
      </div>

      
      <p className="desc">{description}</p>

      <h1 className="type">{type}</h1>

      <div className="salary">{salary}</div>

      <button className="apply-btn" onClick={onDetails}>Details</button>

    </div>
  );
};

export default JobCard;
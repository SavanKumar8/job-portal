import React from 'react'
import { RiMapPinLine } from '@remixicon/react'
import { RiCalendarLine } from '@remixicon/react'
import { RiMoneyRupeeCircleLine } from '@remixicon/react'
import { RiPresentationFill } from '@remixicon/react'
import { RiSearchLine } from '@remixicon/react'
import JobCard from './JobCard'
import jobs from './jobsData'
import ApplyPanel from './ApplyPanel'
import { useState } from 'react'

const Project2 = () => {

  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [jobType, setJobType] = useState([]);
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [functionType, setFunctionType] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApply, setShowApply] = useState(false);
  
  const boxStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "16px",
    cursor: "pointer",
    padding: "6px",
    borderRadius: "8px",
    backgroundColor: "#f5f5f5"
  };

  const inputStyle = {
    accentColor: "green",
    width: "18px",
    height: "18px"
  };

  const handleClearFilters = () => {
    setSearch("");
    setType("");
    setJobType([]);
    setSalary("");
    setFunctionType([]);
    setLocation("");
  };

  const handleJobType = (value) => {
    if (jobType.includes(value)) {
      setJobType(jobType.filter((item) => item !== value));
    } else {
      setJobType([...jobType, value]);
    }
  };

  const handleFunction = (value) => {
    if (functionType.includes(value)) {
      setFunctionType(functionType.filter((item) => item !== value));
    } else {
      setFunctionType([...functionType, value]);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchSearch = (job.title + job.type + job.company)
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchType = type ? job.type === type : true;
    const matchJobType = jobType.length ? jobType.includes(job.jobType) : true;
    const matchSalary = salary ? job.salary.includes(salary) : true;
    const matchFunction = functionType.length ? functionType.includes(job.function) : true;
    const matchLocation = location
      ? job.location.toLowerCase().includes(location.toLowerCase())
      : true;
    return matchSearch && 
    matchType &&
    matchJobType &&
    matchSalary &&
    matchFunction && 
    matchLocation;
  });

  return (
    <div style={{ justifyContent: 'space-evenly', display: 'flex', overflow:'overlay' }}>

      {/* LEFT SIDE - Filters */}
      <div style={{ minWidth: '23%', height: '209vh', padding: '20px', boxSizing: 'revert-layer', backgroundColor: 'lightgrey', marginTop: '-3px', marginLeft: '0px'}}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ fontSize: "40px" }}>FILTER</h1>
          <button
            onClick={handleClearFilters}
            style={{ padding: "8px 16px", backgroundColor: "#ff4d4d", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}
          >
            Clear
          </button>
        </div>

        <hr style={{ borderColor: 'black', maxWidth: '28' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
          <h3 style={{ fontSize: "20px", fontWeight: '400' }}>JOB LOCATION</h3>
          <input
            type='text'
            style={{ width: '80%', height: '30px', borderRadius: '30px', padding: '5px', fontSize: '16px', background: 'black', paddingLeft: '16px', color: 'white', fontWeight: '100' }}
            placeholder='ENTER THE LOCATION'
            value={location}
            onChange={(e) => {
              const val = e.target.value;
              setLocation(val.charAt(0).toUpperCase() + val.slice(1));
            }}
          />
        </div>

        <div>
          <h3 style={{ marginTop: '20px', fontSize: "20px", fontWeight: '400' }}>JOB POSITION</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {["All", "Remote", "Onsite", "Hybrid"].map((option) => (
              <label key={option} style={boxStyle}>
                <input
                  type="radio"
                  name="type"
                  checked={option === "All" ? type === "" : type === option}
                  onChange={() => setType(option === "All" ? "" : option)}
                  style={inputStyle}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h2 style={{ marginTop: '20px', fontSize: "20px", fontWeight: '400' }}>JOB TYPE</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {["Full-Time", "Part-Time", "Freelancer", "Contract"].map((option) => (
              <label key={option} style={boxStyle}>
                <input type="checkbox" style={inputStyle} checked={jobType.includes(option)} onChange={() => handleJobType(option)} />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h2 style={{ marginTop: '20px', fontSize: "20px", fontWeight: '400' }}>SALARY RANGE</h2>
          <div style={{ fontSize: '19px', marginTop: '16px' }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { label: "0-3 LPA", value: "0-3" },
                { label: "3-6 LPA", value: "3-6" },
                { label: "6-10 LPA", value: "6-10" },
                { label: "10-18 LPA", value: "10-18" },
                { label: "12-20 LPA", value: "12-20" },
                { label: "18-30 LPA", value: "18-30" },
              ].map(({ label, value }) => (
                <label key={value} style={boxStyle}>
                  <input type="radio" name="salary" style={inputStyle} checked={salary === value} onChange={() => setSalary(value)} />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h2 style={{ marginTop: '20px', fontSize: "20px", fontWeight: '400' }}>JOB FUNCTION</h2>
          <div style={{ fontSize: '19px', marginTop: '16px' }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {["Frontend Development", "Backend Development", "Full Stack Development", "PRODUCT DESIGNER"].map((option) => (
                <label key={option} style={boxStyle}>
                  <input type="checkbox" style={inputStyle} checked={functionType.includes(option)} onChange={() => handleFunction(option)} />
                  {option}
                </label>
              ))}
            </div>
          </div>
        </div>
          <div style={{ textAlign: 'center', marginTop: '60px', color: '#888', fontFamily: 'system-ui' }}>
            <p style={{ fontSize: '40px' }}>💼</p>
            <h3 style={{ fontSize: '18px', fontWeight: '500' }}>Select a job to view details</h3>
            <p style={{ fontSize: '14px', }}>Click "Details" on any job card</p>
          </div>
      </div>

      {/* CENTER - Job Cards */}
      <div style={{ padding: '20px', boxSizing: 'revert-layer', backgroundColor: 'white', marginTop: '-3px', minWidth: '50%', marginLeft: '23px' }}>
        <div className='h-50 w-50% p-3.5 text-4xl font-bold bg-green-300 rounded-3xl'>
          <p>Discover your ideal career right here!</p>
          <p>Explore your options and find the perfect fit for you.</p>
          <input
            type="text"
            placeholder="Search Jobs....."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-green-700 text-white font-bold py-2 px-4 w-170 h-11 mt-2 rounded-4xl"
          />
          <RiSearchLine className= ' absolute right-115 top-76' />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {filteredJobs.length === 0 ? (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "60px 20px", color: "#555" }}>
              <div className='animate-pulse [animation-duration-300]'>
                <p style={{ fontSize: "48px" }}>🔍</p>
                <h2 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "8px" }}>No Jobs Found</h2>
                <p style={{ fontSize: "16px", color: "#888" }}>
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                title={job.title}
                company={job.company}
                logo={job.logo}
                salary={job.salary}
                description={job.description}
                type={job.type}
                jobType={job.jobType}
                function={job.function}
                onDetails={() => setSelectedJob(job)}
              />
            ))
          )}
        </div>
      </div>

      {/* RIGHT SIDE - Job Details */}
      <div style={{ minWidth: '23%', padding: '20px', backgroundColor: 'lightgrey', minHeight: '900px', marginTop: '-3px', marginRight: '-1px' }}>

        {selectedJob ? (
          <div style={{ fontFamily: 'system-ui' }}>

            {/* Company Logo */}
            <img src={selectedJob.logo} style={{ width: '60px', marginBottom: '12px', fontSize:'20px'  }} alt={selectedJob.company} />

            {/* Job Title & Company */}
            <h3 style={{ fontSize: '26px', fontWeight: '600', margin: '0 0 4px' }}>{selectedJob.title}</h3>
            <p style={{ fontSize: '18px', color: '#555', margin: '0 0 20px' }}>{selectedJob.company}</p>

            <hr style={{ borderColor: '#ccc', marginBottom: '20px' }} />

            {/* Info Grid*/}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>

              {/* Location */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <RiMapPinLine style={{ width: '16px', height: '16px', flexShrink: 0, color: '#555' }} />
                  <span style={{ fontSize: '12px', color: '#777', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location</span>
                </div>
                <p style={{ fontSize: '15px', fontWeight: '600', margin: '0', paddingLeft: '22px' }}>{selectedJob.location}</p>
              </div>

              {/* Job Type */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <RiCalendarLine style={{ width: '16px', height: '16px', flexShrink: 0, color: '#555' }} />
                  <span style={{ fontSize: '12px', color: '#777', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Type</span>
                </div>
                <p style={{ fontSize: '15px', fontWeight: '600', margin: '0', paddingLeft: '22px' }}>{selectedJob.jobType}</p>
              </div>

              {/* Job Position */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <RiPresentationFill style={{ width: '16px', height: '16px', flexShrink: 0, color: '#555' }} />
                  <span style={{ fontSize: '12px', color: '#777', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Position</span>
                </div>
                <p style={{ fontSize: '15px', fontWeight: '600', margin: '0', paddingLeft: '22px' }}>{selectedJob.type}</p>
              </div>

              {/* Salary */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <RiMoneyRupeeCircleLine style={{ width: '16px', height: '16px', flexShrink: 0, color: '#555' }} />
                  <span style={{ fontSize: '12px', color: '#777', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Salary</span>
                </div>
                <p style={{ fontSize: '15px', fontWeight: '600', margin: '0', paddingLeft: '22px' }}>{selectedJob.salary} LPA</p>
              </div>

            </div>

            {/* Descp.. */}
            <div style={{ backgroundColor: '#f0f0f0', borderRadius: '10px', padding: '12px 16px', marginBottom: '24px' }}>
              <p style={{ fontSize: '13px', color: '#777', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>About the role</p>
              <p style={{ fontSize: '15px', margin: '0', color: '#333' }}>{selectedJob.description}</p>
            </div>

            {/* Apply btn */}
            <button
                onClick={() => setShowApply(true)}
                style={{ width: '100%', padding: '13px', backgroundColor: '#16a34a', borderRadius:'40px', cursor:'pointer' }}
              >
                Apply Now
            </button>
                {showApply && (
                 <ApplyPanel job={selectedJob} onClose={() => setShowApply(false)} />)}

              <hr style={{height:'2px',
                marginTop:'10%'
              }}></hr>

              {/* DESCRIPTION */}
                    <div style={{
                      marginTop: '25px',
                      background: 'white',
                      padding: '15px',
                      borderRadius: '12px'
                    }}>
                      <h2 style={{
                        fontSize: '22px',
                        marginBottom: '10px',
                        fontWeight: '600'
                      }}>
                        Description
                      </h2>

                      <p style={{
                        color: '#555',
                        lineHeight: '1.7'
                      }}>
                        {selectedJob.description}
                      </p>
                    </div>

                    {/* RESPONSIBILITIES */}
                    <div style={{
                      marginTop: '20px',
                      background: 'white',
                      padding: '15px',
                      borderRadius: '12px'
                      
                    }}>
                      <h2 style={{
                        fontSize: '22px',
                        marginBottom: '10px',
                        fontWeight: '600'
                      }} >
                        Responsibilities
                      </h2>

                      <ul style={{
                        paddingLeft: '20px',
                        color: '#444',
                        lineHeight: '2',
                      }} className='respons'>
                        {selectedJob.responsibilities.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* REQUIREMENTS */}
                    <div style={{
                      marginTop: '20px',
                      background: 'white',
                      padding: '15px',
                      borderRadius: '12px'
                    }}>
                      <h2 style={{
                        fontSize: '22px',
                        marginBottom: '10px',
                        fontWeight: '600'
                      }}>
                        Requirements
                      </h2>

                      <ul style={{
                        paddingLeft: '20px',
                        color: '#444',
                        lineHeight: '2'
                      }}>
                        {selectedJob.requirements.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
              &nbsp;
              
          </div>
          
        ) : (
          <div style={{ textAlign: 'center', marginTop: '60px', color: '#888', fontFamily: 'system-ui' }}>
            <p style={{ fontSize: '40px' }}>💼</p>
            <h3 style={{ fontSize: '18px', fontWeight: '500' }}>Select a job to view details</h3>
            <p style={{ fontSize: '14px' }}>Click "Details" on any job card</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Project2;





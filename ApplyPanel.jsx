import React, { useState, useEffect } from 'react';

const ApplyPanel = ({ job, onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', resume: 0 });
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 10);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 350);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm(prev => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone || !form.resume) {
      alert("Please fill all fields.");
      return;
    }
    setSubmitted(true);
  };

  const overlayStyle = {
    position: 'fixed',
     inset: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 1000,
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.35s ease',
  };

  const panelStyle = {
    position: 'fixed', top: 0, right: 0,
    width: '420px', height: '100vh',
    backgroundColor: '#fff',
    zIndex: 1001,
    boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
    transform: visible ? 'translateX(0)' : 'translateX(100%)',
    transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
    display: 'flex', flexDirection: 'column',
    fontFamily: 'system-ui',
    overflowY: 'auto',
  };

  const inputStyle = {
    width: '100%', padding: '12px 14px',
    border: '1.5px solid #e0e0e0', borderRadius: '10px',
    fontSize: '15px', outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  };

  const labelStyle = {
    fontSize: '13px', fontWeight: '600',
    color: '#555', marginBottom: '6px', display: 'block',
    textTransform: 'uppercase', letterSpacing: '0.05em',
  };

  return (
    <>
      {/* Backdrop */}
      <div style={overlayStyle} onClick={handleClose} />

      {/* Slide Panel */}
      <div style={panelStyle}>

        {/* Header */}
        <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #f0f0f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '700', color: '#111' }}>Apply Now</h2>
            <button onClick={handleClose} style={{
              background: '#f5f5f5', border: 'none', borderRadius: '50%',
              width: '36px', height: '36px', cursor: 'pointer', fontSize: '18px',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>✕</button>
          </div>

          {/* Job Info */}
          {job && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px', padding: '12px', backgroundColor: '#f8fffe', borderRadius: '10px', border: '1px solid #d1fae5' }}>
              <img src={job.logo} alt={job.company} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
              <div>
                <p style={{ margin: 0, fontWeight: '700', fontSize: '15px', color: '#111' }}>{job.title}</p>
                <p style={{ margin: 0, fontSize: '13px', color: '#16a34a' }}>{job.company} · {job.location}</p>
              </div>
            </div>
          )}
        </div>

        {/* Form or Success */}
        <div style={{ padding: '24px', flex: 1 }}>
          {submitted ? (
            <div style={{ textAlign: 'center', marginTop: '60px' }}>
              <div style={{ fontSize: '60px' }}>🎉</div>
              <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#16a34a', margin: '16px 0 8px' }}>Application Sent!</h3>
              <p style={{ color: '#777', fontSize: '15px' }}>
                Thanks <strong>{form.name}</strong>! We'll reach out at <strong>{form.email}</strong> in a 4 business days !!.
              </p>
              <button onClick={handleClose} style={{
                marginTop: '28px', padding: '12px 32px',
                backgroundColor: '#16a34a', color: 'white',
                border: 'none', borderRadius: '10px',
                fontSize: '15px', fontWeight: '600', cursor: 'pointer'
              }}>Close</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Name */}
              <div>
                <label style={labelStyle}>Full Name</label>
                <input name="name" type="text" placeholder="John Doe"
                  value={form.name} onChange={handleChange} style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#16a34a'}
                  onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email Address</label>
                <input name="email" type="email" placeholder="john@example.com"
                  value={form.email} onChange={handleChange} style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#16a34a'}
                  onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Phone Number</label>
                <input name="phone" type="tel" placeholder="+91 98765 43210"
                  value={form.phone} onChange={handleChange} style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#16a34a'}
                  onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                />
              </div>

              {/* Resume */}
              <div>
                <label style={labelStyle}>Resume (PDF)</label>
                <label style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '12px 14px', border: '1.5px dashed #16a34a',
                  borderRadius: '10px', cursor: 'pointer', backgroundColor: '#f8fffe'
                }}>
                  <span style={{ fontSize: '20px' }}>📎</span>
                  <span style={{ fontSize: '14px', color: form.resume ? '#16a34a' : '#888', fontWeight: form.resume ? '600' : '400' }}>
                    {form.resume ? form.resume.name : 'Click to upload your resume'}
                  </span>
                  <input name="resume" type="file" accept=".pdf,.doc,.docx"
                    onChange={handleChange} style={{ display: 'none' }} />
                </label>
              </div>

              {/* Submit */}
              <button onClick={handleSubmit} style={{
                width: '100%', padding: '14px',
                backgroundColor: '#16a34a', color: 'white',
                border: 'none', borderRadius: '10px',
                fontSize: '16px', fontWeight: '700', cursor: 'pointer',
                marginTop: '8px', transition: 'background-color 0.2s'
              }}
                onMouseEnter={e => e.target.style.backgroundColor = '#15803d'}
                onMouseLeave={e => e.target.style.backgroundColor = '#16a34a'}
              >
                Submit Application →
              </button>

            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ApplyPanel;
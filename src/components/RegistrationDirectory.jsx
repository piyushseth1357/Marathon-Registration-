import { useState, useEffect } from 'react';
import { desanitizeInput } from '../utils/security';

export default function RegistrationDirectory({ registrations, onDeleteRegistration, onClearAll }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReg, setSelectedReg] = useState(null);
  
  // Handle keyboard escape key to close details modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedReg) {
        setSelectedReg(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedReg]);

  // Format category name for nice display
  const getCategoryLabel = (cat) => {
    switch (cat) {
      case '5k_fun_run': return '5K Fun Run';
      case '10k_run': return '10K Run';
      case 'half_marathon': return 'Half Marathon (21.1K)';
      case 'full_marathon': return 'Full Marathon (42.2K)';
      default: return cat;
    }
  };

  // Filter registrations based on search query
  const filteredRegistrations = registrations.filter((reg) => {
    const query = searchTerm.toLowerCase();
    const name = desanitizeInput(reg.fullName || '').toLowerCase();
    const email = desanitizeInput(reg.email || '').toLowerCase();
    const id = (reg.id || '').toLowerCase();
    return name.includes(query) || email.includes(query) || id.includes(query);
  });

  // Export registrations data to CSV
  const handleExportCSV = () => {
    if (registrations.length === 0) return;

    // Build headers
    const headers = ['Registration ID', 'Full Name', 'Email', 'Phone', 'DOB', 'Gender', 'Category', 'T-Shirt Size', 'Previous Marathons', 'Medical Notes', 'Registered At'];
    
    // Build rows
    const rows = registrations.map((reg) => [
      reg.id,
      `"${desanitizeInput(reg.fullName).replace(/"/g, '""')}"`,
      `"${desanitizeInput(reg.email).replace(/"/g, '""')}"`,
      `"${desanitizeInput(reg.phone).replace(/"/g, '""')}"`,
      reg.dob,
      reg.gender,
      getCategoryLabel(reg.category),
      reg.tshirtSize,
      reg.previousMarathons,
      `"${desanitizeInput(reg.medicalNotes || '').replace(/"/g, '""')}"`,
      reg.registeredAt
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `marathon_registrations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Registration Directory</h2>

      {/* Directory Actions */}
      <div className="directory-actions">
        <input
          type="search"
          placeholder="Search by ID, Name, or Email..."
          className="form-control search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search registrations directory"
        />
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleExportCSV}
            disabled={registrations.length === 0}
            aria-label="Export registrations to CSV file"
          >
            Export CSV
          </button>
          {registrations.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ color: 'var(--color-error-base)', borderColor: 'var(--color-error-border)' }}
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all registration data? This cannot be undone.')) {
                  onClearAll();
                }
              }}
              aria-label="Clear all registrations data"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Main List Table */}
      {filteredRegistrations.length === 0 ? (
        <div className="empty-state" role="alert" aria-live="polite">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="48" 
            height="48" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </svg>
          <h3>No data found</h3>
          <p>
            {registrations.length === 0 
              ? 'No runners have been registered yet. Use the registration form tab to add entries.' 
              : 'No registrations match your search query.'}
          </p>
        </div>
      ) : (
        <div className="directory-table-container">
          <table className="directory-table" aria-label="Registered runners directory">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Category</th>
                <th scope="col">Registered Date</th>
                <th scope="col" style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegistrations.map((reg) => (
                <tr key={reg.id}>
                  <td style={{ fontWeight: 600, fontFamily: 'monospace' }}>{reg.id}</td>
                  <td>{desanitizeInput(reg.fullName)}</td>
                  <td>{desanitizeInput(reg.email)}</td>
                  <td>
                    <span className="badge">
                      {getCategoryLabel(reg.category)}
                    </span>
                  </td>
                  <td>{new Date(reg.registeredAt).toLocaleDateString()}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      <button
                        type="button"
                        className="btn-action"
                        onClick={() => setSelectedReg(reg)}
                        aria-label={`View details for runner ${desanitizeInput(reg.fullName)}`}
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        className="btn-action"
                        style={{ color: 'var(--color-error-base)' }}
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete registration ${reg.id}?`)) {
                            onDeleteRegistration(reg.id);
                          }
                        }}
                        aria-label={`Delete registration for runner ${desanitizeInput(reg.fullName)}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Accessible Detail Modal */}
      {selectedReg && (
        <div 
          className="modal-overlay" 
          onClick={() => setSelectedReg(null)}
          role="presentation"
        >
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal-header">
              <h3 id="modal-title" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                Registration Details - {selectedReg.id}
              </h3>
              <button 
                type="button" 
                className="btn-action" 
                onClick={() => setSelectedReg(null)}
                aria-label="Close modal dialog"
                style={{ fontSize: '1.1rem', padding: '2px 8px', border: 'none', background: '#eee' }}
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body">
              <div className="review-section">
                <div className="review-row">
                  <div className="review-label">Full Name</div>
                  <div className="review-val">{desanitizeInput(selectedReg.fullName)}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Email Address</div>
                  <div className="review-val">{desanitizeInput(selectedReg.email)}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Phone Number</div>
                  <div className="review-val">{desanitizeInput(selectedReg.phone)}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Date of Birth</div>
                  <div className="review-val">{selectedReg.dob}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Gender</div>
                  <div className="review-val" style={{ textTransform: 'capitalize' }}>
                    {selectedReg.gender === 'prefer-not-to-say' ? 'Prefer not to say' : selectedReg.gender}
                  </div>
                </div>
                <div className="review-row">
                  <div className="review-label">Event Category</div>
                  <div className="review-val">{getCategoryLabel(selectedReg.category)}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">T-Shirt Size</div>
                  <div className="review-val">{selectedReg.tshirtSize}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Previous Marathons</div>
                  <div className="review-val">{selectedReg.previousMarathons}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Medical Conditions</div>
                  <div className="review-val">
                    {selectedReg.medicalNotes ? desanitizeInput(selectedReg.medicalNotes) : 'None reported'}
                  </div>
                </div>
                <div className="review-row">
                  <div className="review-label">Registration Date</div>
                  <div className="review-val">{new Date(selectedReg.registeredAt).toLocaleString()}</div>
                </div>
                <div className="review-row">
                  <div className="review-label">Digital Signature</div>
                  <div className="review-val" style={{ fontFamily: 'cursive', fontSize: '1rem' }}>
                    {desanitizeInput(selectedReg.signature)}
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => setSelectedReg(null)}
                aria-label="Close details modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

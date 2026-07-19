import { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import RegistrationDirectory from './components/RegistrationDirectory';

export default function App() {
  const [activeTab, setActiveTab] = useState('register');
  const [registrations, setRegistrations] = useState(() => {
    try {
      const stored = localStorage.getItem('marathon_registrations');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to read registrations from localStorage:', e);
      return [];
    }
  });
  const [isSlowConnection, setIsSlowConnection] = useState(false);


  // Save registration entry
  const handleSubmitRegistration = (newRegistration) => {
    setRegistrations((prev) => {
      const updated = [newRegistration, ...prev];
      localStorage.setItem('marathon_registrations', JSON.stringify(updated));
      return updated;
    });
  };

  // Delete specific registration entry
  const handleDeleteRegistration = (id) => {
    setRegistrations((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      localStorage.setItem('marathon_registrations', JSON.stringify(updated));
      return updated;
    });
  };

  // Clear all registrations
  const handleClearAll = () => {
    setRegistrations([]);
    localStorage.removeItem('marathon_registrations');
  };

  return (
    <>
      {/* Header bar */}
      <header className="header">
        <div className="header-inner">
          <div className="brand" aria-label="Marathon Registration Portal Brand">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span>Marathon Register</span>
          </div>
          
          <nav className="nav-tabs" aria-label="Main Navigation">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setActiveTab('register')}
              aria-label="Switch to runner registration form"
              aria-current={activeTab === 'register' ? 'page' : undefined}
            >
              Register Runner
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'directory' ? 'active' : ''}`}
              onClick={() => setActiveTab('directory')}
              aria-label="Switch to registered runners directory list"
              aria-current={activeTab === 'directory' ? 'page' : undefined}
            >
              Directory ({registrations.length})
            </button>
          </nav>

          {/* Connection Simulator toggle */}
          <div className="simulator-widget">
            <label className="checkbox-option">
              <input
                type="checkbox"
                checked={isSlowConnection}
                onChange={(e) => setIsSlowConnection(e.target.checked)}
                aria-label="Toggle simulated slow 3G network mode"
              />
              <span>Simulate Slow 3G</span>
            </label>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="container" id="main-content">
        {activeTab === 'register' ? (
          <RegistrationForm 
            onSubmitRegistration={handleSubmitRegistration}
            isSlowConnection={isSlowConnection}
          />
        ) : (
          <RegistrationDirectory 
            registrations={registrations}
            onDeleteRegistration={handleDeleteRegistration}
            onClearAll={handleClearAll}
          />
        )}
      </main>

      {/* Footer */}
      <footer 
        style={{ 
          textAlign: 'center', 
          padding: 'var(--spacing-md)', 
          fontSize: '0.8rem', 
          color: 'var(--color-text-tertiary)',
          borderTop: '1px solid var(--color-border-light)',
          backgroundColor: 'var(--color-bg-card)'
        }}
      >
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 var(--spacing-md)' }}>
          &copy; {new Date().getFullYear()} Marathon Event Inc. All rights reserved. Floor Operations Suite.
        </div>
      </footer>
    </>
  );
}

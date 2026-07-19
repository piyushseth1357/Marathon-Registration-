export default function StepSubmissionStatus({ isSubmitting, error, registrationId, onReset }) {
  if (isSubmitting) {
    return (
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: 'var(--spacing-xl) 0',
          minHeight: '200px'
        }}
        aria-live="polite"
        aria-busy="true"
      >
        <div className="spinner" role="status" aria-label="Saving registration data..."></div>
        <p style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>
          Submitting registration. Please wait...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: 'var(--spacing-lg) 0' }}>
        <div 
          style={{ 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--color-error-bg)',
            border: '2px solid var(--color-error-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--spacing-md)',
            color: 'var(--color-error-base)',
            fontSize: '1.75rem',
            fontWeight: 'bold'
          }}
        >
          !
        </div>
        <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>Submission Failed</h3>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
          {error}
        </p>
        <button type="button" className="btn btn-primary" onClick={onReset}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', padding: 'var(--spacing-lg) 0' }}>
      <div 
        style={{ 
          width: '64px', 
          height: '64px', 
          borderRadius: '50%', 
          backgroundColor: 'var(--color-success-bg)',
          border: '2px solid var(--color-success-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--spacing-md)',
          color: 'var(--color-success-base)',
          fontSize: '1.75rem'
        }}
        aria-hidden="true"
      >
        ✓
      </div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>Registration Confirmed!</h3>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
        The runner has been successfully registered in the system database.
      </p>
      
      <div 
        style={{ 
          backgroundColor: '#f5f5f5', 
          border: '1px solid var(--color-border-light)', 
          padding: 'var(--spacing-md)', 
          borderRadius: 'var(--border-radius)',
          maxWidth: '320px',
          margin: '0 auto var(--spacing-lg)'
        }}
      >
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', display: 'block', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
          Assigned Registration ID
        </span>
        <span style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'monospace', color: 'var(--color-text-primary)' }}>
          {registrationId}
        </span>
      </div>

      <button type="button" className="btn btn-primary" onClick={onReset}>
        Register Another Runner
      </button>
    </div>
  );
}

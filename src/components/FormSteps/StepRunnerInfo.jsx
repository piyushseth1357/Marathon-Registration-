import { sanitizeInput, desanitizeInput } from '../../utils/security';

export default function StepRunnerInfo({ formData, errors, onChange, onBlurField }) {
  const handleInputChange = (field, value) => {
    // Sanitize input before storing in state
    const sanitizedValue = sanitizeInput(value);
    onChange(field, sanitizedValue);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Runner Information</h2>
      
      {/* Full Name */}
      <div className="form-group">
        <label htmlFor="fullName" className="form-label required">
          Full Name (First and Last Name)
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          className={`form-control ${errors.fullName ? 'error' : ''}`}
          placeholder="e.g. John Doe"
          value={desanitizeInput(formData.fullName || '')}
          onChange={(e) => handleInputChange('fullName', e.target.value)}
          onBlur={() => onBlurField('fullName')}
          aria-required="true"
          aria-invalid={errors.fullName ? 'true' : 'false'}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
        />
        {errors.fullName && (
          <span id="fullName-error" className="form-error-msg" role="alert">
            {errors.fullName}
          </span>
        )}
      </div>

      {/* Email Address */}
      <div className="form-group">
        <label htmlFor="email" className="form-label required">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className={`form-control ${errors.email ? 'error' : ''}`}
          placeholder="e.g. name@company.com"
          value={desanitizeInput(formData.email || '')}
          onChange={(e) => handleInputChange('email', e.target.value)}
          onBlur={() => onBlurField('email')}
          aria-required="true"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span id="email-error" className="form-error-msg" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-grid-2">
        {/* Phone Number */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label required">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={`form-control ${errors.phone ? 'error' : ''}`}
            placeholder="e.g. 10 digits or international (+1...)"
            value={desanitizeInput(formData.phone || '')}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            onBlur={() => onBlurField('phone')}
            aria-required="true"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <span id="phone-error" className="form-error-msg" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        {/* Date of Birth */}
        <div className="form-group">
          <label htmlFor="dob" className="form-label required">
            Date of Birth (Must be 18+)
          </label>
          <input
            type="date"
            id="dob"
            name="dob"
            className={`form-control ${errors.dob ? 'error' : ''}`}
            value={formData.dob || ''}
            onChange={(e) => onChange('dob', e.target.value)}
            onBlur={() => onBlurField('dob')}
            aria-required="true"
            aria-invalid={errors.dob ? 'true' : 'false'}
            aria-describedby={errors.dob ? 'dob-error' : undefined}
          />
          {errors.dob && (
            <span id="dob-error" className="form-error-msg" role="alert">
              {errors.dob}
            </span>
          )}
        </div>
      </div>

      {/* Gender Selection */}
      <div className="form-group">
        <span className="form-label required" id="gender-group-label">
          Gender
        </span>
        <div 
          className="radio-group" 
          role="radiogroup" 
          aria-labelledby="gender-group-label"
          aria-required="true"
        >
          {['male', 'female', 'non-binary', 'prefer-not-to-say'].map((option) => {
            const labelText = option === 'prefer-not-to-say' 
              ? 'Prefer not to say' 
              : option.charAt(0).toUpperCase() + option.slice(1);
            return (
              <label key={option} className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={formData.gender === option}
                  onChange={(e) => onChange('gender', e.target.value)}
                  onBlur={() => onBlurField('gender')}
                  aria-label={labelText}
                />
                <span>{labelText}</span>
              </label>
            );
          })}
        </div>
        {errors.gender && (
          <span className="form-error-msg" role="alert">
            {errors.gender}
          </span>
        )}
      </div>
    </div>
  );
}

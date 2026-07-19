import { sanitizeInput, desanitizeInput } from '../../utils/security';

export default function StepMarathonDetails({ formData, errors, onChange, onBlurField }) {
  const handleTextAreaChange = (field, value) => {
    const sanitizedValue = sanitizeInput(value);
    onChange(field, sanitizedValue);
  };

  const handleNumberChange = (value) => {
    // Ensure it's a valid integer or empty
    if (value === '') {
      onChange('previousMarathons', '');
      return;
    }
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      onChange('previousMarathons', parsed);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Marathon & Fitness Information</h2>

      <div className="form-grid-2">
        {/* Marathon Category */}
        <div className="form-group">
          <label htmlFor="category" className="form-label required">
            Marathon Event Category
          </label>
          <select
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'error' : ''}`}
            value={formData.category}
            onChange={(e) => onChange('category', e.target.value)}
            onBlur={() => onBlurField('category')}
            aria-required="true"
            aria-invalid={errors.category ? 'true' : 'false'}
            aria-describedby={errors.category ? 'category-error' : undefined}
          >
            <option value="5k_fun_run">5K Fun Run</option>
            <option value="10k_run">10K Run</option>
            <option value="half_marathon">Half Marathon (21.1K)</option>
            <option value="full_marathon">Full Marathon (42.2K)</option>
          </select>
          {errors.category && (
            <span id="category-error" className="form-error-msg" role="alert">
              {errors.category}
            </span>
          )}
        </div>

        {/* Previous Marathons */}
        <div className="form-group">
          <label htmlFor="previousMarathons" className="form-label required">
            Previous Marathons Completed
          </label>
          <input
            type="number"
            id="previousMarathons"
            name="previousMarathons"
            min="0"
            className={`form-control ${errors.previousMarathons ? 'error' : ''}`}
            value={formData.previousMarathons === '' ? '' : formData.previousMarathons}
            onChange={(e) => handleNumberChange(e.target.value)}
            onBlur={() => onBlurField('previousMarathons')}
            aria-required="true"
            aria-invalid={errors.previousMarathons ? 'true' : 'false'}
            aria-describedby={errors.previousMarathons ? 'previousMarathons-error' : undefined}
          />
          {errors.previousMarathons && (
            <span id="previousMarathons-error" className="form-error-msg" role="alert">
              {errors.previousMarathons}
            </span>
          )}
        </div>
      </div>

      {/* T-Shirt Size */}
      <div className="form-group">
        <span className="form-label required" id="tshirt-group-label">
          T-Shirt Size Selection
        </span>
        <div 
          className="radio-group" 
          role="radiogroup" 
          aria-labelledby="tshirt-group-label"
          aria-required="true"
        >
          {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
            <label key={size} className="radio-option">
              <input
                type="radio"
                name="tshirtSize"
                value={size}
                checked={formData.tshirtSize === size}
                onChange={(e) => onChange('tshirtSize', e.target.value)}
                onBlur={() => onBlurField('tshirtSize')}
                aria-label={`Size ${size}`}
              />
              <span>{size}</span>
            </label>
          ))}
        </div>
        {errors.tshirtSize && (
          <span className="form-error-msg" role="alert">
            {errors.tshirtSize}
          </span>
        )}
      </div>

      {/* Medical Notes / Allergies */}
      <div className="form-group">
        <label htmlFor="medicalNotes" className="form-label">
          Medical Conditions / Allergies (Optional)
        </label>
        <textarea
          id="medicalNotes"
          name="medicalNotes"
          className="form-control"
          rows="3"
          placeholder="Please describe any medical conditions, allergies, or emergency medical info..."
          value={desanitizeInput(formData.medicalNotes || '')}
          onChange={(e) => handleTextAreaChange('medicalNotes', e.target.value)}
          aria-required="false"
        />
      </div>
    </div>
  );
}

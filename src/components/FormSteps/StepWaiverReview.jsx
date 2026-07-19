import { desanitizeInput, sanitizeInput } from '../../utils/security';

export default function StepWaiverReview({ formData, errors, onChange, onBlurField }) {
  // Format Category display name
  const getCategoryName = (cat) => {
    switch (cat) {
      case '5k_fun_run': return '5K Fun Run';
      case '10k_run': return '10K Run';
      case 'half_marathon': return 'Half Marathon (21.1K)';
      case 'full_marathon': return 'Full Marathon (42.2K)';
      default: return cat;
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Review & Waiver Consent</h2>

      {/* Review Section */}
      <div className="review-section" aria-label="Registration details summary">
        <div className="review-row">
          <div className="review-label">Full Name</div>
          <div className="review-val">{desanitizeInput(formData.fullName)}</div>
        </div>
        <div className="review-row">
          <div className="review-label">Email Address</div>
          <div className="review-val">{desanitizeInput(formData.email)}</div>
        </div>
        <div className="review-row">
          <div className="review-label">Phone Number</div>
          <div className="review-val">{desanitizeInput(formData.phone)}</div>
        </div>
        <div className="review-row">
          <div className="review-label">Date of Birth</div>
          <div className="review-val">{formData.dob}</div>
        </div>
        <div className="review-row">
          <div className="review-label">Gender</div>
          <div className="review-val" style={{ textTransform: 'capitalize' }}>
            {formData.gender === 'prefer-not-to-say' ? 'Prefer not to say' : formData.gender}
          </div>
        </div>
        <div className="review-row">
          <div className="review-label">Marathon Category</div>
          <div className="review-val">{getCategoryName(formData.category)}</div>
        </div>
        <div className="review-row">
          <div className="review-label">Previous Marathons</div>
          <div className="review-val">{formData.previousMarathons}</div>
        </div>
        <div className="review-row">
          <div className="review-label">T-Shirt Size</div>
          <div className="review-val">{formData.tshirtSize}</div>
        </div>
        <div className="review-row">
          <div className="review-label">Medical Conditions</div>
          <div className="review-val">
            {formData.medicalNotes ? desanitizeInput(formData.medicalNotes) : 'None reported'}
          </div>
        </div>
      </div>

      {/* Liability Waiver text */}
      <span className="form-label" id="waiver-title">Liability Waiver</span>
      <div className="waiver-box" tabIndex="0" aria-label="Liability waiver legal agreement text">
        <p style={{ marginBottom: '8px' }}><strong>1. ASSUMPTION OF RISK:</strong> I know that running a road race is a potentially hazardous activity, which could cause injury or death. I should not enter and run unless I am medically able and properly trained. By my signature, I certify that I am medically able to perform this event, and am in good health, and I am properly trained.</p>
        <p style={{ marginBottom: '8px' }}><strong>2. RELEASE OF LIABILITY:</strong> I agree to abide by any decision of a race official relative to any aspect of my participation in this event, including the right of any official to deny or suspend my participation for any reason whatsoever. I assume all risks associated with running in this event, including but not limited to: falls, contact with other participants, the effects of the weather, traffic, and road conditions.</p>
        <p style={{ marginBottom: '8px' }}><strong>3. INDEMNITY:</strong> Having read this waiver and knowing these facts and in consideration of your accepting my entry, I, for myself and anyone entitled to act on my behalf, waive and release the Marathon Event, the City of Marathon, all event sponsors, and their representatives and successors from all claims or liabilities of any kind arising out of my participation in this event.</p>
      </div>

      {/* Waiver Checkbox */}
      <div className="form-group">
        <label className="checkbox-option">
          <input
            type="checkbox"
            name="waiverAccepted"
            checked={formData.waiverAccepted}
            onChange={(e) => onChange('waiverAccepted', e.target.checked)}
            onBlur={() => onBlurField('waiverAccepted')}
            aria-required="true"
            aria-invalid={errors.waiverAccepted ? 'true' : 'false'}
            aria-describedby={errors.waiverAccepted ? 'waiverAccepted-error' : undefined}
          />
          <span>I have read, understood, and agree to the Liability Waiver stated above.</span>
        </label>
        {errors.waiverAccepted && (
          <span id="waiverAccepted-error" className="form-error-msg" role="alert" style={{ marginLeft: '24px' }}>
            {errors.waiverAccepted}
          </span>
        )}
      </div>

      {/* Digital Signature */}
      <div className="form-group" style={{ marginTop: 'var(--spacing-md)' }}>
        <label htmlFor="signature" className="form-label required">
          Digital Signature (Type your Full Name to sign off)
        </label>
        <input
          type="text"
          id="signature"
          name="signature"
          className={`form-control ${errors.signature ? 'error' : ''}`}
          placeholder="Type your exact full name as written above"
          value={desanitizeInput(formData.signature || '')}
          onChange={(e) => onChange('signature', sanitizeInput(e.target.value))}
          onBlur={() => onBlurField('signature')}
          aria-required="true"
          aria-invalid={errors.signature ? 'true' : 'false'}
          aria-describedby={errors.signature ? 'signature-error' : undefined}
        />
        {errors.signature && (
          <span id="signature-error" className="form-error-msg" role="alert">
            {errors.signature}
          </span>
        )}
      </div>
    </div>
  );
}

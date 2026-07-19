import { useState } from 'react';
import StepRunnerInfo from './FormSteps/StepRunnerInfo';
import StepMarathonDetails from './FormSteps/StepMarathonDetails';
import StepWaiverReview from './FormSteps/StepWaiverReview';
import StepSubmissionStatus from './FormSteps/StepSubmissionStatus';
import { 
  validateFullName, 
  validateEmail, 
  validatePhone, 
  validateDOB, 
  validateSignature 
} from '../utils/validation';

const INITIAL_FORM_STATE = {
  fullName: '',
  email: '',
  phone: '',
  dob: '',
  gender: '',
  category: '5k_fun_run',
  tshirtSize: 'M',
  previousMarathons: 0,
  medicalNotes: '',
  waiverAccepted: false,
  signature: ''
};

export default function RegistrationForm({ onSubmitRegistration, isSlowConnection }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);
  const [registrationId, setRegistrationId] = useState(null);

  // Updates specific fields in form state
  const handleFieldChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error for this field dynamically as user corrects it
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };

  // Run validation for a specific field on blur
  const handleFieldBlur = (field) => {
    const errorMsg = validateField(field, formData[field]);
    setErrors(prev => ({
      ...prev,
      [field]: errorMsg
    }));
  };

  // Validation logic per field
  const validateField = (field, value) => {
    switch (field) {
      case 'fullName':
        if (!value || value.trim() === '') return 'Full Name is required.';
        return validateFullName(value) ? null : 'Please enter a valid First and Last Name (alphabetic, min 2 chars each).';
      case 'email':
        if (!value || value.trim() === '') return 'Email is required.';
        return validateEmail(value) ? null : 'Please enter a valid email address.';
      case 'phone':
        if (!value || value.trim() === '') return 'Phone Number is required.';
        return validatePhone(value) ? null : 'Please enter a valid phone number (min 10 digits).';
      case 'dob':
        if (!value) return 'Date of Birth is required.';
        return validateDOB(value) ? null : 'Runner must be between 18 and 100 years of age.';
      case 'gender':
        return value ? null : 'Please select a gender.';
      case 'category':
        return value ? null : 'Please select an event category.';
      case 'previousMarathons':
        if (value === '' || value === undefined) return 'Please specify previous marathons (enter 0 if none).';
        return parseInt(value, 10) >= 0 ? null : 'Previous marathons must be 0 or greater.';
      case 'tshirtSize':
        return value ? null : 'Please select a T-shirt size.';
      case 'waiverAccepted':
        return value === true ? null : 'You must accept the liability waiver to register.';
      case 'signature':
        if (!value || value.trim() === '') return 'Signature is required.';
        return validateSignature(value, formData.fullName) ? null : 'Signature must exactly match Full Name (case-insensitive).';
      default:
        return null;
    }
  };

  // Validate the current step before transitioning
  const validateCurrentStep = () => {
    const newErrors = {};
    
    if (step === 1) {
      const nameErr = validateField('fullName', formData.fullName);
      const emailErr = validateField('email', formData.email);
      const phoneErr = validateField('phone', formData.phone);
      const dobErr = validateField('dob', formData.dob);
      const genErr = validateField('gender', formData.gender);
      
      if (nameErr) newErrors.fullName = nameErr;
      if (emailErr) newErrors.email = emailErr;
      if (phoneErr) newErrors.phone = phoneErr;
      if (dobErr) newErrors.dob = dobErr;
      if (genErr) newErrors.gender = genErr;
    } else if (step === 2) {
      const catErr = validateField('category', formData.category);
      const prevErr = validateField('previousMarathons', formData.previousMarathons);
      const sizeErr = validateField('tshirtSize', formData.tshirtSize);

      if (catErr) newErrors.category = catErr;
      if (prevErr) newErrors.previousMarathons = prevErr;
      if (sizeErr) newErrors.tshirtSize = sizeErr;
    } else if (step === 3) {
      const waiverErr = validateField('waiverAccepted', formData.waiverAccepted);
      const sigErr = validateField('signature', formData.signature);

      if (waiverErr) newErrors.waiverAccepted = waiverErr;
      if (sigErr) newErrors.signature = sigErr;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!validateCurrentStep()) return;

    setStep(4);
    setIsSubmitting(true);
    setSubmissionError(null);

    // Simulated API submission delay
    const delay = isSlowConnection ? 3500 : 1200; // Slow 3G simulator vs Stable connection
    
    setTimeout(() => {
      try {
        const uniqueId = `RUN-${Math.floor(100000 + Math.random() * 900000)}`;
        const registrationData = {
          ...formData,
          id: uniqueId,
          registeredAt: new Date().toISOString()
        };

        // Save to parent list
        onSubmitRegistration(registrationData);

        // Simulated Telemetry Analytics ping required by NFR 3
        console.log(`[Analytics] User interacted with Complex Registration Form - Completed Registration ID: ${uniqueId}`);

        setRegistrationId(uniqueId);
        setIsSubmitting(false);
      } catch {
        setSubmissionError('Failed to process registration. Database sync error.');
        setIsSubmitting(false);
      }
    }, delay);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setRegistrationId(null);
    setSubmissionError(null);
    setStep(1);
  };

  // Render the step node class names
  const getStepNodeClass = (nodeNum) => {
    if (step === nodeNum) return 'step-node active';
    if (step > nodeNum || registrationId) return 'step-node completed';
    return 'step-node';
  };

  return (
    <div className="card">
      {/* Progress Indicators */}
      <div className="step-indicator" role="navigation" aria-label="Registration Form Steps">
        <div className={getStepNodeClass(1)}>
          1
          <span className="step-label">Runner Info</span>
        </div>
        <div className={getStepNodeClass(2)}>
          2
          <span className="step-label">Event Details</span>
        </div>
        <div className={getStepNodeClass(3)}>
          3
          <span className="step-label">Consent & Review</span>
        </div>
      </div>

      {/* Steps Rendering */}
      <form onSubmit={(e) => e.preventDefault()} noValidate>
        {step === 1 && (
          <StepRunnerInfo
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            onBlurField={handleFieldBlur}
          />
        )}
        
        {step === 2 && (
          <StepMarathonDetails
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            onBlurField={handleFieldBlur}
          />
        )}

        {step === 3 && (
          <StepWaiverReview
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
            onBlurField={handleFieldBlur}
          />
        )}

        {step === 4 && (
          <StepSubmissionStatus
            isSubmitting={isSubmitting}
            error={submissionError}
            registrationId={registrationId}
            onReset={handleReset}
          />
        )}

        {/* Form Nav Buttons */}
        {step < 4 && (
          <div className="btn-row">
            {step > 1 ? (
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleBack}
                aria-label="Go back to previous step"
              >
                Back
              </button>
            ) : (
              <div /> // Spacer
            )}

            {step < 3 ? (
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={handleNext}
                aria-label="Continue to next step"
              >
                Next
              </button>
            ) : (
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={handleSubmit}
                aria-label="Submit registration form"
              >
                Submit Registration
              </button>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

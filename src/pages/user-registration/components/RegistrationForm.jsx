import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegistrationForm = ({ onStepChange, currentStep, onFormSubmit, selectedPackage }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    panCard: '',
    referralCode: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    agreeMarketing: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const validatePAN = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex?.test(pan);
  };

  const validateMobile = (mobile) => {
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex?.test(mobile);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Real-time validation for specific fields
    if (field === 'panCard' && value) {
      const panUpper = value?.toUpperCase();
      setFormData(prev => ({ ...prev, panCard: panUpper }));
      if (!validatePAN(panUpper)) {
        setErrors(prev => ({ ...prev, panCard: 'Invalid PAN format (e.g., ABCDE1234F)' }));
      }
    }

    if (field === 'mobile' && value) {
      if (!validateMobile(value)) {
        setErrors(prev => ({ ...prev, mobile: 'Invalid mobile number format' }));
      }
    }

    if (field === 'email' && value) {
      if (!validateEmail(value)) {
        setErrors(prev => ({ ...prev, email: 'Invalid email format' }));
      }
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
      if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
      if (!formData?.email?.trim()) newErrors.email = 'Email is required';
      else if (!validateEmail(formData?.email)) newErrors.email = 'Invalid email format';
      if (!formData?.mobile?.trim()) newErrors.mobile = 'Mobile number is required';
      else if (!validateMobile(formData?.mobile)) newErrors.mobile = 'Invalid mobile number';
    }

    if (step === 2) {
      if (!formData?.panCard?.trim()) newErrors.panCard = 'PAN card is required';
      else if (!validatePAN(formData?.panCard)) newErrors.panCard = 'Invalid PAN format';
      if (!formData?.password) newErrors.password = 'Password is required';
      else if (formData?.password?.length < 8) newErrors.password = 'Password must be at least 8 characters';
      if (!formData?.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
      else if (formData?.password !== formData?.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }

    if (step === 3) {
      if (!formData?.agreeTerms) newErrors.agreeTerms = 'You must agree to terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep === 1) {
        // Send OTP for mobile verification
        setOtpSent(true);
      }
      onStepChange(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    onStepChange(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onFormSubmit({
        ...formData,
        selectedPackage,
        registrationDate: new Date()?.toISOString()
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const sendOTP = () => {
    // Mock OTP sending
    setOtpSent(true);
    // In real app, this would trigger SMS/email OTP
  };

  const verifyOTP = () => {
    // Mock OTP verification
    if (otp === '123456') {
      handleNextStep();
    } else {
      setErrors({ otp: 'Invalid OTP. Use 123456 for demo.' });
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Personal Information</h2>
        <p className="text-muted-foreground">Let's start with your basic details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="First Name"
          type="text"
          placeholder="Enter your first name"
          value={formData?.firstName}
          onChange={(e) => handleInputChange('firstName', e?.target?.value)}
          error={errors?.firstName}
          required
        />
        <Input
          label="Last Name"
          type="text"
          placeholder="Enter your last name"
          value={formData?.lastName}
          onChange={(e) => handleInputChange('lastName', e?.target?.value)}
          error={errors?.lastName}
          required
        />
      </div>

      <Input
        label="Email Address"
        type="email"
        placeholder="Enter your email address"
        value={formData?.email}
        onChange={(e) => handleInputChange('email', e?.target?.value)}
        error={errors?.email}
        description="We'll send important updates to this email"
        required
      />

      <Input
        label="Mobile Number"
        type="tel"
        placeholder="Enter 10-digit mobile number"
        value={formData?.mobile}
        onChange={(e) => handleInputChange('mobile', e?.target?.value)}
        error={errors?.mobile}
        description="OTP will be sent to this number for verification"
        required
      />

      <Input
        label="Referral Code (Optional)"
        type="text"
        placeholder="Enter referral code if you have one"
        value={formData?.referralCode}
        onChange={(e) => handleInputChange('referralCode', e?.target?.value)}
        description="Get additional benefits with a valid referral code"
      />

      <div className="flex justify-end">
        <Button
          onClick={handleNextStep}
          iconName="ArrowRight"
          iconPosition="right"
          className="px-8"
        >
          Continue
        </Button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">KYC Verification</h2>
        <p className="text-muted-foreground">Secure your account with PAN verification</p>
      </div>

      {!otpSent ? (
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
            <div>
              <h4 className="font-medium text-warning mb-1">Mobile Verification Required</h4>
              <p className="text-sm text-muted-foreground">
                Please verify your mobile number before proceeding with KYC details.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={sendOTP}
                className="mt-2"
                iconName="Send"
                iconPosition="left"
              >
                Send OTP
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-success/10 border border-success/20 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Icon name="CheckCircle" size={20} color="var(--color-success)" />
            <div className="flex-1">
              <h4 className="font-medium text-success mb-2">Verify OTP</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Enter the 6-digit OTP sent to +91 {formData?.mobile}
              </p>
              <div className="flex space-x-2">
                <Input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e?.target?.value)}
                  error={errors?.otp}
                  className="flex-1"
                />
                <Button
                  onClick={verifyOTP}
                  disabled={otp?.length !== 6}
                  iconName="Check"
                >
                  Verify
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Demo OTP: 123456
              </p>
            </div>
          </div>
        </div>
      )}

      <Input
        label="PAN Card Number"
        type="text"
        placeholder="ABCDE1234F"
        value={formData?.panCard}
        onChange={(e) => handleInputChange('panCard', e?.target?.value?.toUpperCase())}
        error={errors?.panCard}
        description="PAN card is required for KYC compliance and commission payments"
        required
        disabled={!otpSent}
      />

      <Input
        label="Create Password"
        type="password"
        placeholder="Enter a strong password"
        value={formData?.password}
        onChange={(e) => handleInputChange('password', e?.target?.value)}
        error={errors?.password}
        description="Minimum 8 characters with letters and numbers"
        required
        disabled={!otpSent}
      />

      <Input
        label="Confirm Password"
        type="password"
        placeholder="Re-enter your password"
        value={formData?.confirmPassword}
        onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
        error={errors?.confirmPassword}
        required
        disabled={!otpSent}
      />

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevStep}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Back
        </Button>
        <Button
          onClick={handleNextStep}
          iconName="ArrowRight"
          iconPosition="right"
          disabled={!otpSent}
          className="px-8"
        >
          Continue
        </Button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Final Step</h2>
        <p className="text-muted-foreground">Review and confirm your registration</p>
      </div>

      <div className="bg-muted rounded-lg p-6 space-y-4">
        <h3 className="font-semibold text-foreground mb-4">Registration Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Name:</span>
            <span className="ml-2 font-medium">{formData?.firstName} {formData?.lastName}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Email:</span>
            <span className="ml-2 font-medium">{formData?.email}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Mobile:</span>
            <span className="ml-2 font-medium">+91 {formData?.mobile}</span>
          </div>
          <div>
            <span className="text-muted-foreground">PAN:</span>
            <span className="ml-2 font-medium">{formData?.panCard}</span>
          </div>
          {formData?.referralCode && (
            <div>
              <span className="text-muted-foreground">Referral Code:</span>
              <span className="ml-2 font-medium">{formData?.referralCode}</span>
            </div>
          )}
          <div>
            <span className="text-muted-foreground">Selected Package:</span>
            <span className="ml-2 font-medium text-primary">{selectedPackage?.name}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Checkbox
          label="I agree to the Terms and Conditions and Privacy Policy"
          checked={formData?.agreeTerms}
          onChange={(e) => handleInputChange('agreeTerms', e?.target?.checked)}
          error={errors?.agreeTerms}
          required
        />
        
        <Checkbox
          label="I agree to receive marketing communications and updates"
          checked={formData?.agreeMarketing}
          onChange={(e) => handleInputChange('agreeMarketing', e?.target?.checked)}
          description="You can unsubscribe at any time"
        />
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} color="var(--color-primary)" />
          <div>
            <h4 className="font-medium text-primary mb-1">Secure Registration</h4>
            <p className="text-sm text-muted-foreground">
              Your information is encrypted and secure. PAN verification ensures compliance with Indian regulations.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevStep}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Back
        </Button>
        <Button
          onClick={handleSubmit}
          loading={isSubmitting}
          iconName="Check"
          iconPosition="right"
          className="px-8"
        >
          Complete Registration
        </Button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      {currentStep === 1 && renderStep1()}
      {currentStep === 2 && renderStep2()}
      {currentStep === 3 && renderStep3()}
    </div>
  );
};

export default RegistrationForm;
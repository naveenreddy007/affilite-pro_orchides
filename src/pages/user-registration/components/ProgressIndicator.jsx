import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, totalSteps }) => {
  const steps = [
    { number: 1, title: 'Personal Info', description: 'Basic details' },
    { number: 2, title: 'KYC Verification', description: 'PAN & Security' },
    { number: 3, title: 'Confirmation', description: 'Review & Submit' }
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-border z-0">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          ></div>
        </div>

        {steps?.map((step, index) => {
          const isCompleted = currentStep > step?.number;
          const isCurrent = currentStep === step?.number;
          const isUpcoming = currentStep < step?.number;

          return (
            <div key={step?.number} className="flex flex-col items-center relative z-10">
              {/* Step Circle */}
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300
                ${isCompleted 
                  ? 'bg-primary border-primary text-primary-foreground' 
                  : isCurrent 
                    ? 'bg-primary border-primary text-primary-foreground animate-pulse' 
                    : 'bg-background border-border text-muted-foreground'
                }
              `}>
                {isCompleted ? (
                  <Icon name="Check" size={20} color="white" />
                ) : (
                  <span className="font-semibold">{step?.number}</span>
                )}
              </div>
              {/* Step Info */}
              <div className="mt-3 text-center max-w-24">
                <div className={`
                  text-sm font-medium transition-colors duration-300
                  ${isCurrent ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'}
                `}>
                  {step?.title}
                </div>
                <div className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  {step?.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Mobile Step Info */}
      <div className="mt-6 sm:hidden">
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">
            Step {currentStep} of {totalSteps}
          </div>
          <div className="text-sm text-muted-foreground">
            {steps?.[currentStep - 1]?.title} - {steps?.[currentStep - 1]?.description}
          </div>
        </div>
      </div>
      {/* Progress Percentage */}
      <div className="mt-4 text-center">
        <div className="text-sm text-muted-foreground">
          Progress: {Math.round((currentStep / totalSteps) * 100)}% Complete
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;
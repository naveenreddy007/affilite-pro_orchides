import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Bank-Grade Security',
      description: '256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'Secure Authentication',
      description: 'Multi-factor protection'
    },
    {
      icon: 'CheckCircle',
      title: 'PAN Verified',
      description: 'KYC compliant platform'
    },
    {
      icon: 'Award',
      title: 'Trusted by 50,000+',
      description: 'Active learners'
    }
  ];

  const complianceBadges = [
    {
      name: 'ISO 27001',
      description: 'Information Security Management'
    },
    {
      name: 'RBI Approved',
      description: 'Payment Gateway Certified'
    },
    {
      name: 'GST Registered',
      description: 'Tax Compliant Business'
    },
    {
      name: 'GDPR Ready',
      description: 'Data Protection Compliant'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Security Features */}
      <div className="grid grid-cols-2 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-card rounded-lg border border-border">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name={feature?.icon} size={16} color="var(--color-success)" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{feature?.title}</p>
              <p className="text-xs text-muted-foreground">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Compliance Badges */}
      <div className="bg-muted/50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-3 text-center">
          Certified & Compliant
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {complianceBadges?.map((badge, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name="Award" size={20} color="var(--color-primary)" />
              </div>
              <p className="text-xs font-medium text-foreground">{badge?.name}</p>
              <p className="text-xs text-muted-foreground">{badge?.description}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Security Notice */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} color="var(--color-accent)" />
          <div>
            <p className="text-sm font-medium text-accent mb-1">Secure Login</p>
            <p className="text-xs text-muted-foreground">
              Your login credentials are encrypted and never stored in plain text. 
              We use industry-standard security measures to protect your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;
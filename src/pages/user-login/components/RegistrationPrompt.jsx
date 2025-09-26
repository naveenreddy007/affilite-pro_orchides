import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RegistrationPrompt = () => {
  const benefits = [
    {
      icon: 'TrendingUp',
      title: 'Earn Commissions',
      description: 'Up to 40% on direct referrals'
    },
    {
      icon: 'BookOpen',
      title: 'Access Courses',
      description: '15+ premium video courses'
    },
    {
      icon: 'Users',
      title: 'Build Network',
      description: 'Multi-level earning potential'
    },
    {
      icon: 'Award',
      title: 'Get Certified',
      description: 'Industry-recognized certificates'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          New to AffiliateLearn Pro?
        </h2>
        <p className="text-muted-foreground text-sm">
          Join thousands of successful affiliates and start your earning journey today!
        </p>
      </div>
      {/* Benefits Grid */}
      <div className="grid grid-cols-2 gap-4">
        {benefits?.map((benefit, index) => (
          <div key={index} className="text-center space-y-2">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Icon name={benefit?.icon} size={18} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{benefit?.title}</p>
              <p className="text-xs text-muted-foreground">{benefit?.description}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Package Highlight */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Zap" size={16} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">Limited Time Offer</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Start with Silver Package at just ₹2,950 and unlock your earning potential
          </p>
        </div>
      </div>
      {/* Registration CTA */}
      <div className="space-y-3">
        <Link to="/user-registration" className="block">
          <Button
            variant="default"
            fullWidth
            iconName="UserPlus"
            iconPosition="right"
            className="h-12"
          >
            Create Free Account
          </Button>
        </Link>
        
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Already have an account?{' '}
            <span className="text-primary font-medium">Sign in above</span>
          </p>
        </div>
      </div>
      {/* Trust Elements */}
      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} />
            <span>Secure</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} />
            <span>KYC Verified</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={12} />
            <span>Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPrompt;
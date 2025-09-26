import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PackageSelection = ({ selectedPackage, onPackageSelect }) => {
  const [showGSTDetails, setShowGSTDetails] = useState(false);

  const packages = [
    {
      id: 'silver',
      name: 'Silver Package',
      price: 2950,
      originalPrice: 3500,
      gst: 531,
      totalPrice: 3481,
      popular: false,
      courses: 5,
      commissionRate: '10%',
      features: [
        'Access to 5 premium courses',
        'Basic affiliate dashboard',
        'Direct commission: 10%',
        'Email support',
        'Mobile app access',
        'Course completion certificates'
      ],
      color: 'bg-gray-500',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200'
    },
    {
      id: 'gold',
      name: 'Gold Package',
      price: 5310,
      originalPrice: 6500,
      gst: 955,
      totalPrice: 6265,
      popular: true,
      courses: 10,
      commissionRate: '15%',
      features: [
        'Access to 10 premium courses',
        'Advanced affiliate dashboard',
        'Direct commission: 15%',
        'Indirect commission: 5%',
        'Priority email & chat support',
        'Mobile app access',
        'Course completion certificates',
        'Monthly webinar access',
        'Referral bonus: ₹500'
      ],
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200'
    },
    {
      id: 'platinum',
      name: 'Platinum Package',
      price: 8850,
      originalPrice: 12000,
      gst: 1593,
      totalPrice: 10443,
      popular: false,
      courses: 15,
      commissionRate: '20%',
      features: [
        'Access to all 15 premium courses',
        'Premium affiliate dashboard',
        'Direct commission: 20%',
        'Indirect commission: 8%',
        '24/7 priority support',
        'Mobile app access',
        'Course completion certificates',
        'Weekly webinar access',
        'Referral bonus: ₹1000',
        'Personal mentor assignment',
        'Advanced analytics',
        'Custom referral materials'
      ],
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    }
  ];

  const calculateSavings = (originalPrice, currentPrice) => {
    const savings = originalPrice - currentPrice;
    const percentage = Math.round((savings / originalPrice) * 100);
    return { amount: savings, percentage };
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Choose Your Learning Package</h2>
        <p className="text-muted-foreground">Select the package that best fits your learning and earning goals</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {packages?.map((pkg) => {
          const savings = calculateSavings(pkg?.originalPrice, pkg?.price);
          const isSelected = selectedPackage?.id === pkg?.id;
          
          return (
            <div
              key={pkg?.id}
              className={`relative rounded-xl border-2 transition-all duration-300 hover:shadow-elevation-2 ${
                isSelected 
                  ? 'border-primary bg-primary/5 shadow-elevation-2' 
                  : pkg?.popular 
                    ? 'border-secondary bg-secondary/5' :'border-border bg-card hover:border-primary/50'
              }`}
            >
              {pkg?.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              {savings?.percentage > 0 && (
                <div className="absolute -top-3 right-4">
                  <div className="bg-error text-error-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Save {savings?.percentage}%
                  </div>
                </div>
              )}
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${pkg?.bgColor} mb-4`}>
                    <div className={`w-6 h-6 rounded ${pkg?.color}`}></div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-2">{pkg?.name}</h3>
                  
                  <div className="space-y-1">
                    {pkg?.originalPrice > pkg?.price && (
                      <div className="text-sm text-muted-foreground line-through">
                        ₹{pkg?.originalPrice?.toLocaleString('en-IN')}
                      </div>
                    )}
                    <div className="text-3xl font-bold text-foreground">
                      ₹{pkg?.price?.toLocaleString('en-IN')}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      + GST ₹{pkg?.gst?.toLocaleString('en-IN')}
                    </div>
                    <div className="text-lg font-semibold text-primary">
                      Total: ₹{pkg?.totalPrice?.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Courses Included:</span>
                    <span className="font-medium text-foreground">{pkg?.courses} Courses</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Commission Rate:</span>
                    <span className="font-medium text-success">{pkg?.commissionRate}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {pkg?.features?.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Icon 
                        name="Check" 
                        size={16} 
                        color="var(--color-success)" 
                        className="mt-0.5 flex-shrink-0" 
                      />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant={isSelected ? "default" : "outline"}
                  fullWidth
                  onClick={() => onPackageSelect(pkg)}
                  iconName={isSelected ? "Check" : "ArrowRight"}
                  iconPosition="right"
                  className="mb-4"
                >
                  {isSelected ? 'Selected' : 'Choose Package'}
                </Button>

                {isSelected && (
                  <div className="text-center">
                    <button
                      onClick={() => setShowGSTDetails(!showGSTDetails)}
                      className="text-sm text-primary hover:text-primary/80 transition-colors"
                    >
                      {showGSTDetails ? 'Hide' : 'View'} GST Breakdown
                    </button>
                  </div>
                )}
              </div>
              {isSelected && showGSTDetails && (
                <div className="border-t border-border p-4 bg-muted/50">
                  <h4 className="font-medium text-foreground mb-3">Price Breakdown</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Price:</span>
                      <span className="font-medium">₹{pkg?.price?.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">GST (18%):</span>
                      <span className="font-medium">₹{pkg?.gst?.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-semibold">
                      <span>Total Amount:</span>
                      <span className="text-primary">₹{pkg?.totalPrice?.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <Icon name="Info" size={24} color="var(--color-primary)" className="flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-primary mb-2">Package Benefits</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• All packages include lifetime access to purchased courses</li>
              <li>• Commission earnings are processed monthly</li>
              <li>• Upgrade to higher packages anytime with price difference</li>
              <li>• 30-day money-back guarantee on all packages</li>
              <li>• All prices include applicable taxes as per Indian regulations</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-3 p-4 bg-success/10 rounded-lg border border-success/20">
          <Icon name="Shield" size={20} color="var(--color-success)" />
          <div>
            <div className="font-medium text-success text-sm">Secure Payment</div>
            <div className="text-xs text-muted-foreground">256-bit SSL encryption</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-4 bg-primary/10 rounded-lg border border-primary/20">
          <Icon name="Award" size={20} color="var(--color-primary)" />
          <div>
            <div className="font-medium text-primary text-sm">Certified Courses</div>
            <div className="text-xs text-muted-foreground">Industry recognized</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
          <Icon name="Users" size={20} color="var(--color-secondary)" />
          <div>
            <div className="font-medium text-secondary text-sm">Community Access</div>
            <div className="text-xs text-muted-foreground">Join 10,000+ learners</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageSelection;
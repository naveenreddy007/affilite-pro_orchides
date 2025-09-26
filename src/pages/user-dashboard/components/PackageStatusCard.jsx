import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PackageStatusCard = ({ packageData, onUpgrade }) => {
  const getPackageColor = (tier) => {
    switch (tier) {
      case 'Silver': return 'var(--color-muted-foreground)';
      case 'Gold': return 'var(--color-accent)';
      case 'Platinum': return 'var(--color-primary)';
      default: return 'var(--color-muted-foreground)';
    }
  };

  const getPackageBg = (tier) => {
    switch (tier) {
      case 'Silver': return 'bg-muted';
      case 'Gold': return 'bg-accent/10';
      case 'Platinum': return 'bg-primary/10';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-elevation-1">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg ${getPackageBg(packageData?.tier)} flex items-center justify-center`}>
            <Icon name="Crown" size={24} color={getPackageColor(packageData?.tier)} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{packageData?.tier} Package</h3>
            <p className="text-sm text-muted-foreground">Active since {packageData?.activeSince}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPackageBg(packageData?.tier)}`} 
             style={{ color: getPackageColor(packageData?.tier) }}>
          {packageData?.status}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Commission Rate</p>
          <p className="text-lg font-semibold text-foreground">{packageData?.commissionRate}%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Courses Access</p>
          <p className="text-lg font-semibold text-foreground">{packageData?.coursesAccess}</p>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Benefits Used</span>
          <span className="text-foreground">{packageData?.benefitsUsed}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="h-2 rounded-full transition-all duration-300"
            style={{ 
              width: `${packageData?.benefitsUsed}%`,
              backgroundColor: getPackageColor(packageData?.tier)
            }}
          ></div>
        </div>
      </div>
      {packageData?.tier !== 'Platinum' && (
        <Button 
          variant="outline" 
          className="w-full" 
          iconName="ArrowUp" 
          iconPosition="left"
          onClick={onUpgrade}
        >
          Upgrade Package
        </Button>
      )}
    </div>
  );
};

export default PackageStatusCard;
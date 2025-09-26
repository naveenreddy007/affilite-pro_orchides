import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCards = () => {
  const metrics = [
    {
      id: 'total-earnings',
      title: 'Total Earnings',
      value: '₹1,24,750',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'All-time commission earnings',
      color: 'primary'
    },
    {
      id: 'active-referrals',
      title: 'Active Referrals',
      value: '47',
      change: '+3',
      changeType: 'positive',
      icon: 'Users',
      description: 'Currently active referrals',
      color: 'secondary'
    },
    {
      id: 'conversion-rate',
      title: 'Conversion Rate',
      value: '68.5%',
      change: '+5.2%',
      changeType: 'positive',
      icon: 'Target',
      description: 'Referral to purchase conversion',
      color: 'accent'
    },
    {
      id: 'monthly-performance',
      title: 'This Month',
      value: '₹18,450',
      change: '+8.7%',
      changeType: 'positive',
      icon: 'Calendar',
      description: 'September 2024 earnings',
      color: 'success'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: {
        bg: 'bg-primary/10',
        icon: 'text-primary',
        border: 'border-primary/20'
      },
      secondary: {
        bg: 'bg-secondary/10',
        icon: 'text-secondary',
        border: 'border-secondary/20'
      },
      accent: {
        bg: 'bg-accent/10',
        icon: 'text-accent',
        border: 'border-accent/20'
      },
      success: {
        bg: 'bg-success/10',
        icon: 'text-success',
        border: 'border-success/20'
      }
    };
    return colorMap?.[color] || colorMap?.primary;
  };

  const getChangeColor = (changeType) => {
    return changeType === 'positive' ?'text-success' 
      : changeType === 'negative' ?'text-error' :'text-muted-foreground';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {metrics?.map((metric) => {
        const colors = getColorClasses(metric?.color);
        
        return (
          <div
            key={metric?.id}
            className="bg-card rounded-lg border border-border p-6 hover:shadow-elevation-2 transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${colors?.bg} ${colors?.border} border flex items-center justify-center`}>
                <Icon name={metric?.icon} size={20} className={colors?.icon} />
              </div>
              
              <div className={`flex items-center space-x-1 text-sm font-medium ${getChangeColor(metric?.changeType)}`}>
                <Icon 
                  name={metric?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                  size={14} 
                />
                <span>{metric?.change}</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">{metric?.title}</h3>
              <p className="text-2xl font-bold text-foreground">{metric?.value}</p>
              <p className="text-xs text-muted-foreground">{metric?.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsCards;
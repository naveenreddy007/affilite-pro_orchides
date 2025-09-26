import React from 'react';
import Icon from '../../../components/AppIcon';

const EarningsCard = ({ title, amount, change, changeType, icon, iconColor, bgColor }) => {
  return (
    <div className={`${bgColor} rounded-lg p-3 md:p-6 border border-border shadow-elevation-1`}>
      <div className="flex items-center justify-between mb-2 md:mb-4">
        <div className="flex items-center space-x-2 md:space-x-3">
          <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center`} style={{ backgroundColor: iconColor + '20' }}>
            <Icon name={icon} size={16} className="md:w-5 md:h-5" color={iconColor} />
          </div>
          <h3 className="text-xs md:text-sm font-medium text-muted-foreground leading-tight">{title}</h3>
        </div>
        <div className="flex items-center space-x-1">
          <Icon 
            name={changeType === 'increase' ? 'TrendingUp' : 'TrendingDown'} 
            size={14} 
            className="md:w-4 md:h-4"
            color={changeType === 'increase' ? 'var(--color-success)' : 'var(--color-error)'} 
          />
          <span className={`text-xs md:text-sm font-medium ${
            changeType === 'increase' ? 'text-success' : 'text-error'
          }`}>
            {change}%
          </span>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-lg md:text-2xl font-bold text-foreground">₹{amount?.toLocaleString('en-IN')}</p>
        <p className="text-xs text-muted-foreground">Updated 2 minutes ago</p>
      </div>
    </div>
  );
};

export default EarningsCard;
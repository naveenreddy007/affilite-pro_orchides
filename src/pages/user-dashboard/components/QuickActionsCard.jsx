import React from 'react';
import Button from '../../../components/ui/Button';

const QuickActionsCard = ({ onEnrollCourse, onWithdrawCommission, onViewReports, onManageProfile }) => {
  const actions = [
    {
      title: 'Enroll in Course',
      description: 'Browse and enroll in new courses',
      icon: 'BookOpen',
      color: 'primary',
      onClick: onEnrollCourse
    },
    {
      title: 'Withdraw Commission',
      description: 'Request commission withdrawal',
      icon: 'Wallet',
      color: 'success',
      onClick: onWithdrawCommission
    },
    {
      title: 'View Reports',
      description: 'Detailed earnings and activity reports',
      icon: 'BarChart3',
      color: 'accent',
      onClick: onViewReports
    },
    {
      title: 'Manage Profile',
      description: 'Update profile and bank details',
      icon: 'Settings',
      color: 'secondary',
      onClick: onManageProfile
    }
  ];

  const getVariant = (color) => {
    switch (color) {
      case 'success': return 'success';
      case 'accent': return 'warning';
      case 'secondary': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-elevation-1">
      <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions?.map((action, index) => (
          <Button
            key={index}
            variant={getVariant(action?.color)}
            className="h-auto p-4 flex-col items-start text-left"
            iconName={action?.icon}
            iconPosition="left"
            onClick={action?.onClick}
          >
            <div className="w-full">
              <div className="font-medium mb-1">{action?.title}</div>
              <div className="text-xs opacity-80">{action?.description}</div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsCard;
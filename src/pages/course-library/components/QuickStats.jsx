import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ userPackage, enrolledCourses, completedCourses, totalProgress, availableCourses }) => {
  const getPackageColor = (packageType) => {
    switch (packageType) {
      case 'Silver':
        return 'text-gray-600 bg-gray-100';
      case 'Gold':
        return 'text-yellow-600 bg-yellow-100';
      case 'Platinum':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const stats = [
    {
      label: 'Current Package',
      value: userPackage,
      icon: 'Crown',
      color: getPackageColor(userPackage),
      description: 'Your active plan'
    },
    {
      label: 'Enrolled Courses',
      value: enrolledCourses,
      icon: 'BookOpen',
      color: 'text-primary bg-primary/10',
      description: 'Currently learning'
    },
    {
      label: 'Completed',
      value: completedCourses,
      icon: 'CheckCircle',
      color: 'text-success bg-success/10',
      description: 'Courses finished'
    },
    {
      label: 'Overall Progress',
      value: `${totalProgress}%`,
      icon: 'TrendingUp',
      color: 'text-accent bg-accent/10',
      description: 'Learning progress'
    },
    {
      label: 'Available Courses',
      value: availableCourses,
      icon: 'Library',
      color: 'text-secondary bg-secondary/10',
      description: 'Ready to enroll'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Learning Overview</h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Calendar" size={16} />
          <span>Updated today</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats?.map((stat, index) => (
          <div key={index} className="text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3 ${stat?.color}`}>
              <Icon name={stat?.icon} size={20} />
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-foreground">{stat?.value}</div>
              <div className="text-sm font-medium text-foreground">{stat?.label}</div>
              <div className="text-xs text-muted-foreground">{stat?.description}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Progress Bar for Overall Learning */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Learning Journey</span>
          <span className="text-sm text-muted-foreground">{totalProgress}% Complete</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
            style={{ width: `${totalProgress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Beginner</span>
          <span>Intermediate</span>
          <span>Advanced</span>
        </div>
      </div>
    </div>
  );
};

export default QuickStats;
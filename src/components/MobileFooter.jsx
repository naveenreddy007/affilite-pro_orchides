import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from './AppIcon';

const MobileFooter = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const footerItems = [
    {
      id: 'dashboard',
      icon: 'Home',
      label: 'Dashboard',
      path: '/user-dashboard',
      activeColor: 'var(--color-primary)'
    },
    {
      id: 'courses',
      icon: 'BookOpen',
      label: 'Courses',
      path: '/course-library',
      activeColor: 'var(--color-secondary)'
    },
    {
      id: 'commission',
      icon: 'TrendingUp',
      label: 'Commission',
      path: '/commission-dashboard',
      activeColor: 'var(--color-success)'
    },
    {
      id: 'referral',
      icon: 'Users',
      label: 'Referrals',
      path: '/referral-management',
      activeColor: 'var(--color-accent)'
    }
  ];

  const isActive = (path) => {
    return location?.pathname === path || (path === '/commission-dashboard' && location?.pathname === '/');
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-elevation-3 z-50 md:hidden">
      <div className="flex items-center justify-around py-2 px-2 safe-area-inset-bottom">
        {footerItems?.map((item) => {
          const isItemActive = isActive(item?.path);
          return (
            <button
              key={item?.id}
              onClick={() => handleNavigation(item?.path)}
              className={`flex flex-col items-center justify-center p-3 rounded-xl min-w-0 flex-1 mx-1 transition-all duration-300 touch-manipulation ${
                isItemActive 
                  ? 'bg-muted scale-105 shadow-sm' 
                  : 'hover:bg-muted/50 active:scale-95 active:bg-muted/30'
              }`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
              aria-label={`Navigate to ${item?.label}`}
            >
              <div className={`transition-all duration-200 ${isItemActive ? 'transform -translate-y-0.5' : ''}`}>
                <Icon 
                  name={item?.icon} 
                  size={22} 
                  color={isItemActive ? item?.activeColor : 'var(--color-muted-foreground)'} 
                />
              </div>
              <span 
                className={`text-xs font-medium mt-1.5 transition-all duration-200 ${
                  isItemActive 
                    ? 'text-foreground scale-105 font-semibold' 
                    : 'text-muted-foreground'
                } truncate leading-none`}
              >
                {item?.label}
              </span>
            </button>
          );
        })}
      </div>
      
      {/* Enhanced safe area padding for devices with home indicators */}
      <div className="h-safe-area-inset-bottom bg-card"></div>
    </div>
  );
};

export default MobileFooter;
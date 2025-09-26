import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [currentBalance, setCurrentBalance] = useState(12450.75);
  const [recentEarnings, setRecentEarnings] = useState(245.50);
  const [courseProgress, setCourseProgress] = useState(68);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'commission', message: 'New commission earned: ₹125.00', time: '2 min ago', read: false },
    { id: 2, type: 'course', message: 'Course "Digital Marketing Basics" completed', time: '1 hour ago', read: false },
    { id: 3, type: 'referral', message: 'New referral joined your network', time: '3 hours ago', read: true },
  ]);
  
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'Courses', path: '/course-library', icon: 'BookOpen' },
    { label: 'Commissions', path: '/commission-dashboard', icon: 'TrendingUp' },
    { label: 'Referrals', path: '/referral-management', icon: 'Users' },
  ];

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const handleNotificationClick = (notificationId) => {
    setNotifications(prev => 
      prev?.map(n => n?.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const copyReferralCode = () => {
    const referralCode = 'ALP-REF-2024-001';
    navigator.clipboard?.writeText(referralCode);
    // Add toast notification here
  };

  const handleLogout = () => {
    // Implement logout logic
    console.log('Logging out...');
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event?.target?.closest('.dropdown-container')) {
        setIsNotificationOpen(false);
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBalance(prev => prev + Math.random() * 10);
      if (Math.random() > 0.95) {
        setRecentEarnings(prev => prev + Math.random() * 50);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-elevation-1">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <Link to="/user-dashboard" className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="GraduationCap" size={20} color="white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-foreground">AffiliateLearn</span>
            <span className="text-xs text-primary font-medium">Pro</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                location?.pathname === item?.path
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Earnings Ticker */}
          <div className="flex items-center space-x-4 px-4 py-2 bg-success/10 rounded-lg border border-success/20">
            <div className="flex items-center space-x-2">
              <Icon name="Wallet" size={16} color="var(--color-success)" />
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Balance</span>
                <span className="text-sm font-mono font-medium text-success">
                  ₹{currentBalance?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="flex items-center space-x-2">
              <Icon name="TrendingUp" size={16} color="var(--color-secondary)" />
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Today</span>
                <span className="text-sm font-mono font-medium text-secondary">
                  +₹{recentEarnings?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Course Progress */}
          <div className="flex items-center space-x-2 px-3 py-2 bg-accent/10 rounded-lg border border-accent/20">
            <div className="relative w-8 h-8">
              <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 32 32">
                <circle
                  cx="16"
                  cy="16"
                  r="12"
                  stroke="var(--color-muted)"
                  strokeWidth="3"
                  fill="none"
                />
                <circle
                  cx="16"
                  cy="16"
                  r="12"
                  stroke="var(--color-accent)"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray={`${courseProgress * 0.75} 75`}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-medium text-accent">{courseProgress}%</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Progress</span>
              <span className="text-sm font-medium text-accent">Learning</span>
            </div>
          </div>

          {/* Notifications */}
          <div className="relative dropdown-container">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>

            {isNotificationOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevation-3 animate-slide-in-from-top">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications?.map((notification) => (
                    <div
                      key={notification?.id}
                      className={`p-4 border-b border-border cursor-pointer hover:bg-muted transition-colors ${
                        !notification?.read ? 'bg-primary/5' : ''
                      }`}
                      onClick={() => handleNotificationClick(notification?.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification?.type === 'commission' ? 'bg-success' :
                          notification?.type === 'course' ? 'bg-accent' : 'bg-secondary'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm text-foreground">{notification?.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notification?.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative dropdown-container">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="rounded-full"
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
            </Button>

            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-elevation-3 animate-slide-in-from-top">
                <div className="p-4 border-b border-border">
                  <p className="font-medium text-foreground">John Doe</p>
                  <p className="text-sm text-muted-foreground">Premium Member</p>
                </div>
                <div className="p-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    iconName="Copy"
                    iconPosition="left"
                    onClick={copyReferralCode}
                  >
                    Copy Referral Code
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    iconName="Share2"
                    iconPosition="left"
                  >
                    Share Profile
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    iconName="Settings"
                    iconPosition="left"
                  >
                    Settings
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    iconName="HelpCircle"
                    iconPosition="left"
                  >
                    Help & Support
                  </Button>
                  <div className="border-t border-border my-2"></div>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-error hover:text-error hover:bg-error/10"
                    iconName="LogOut"
                    iconPosition="left"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
        </Button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border animate-slide-in-from-top">
          <div className="p-4 space-y-4">
            {/* Mobile Earnings Summary */}
            <div className="bg-success/10 rounded-lg p-4 border border-success/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-success">Current Balance</span>
                <span className="text-lg font-mono font-semibold text-success">
                  ₹{currentBalance?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Today's Earnings</span>
                <span className="text-sm font-mono font-medium text-secondary">
                  +₹{recentEarnings?.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    location?.pathname === item?.path
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.label}</span>
                </Link>
              ))}
            </nav>

            {/* Mobile Quick Actions */}
            <div className="border-t border-border pt-4 space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                iconName="Copy"
                iconPosition="left"
                onClick={copyReferralCode}
              >
                Copy Referral Code
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                iconName="Bell"
                iconPosition="left"
              >
                Notifications ({unreadCount})
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                iconName="Settings"
                iconPosition="left"
              >
                Settings
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-error hover:text-error hover:bg-error/10"
                iconName="LogOut"
                iconPosition="left"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
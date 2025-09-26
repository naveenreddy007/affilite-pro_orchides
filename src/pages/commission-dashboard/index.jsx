import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricsCards from './components/MetricsCards';
import CommissionChart from './components/CommissionChart';
import TransactionTable from './components/TransactionTable';
import WalletPanel from './components/WalletPanel';
import CommissionBreakdown from './components/CommissionBreakdown';

const CommissionDashboard = () => {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock real-time commission notifications
  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        type: 'commission',
        message: 'New commission earned: ₹796.50 from Priya Sharma (Gold Package)',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        read: false
      },
      {
        id: 2,
        type: 'referral',
        message: 'Rajesh Kumar completed Silver package purchase',
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        read: false
      }
    ];
    
    setNotifications(mockNotifications);
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        const newNotification = {
          id: Date.now(),
          type: 'commission',
          message: `New commission earned: ₹${(Math.random() * 1000 + 200)?.toFixed(2)}`,
          timestamp: new Date(),
          read: false
        };
        setNotifications(prev => [newNotification, ...prev?.slice(0, 4)]);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const markNotificationAsRead = (id) => {
    setNotifications(prev => 
      prev?.map(notif => notif?.id === id ? { ...notif, read: true } : notif)
    );
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Commission Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                Track your affiliate earnings and analyze performance metrics
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              {/* Real-time Notifications */}
              <div className="relative">
                <Button
                  variant="outline"
                  onClick={() => setShowNotifications(!showNotifications)}
                  iconName="Bell"
                  iconPosition="left"
                  className="relative"
                >
                  Updates
                  {unreadCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Button>
                
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevation-3 z-50">
                    <div className="p-4 border-b border-border">
                      <h3 className="font-semibold text-foreground">Recent Updates</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications?.length > 0 ? (
                        notifications?.map((notification) => (
                          <div
                            key={notification?.id}
                            className={`p-4 border-b border-border cursor-pointer hover:bg-muted transition-colors ${
                              !notification?.read ? 'bg-primary/5' : ''
                            }`}
                            onClick={() => markNotificationAsRead(notification?.id)}
                          >
                            <div className="flex items-start space-x-3">
                              <div className={`w-2 h-2 rounded-full mt-2 ${
                                notification?.type === 'commission' ? 'bg-success' : 'bg-secondary'
                              }`}></div>
                              <div className="flex-1">
                                <p className="text-sm text-foreground">{notification?.message}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {notification?.timestamp?.toLocaleTimeString('en-IN', { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                  })}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-muted-foreground">
                          <Icon name="Bell" size={24} className="mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No new updates</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
              >
                Export Report
              </Button>
              
              <Link to="/referral-management">
                <Button
                  variant="default"
                  iconName="Users"
                  iconPosition="left"
                >
                  Manage Referrals
                </Button>
              </Link>
            </div>
          </div>

          {/* Metrics Cards */}
          <MetricsCards />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-8">
            {/* Left Column - Charts and Tables */}
            <div className="xl:col-span-2 space-y-8">
              <CommissionChart />
              <CommissionBreakdown />
              <TransactionTable />
            </div>
            
            {/* Right Column - Wallet Panel */}
            <div className="xl:col-span-1">
              <WalletPanel />
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="mt-12 bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Navigation</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                to="/user-dashboard"
                className="flex items-center space-x-3 p-4 bg-background rounded-lg border border-border hover:shadow-elevation-1 transition-shadow"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="LayoutDashboard" size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Dashboard</p>
                  <p className="text-xs text-muted-foreground">Main overview</p>
                </div>
              </Link>
              
              <Link
                to="/course-library"
                className="flex items-center space-x-3 p-4 bg-background rounded-lg border border-border hover:shadow-elevation-1 transition-shadow"
              >
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Icon name="BookOpen" size={20} className="text-secondary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Courses</p>
                  <p className="text-xs text-muted-foreground">Learning library</p>
                </div>
              </Link>
              
              <Link
                to="/referral-management"
                className="flex items-center space-x-3 p-4 bg-background rounded-lg border border-border hover:shadow-elevation-1 transition-shadow"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Icon name="Users" size={20} className="text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Referrals</p>
                  <p className="text-xs text-muted-foreground">Manage network</p>
                </div>
              </Link>
              
              <div className="flex items-center space-x-3 p-4 bg-background rounded-lg border border-border opacity-50">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name="Settings" size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-muted-foreground">Settings</p>
                  <p className="text-xs text-muted-foreground">Coming soon</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              Commission data is updated in real-time. For tax reporting, please download detailed reports.
            </p>
            <p className="mt-1">
              Need help? <Link to="#" className="text-primary hover:underline">Contact Support</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommissionDashboard;
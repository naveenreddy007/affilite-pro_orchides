import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import ReferralCodeCard from './components/ReferralCodeCard';
import NetworkVisualization from './components/NetworkVisualization';
import ReferralAnalytics from './components/ReferralAnalytics';
import ReferralTable from './components/ReferralTable';
import SocialShareTemplates from './components/SocialShareTemplates';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ReferralManagement = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for referral management
  const referralCode = "ALP-REF-2024-001";
  const totalReferrals = 47;
  const activeReferrals = 42;

  const networkData = [
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      packageType: "Gold",
      registrationDate: "15/08/2024",
      commissionEarned: 1250,
      level: 1,
      isActive: true,
      subReferrals: [
        {
          id: 11,
          name: "Priya Sharma",
          email: "priya.sharma@email.com",
          packageType: "Silver",
          registrationDate: "22/08/2024",
          commissionEarned: 450,
          level: 2,
          isActive: true
        },
        {
          id: 12,
          name: "Amit Patel",
          email: "amit.patel@email.com",
          packageType: "Platinum",
          registrationDate: "25/08/2024",
          commissionEarned: 850,
          level: 2,
          isActive: true
        }
      ]
    },
    {
      id: 2,
      name: "Sneha Gupta",
      email: "sneha.gupta@email.com",
      packageType: "Platinum",
      registrationDate: "18/08/2024",
      commissionEarned: 2100,
      level: 1,
      isActive: true,
      subReferrals: [
        {
          id: 21,
          name: "Vikram Singh",
          email: "vikram.singh@email.com",
          packageType: "Gold",
          registrationDate: "28/08/2024",
          commissionEarned: 625,
          level: 2,
          isActive: true
        }
      ]
    },
    {
      id: 3,
      name: "Arjun Reddy",
      email: "arjun.reddy@email.com",
      packageType: "Silver",
      registrationDate: "20/08/2024",
      commissionEarned: 750,
      level: 1,
      isActive: true,
      subReferrals: []
    },
    {
      id: 4,
      name: "Kavya Nair",
      email: "kavya.nair@email.com",
      packageType: "Gold",
      registrationDate: "12/08/2024",
      commissionEarned: 1450,
      level: 1,
      isActive: false,
      subReferrals: [
        {
          id: 41,
          name: "Rohit Jain",
          email: "rohit.jain@email.com",
          packageType: "Silver",
          registrationDate: "30/08/2024",
          commissionEarned: 350,
          level: 2,
          isActive: true
        },
        {
          id: 42,
          name: "Deepika Rao",
          email: "deepika.rao@email.com",
          packageType: "Gold",
          registrationDate: "02/09/2024",
          commissionEarned: 525,
          level: 2,
          isActive: true
        }
      ]
    },
    {
      id: 5,
      name: "Manish Agarwal",
      email: "manish.agarwal@email.com",
      packageType: "Platinum",
      registrationDate: "10/08/2024",
      commissionEarned: 1950,
      level: 1,
      isActive: true,
      subReferrals: []
    }
  ];

  // Flatten network data for table view
  const flattenedReferralData = networkData?.reduce((acc, user) => {
    acc?.push(user);
    if (user?.subReferrals && user?.subReferrals?.length > 0) {
      acc?.push(...user?.subReferrals);
    }
    return acc;
  }, []);

  const analyticsData = {
    totalClicks: 2023,
    conversionRate: 9.7,
    avgCommission: 485,
    bestDay: 'Saturday'
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'network', label: 'Network', icon: 'Users' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'templates', label: 'Share Templates', icon: 'Share2' },
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading referral data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile-optimized container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
        {/* Page Header - Mobile optimized */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 sm:space-x-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Users" size={18} color="white" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground truncate">Referral Management</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">Manage your referral network and track performance</p>
            </div>
          </div>

          {/* Quick Stats - Mobile responsive grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-primary/5 rounded-lg p-3 sm:p-4 border border-primary/20">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Icon name="Users" size={16} color="var(--color-primary)" />
                <div className="min-w-0 flex-1">
                  <div className="text-lg sm:text-2xl font-bold text-primary truncate">{totalReferrals}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Total Referrals</div>
                </div>
              </div>
            </div>
            <div className="bg-success/5 rounded-lg p-3 sm:p-4 border border-success/20">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Icon name="UserCheck" size={16} color="var(--color-success)" />
                <div className="min-w-0 flex-1">
                  <div className="text-lg sm:text-2xl font-bold text-success truncate">{activeReferrals}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Active Users</div>
                </div>
              </div>
            </div>
            <div className="bg-accent/5 rounded-lg p-3 sm:p-4 border border-accent/20">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Icon name="TrendingUp" size={16} color="var(--color-accent)" />
                <div className="min-w-0 flex-1">
                  <div className="text-lg sm:text-2xl font-bold text-accent truncate">₹12,450</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Total Earned</div>
                </div>
              </div>
            </div>
            <div className="bg-secondary/5 rounded-lg p-3 sm:p-4 border border-secondary/20">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Icon name="Target" size={16} color="var(--color-secondary)" />
                <div className="min-w-0 flex-1">
                  <div className="text-lg sm:text-2xl font-bold text-secondary truncate">9.7%</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Conversion Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation - Mobile horizontal scroll */}
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide pb-2">
            {tabs?.map((tab) => (
              <Button
                key={tab?.id}
                variant={activeTab === tab?.id ? 'default' : 'outline'}
                size="sm"
                iconName={tab?.icon}
                iconPosition="left"
                onClick={() => setActiveTab(tab?.id)}
                className="whitespace-nowrap flex-shrink-0"
              >
                {tab?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6 sm:space-y-8">
          {activeTab === 'overview' && (
            <>
              <ReferralCodeCard 
                referralCode={referralCode}
                totalReferrals={totalReferrals}
                activeReferrals={activeReferrals}
              />
              <ReferralTable referralData={flattenedReferralData} />
            </>
          )}

          {activeTab === 'network' && (
            <NetworkVisualization networkData={networkData} />
          )}

          {activeTab === 'analytics' && (
            <ReferralAnalytics analyticsData={analyticsData} />
          )}

          {activeTab === 'templates' && (
            <SocialShareTemplates referralCode={referralCode} />
          )}
        </div>

        {/* Quick Actions Footer - Mobile optimized */}
        <div className="mt-8 sm:mt-12 bg-card rounded-xl border border-border shadow-elevation-2 p-4 sm:p-6">
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">Need Help Growing Your Network?</h3>
              <p className="text-sm text-muted-foreground">Access our comprehensive referral guide and marketing resources</p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
              <Button
                variant="outline"
                size="sm"
                iconName="BookOpen"
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                Referral Guide
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="MessageSquare"
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                Get Support
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Zap"
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                Boost Performance
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralManagement;
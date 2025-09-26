import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import EarningsCard from './components/EarningsCard';
import PackageStatusCard from './components/PackageStatusCard';
import EarningsChart from './components/EarningsChart';
import CourseProgressCard from './components/CourseProgressCard';
import ReferralCard from './components/ReferralCard';
import QuickActionsCard from './components/QuickActionsCard';
import NotificationPanel from './components/NotificationPanel';
import MobileFooter from '../../components/MobileFooter';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState('30d');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'commission',
      title: 'New Commission Earned',
      message: 'You earned ₹125.00 from referral by Priya Sharma who purchased Gold package',
      amount: 125.00,
      timestamp: new Date(Date.now() - 120000),
      read: false
    },
    {
      id: 2,
      type: 'course',
      title: 'Course Completed',
      message: 'Congratulations! You have successfully completed "Digital Marketing Fundamentals" course',
      timestamp: new Date(Date.now() - 3600000),
      read: false
    },
    {
      id: 3,
      type: 'referral',
      title: 'New Referral Joined',
      message: 'Rahul Kumar joined using your referral code and purchased Silver package',
      amount: 85.00,
      timestamp: new Date(Date.now() - 10800000),
      read: true
    },
    {
      id: 4,
      type: 'system',
      title: 'KYC Verification Complete',
      message: 'Your PAN card verification has been approved. You can now withdraw commissions',
      timestamp: new Date(Date.now() - 86400000),
      read: true
    },
    {
      id: 5,
      type: 'commission',
      title: 'Indirect Commission',
      message: 'You earned ₹45.00 indirect commission from second-level referral',
      amount: 45.00,
      timestamp: new Date(Date.now() - 172800000),
      read: true
    }
  ]);

  // Mock data for earnings cards
  const earningsData = [
    {
      title: 'Total Earnings',
      amount: 12450.75,
      change: 12.5,
      changeType: 'increase',
      icon: 'Wallet',
      iconColor: 'var(--color-primary)',
      bgColor: 'bg-card'
    },
    {
      title: 'Direct Commissions',
      amount: 8250.50,
      change: 8.3,
      changeType: 'increase',
      icon: 'TrendingUp',
      iconColor: 'var(--color-success)',
      bgColor: 'bg-card'
    },
    {
      title: 'Indirect Commissions',
      amount: 4200.25,
      change: 15.7,
      changeType: 'increase',
      icon: 'Users',
      iconColor: 'var(--color-secondary)',
      bgColor: 'bg-card'
    },
    {
      title: 'This Month',
      amount: 2450.00,
      change: 22.1,
      changeType: 'increase',
      icon: 'Calendar',
      iconColor: 'var(--color-accent)',
      bgColor: 'bg-card'
    }
  ];

  // Mock data for package status
  const packageData = {
    tier: 'Gold',
    status: 'Active',
    activeSince: '15 Nov 2024',
    commissionRate: 15,
    coursesAccess: '10/15',
    benefitsUsed: 68
  };

  // Mock data for earnings chart
  const chartData = {
    '7d': [
      { date: '02 Dec', direct: 150, indirect: 75 },
      { date: '03 Dec', direct: 200, indirect: 100 },
      { date: '04 Dec', direct: 180, indirect: 90 },
      { date: '05 Dec', direct: 250, indirect: 125 },
      { date: '06 Dec', direct: 300, indirect: 150 },
      { date: '07 Dec', direct: 275, indirect: 140 },
      { date: '08 Dec', direct: 320, indirect: 160 }
    ],
    '30d': [
      { date: '09 Nov', direct: 1200, indirect: 600 },
      { date: '16 Nov', direct: 1500, indirect: 750 },
      { date: '23 Nov', direct: 1800, indirect: 900 },
      { date: '30 Nov', direct: 2100, indirect: 1050 },
      { date: '07 Dec', direct: 2450, indirect: 1225 },
      { date: '08 Dec', direct: 2650, indirect: 1325 }
    ],
    '90d': [
      { date: 'Sep', direct: 3500, indirect: 1750 },
      { date: 'Oct', direct: 4200, indirect: 2100 },
      { date: 'Nov', direct: 5100, indirect: 2550 },
      { date: 'Dec', direct: 2650, indirect: 1325 }
    ],
    '1y': [
      { date: 'Q1', direct: 8500, indirect: 4250 },
      { date: 'Q2', direct: 12000, indirect: 6000 },
      { date: 'Q3', direct: 15500, indirect: 7750 },
      { date: 'Q4', direct: 8300, indirect: 4150 }
    ]
  };

  // Mock data for course progress
  const courseProgress = [
    {
      id: 1,
      title: 'Advanced Affiliate Marketing Strategies',
      instructor: 'Dr. Rajesh Kumar',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      progress: 75,
      duration: '4h 30m'
    },
    {
      id: 2,
      title: 'Social Media Marketing Mastery',
      instructor: 'Priya Sharma',
      thumbnail: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?w=400&h=300&fit=crop',
      progress: 45,
      duration: '6h 15m'
    },
    {
      id: 3,
      title: 'Email Marketing Automation',
      instructor: 'Amit Patel',
      thumbnail: 'https://images.pixabay.com/photo/2016/11/29/06/15/plans-1867745_1280.jpg?w=400&h=300&fit=crop',
      progress: 0,
      duration: '3h 45m'
    }
  ];

  // Mock data for referral management
  const referralData = {
    code: 'ALP-REF-2024-001',
    totalReferrals: 24,
    thisMonth: 8,
    monthlyEarnings: 3250,
    recentReferrals: [
      {
        id: 1,
        name: 'Priya Sharma',
        joinDate: '6 Dec 2024',
        commission: 125,
        package: 'Gold'
      },
      {
        id: 2,
        name: 'Rahul Kumar',
        joinDate: '5 Dec 2024',
        commission: 85,
        package: 'Silver'
      },
      {
        id: 3,
        name: 'Sneha Patel',
        joinDate: '3 Dec 2024',
        commission: 175,
        package: 'Platinum'
      }
    ]
  };

  // Event handlers
  const handleUpgradePackage = () => {
    navigate('/course-library');
  };

  const handleTimeframeChange = (newTimeframe) => {
    setTimeframe(newTimeframe);
  };

  const handleViewAllCourses = () => {
    navigate('/course-library');
  };

  const handleResumeCourse = (courseId) => {
    navigate(`/course-library?course=${courseId}`);
  };

  const handleCopyReferralCode = async (code) => {
    try {
      await navigator.clipboard?.writeText(code);
      // Toast notification would go here
      console.log('Referral code copied:', code);
    } catch (error) {
      console.error('Failed to copy referral code:', error);
    }
  };

  const handleShareReferralLink = () => {
    const referralLink = `https://affiliatelearn.pro/register?ref=${referralData?.code}`;
    if (navigator.share) {
      navigator.share({
        title: 'Join AffiliateLearn Pro',
        text: 'Start earning with affiliate marketing education!',
        url: referralLink
      });
    } else {
      navigator.clipboard?.writeText(referralLink);
      // Toast notification would go here
    }
  };

  const handleEnrollCourse = () => {
    navigate('/course-library');
  };

  const handleWithdrawCommission = () => {
    navigate('/commission-dashboard');
  };

  const handleViewReports = () => {
    navigate('/commission-dashboard');
  };

  const handleManageProfile = () => {
    // Navigate to profile management page
    console.log('Navigate to profile management');
  };

  const handleMarkNotificationAsRead = (notificationId) => {
    setNotifications(prev =>
      prev?.map(notification =>
        notification?.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications(prev =>
      prev?.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleDismissNotification = (notificationId) => {
    setNotifications(prev =>
      prev?.filter(notification => notification?.id !== notificationId)
    );
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new notifications
      if (Math.random() > 0.98) {
        const newNotification = {
          id: Date.now(),
          type: 'commission',
          title: 'New Commission Earned',
          message: `You earned ₹${(Math.random() * 200 + 50)?.toFixed(2)} from a new referral`,
          amount: Math.random() * 200 + 50,
          timestamp: new Date(),
          read: false
        };
        setNotifications(prev => [newNotification, ...prev]);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
          {/* Welcome Section */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Welcome back, John! 👋
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Here's your affiliate marketing performance overview for today, {new Date()?.toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Earnings Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
            {earningsData?.map((earning, index) => (
              <EarningsCard
                key={index}
                title={earning?.title}
                amount={earning?.amount}
                change={earning?.change}
                changeType={earning?.changeType}
                icon={earning?.icon}
                iconColor={earning?.iconColor}
                bgColor={earning?.bgColor}
              />
            ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            {/* Left Column - Charts and Package Status */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              {/* Earnings Chart */}
              <EarningsChart
                data={chartData?.[timeframe]}
                timeframe={timeframe}
                onTimeframeChange={handleTimeframeChange}
              />

              {/* Package Status */}
              <PackageStatusCard
                packageData={packageData}
                onUpgrade={handleUpgradePackage}
              />
            </div>

            {/* Right Column - Course Progress */}
            <div className="space-y-6 md:space-y-8">
              <CourseProgressCard
                courses={courseProgress}
                onViewAll={handleViewAllCourses}
                onResumeCourse={handleResumeCourse}
              />
            </div>
          </div>

          {/* Secondary Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
            {/* Referral Management */}
            <ReferralCard
              referralData={referralData}
              onCopyCode={handleCopyReferralCode}
              onShareLink={handleShareReferralLink}
            />

            {/* Quick Actions */}
            <QuickActionsCard
              onEnrollCourse={handleEnrollCourse}
              onWithdrawCommission={handleWithdrawCommission}
              onViewReports={handleViewReports}
              onManageProfile={handleManageProfile}
            />
          </div>

          {/* Notifications Panel */}
          <div className="mb-6 md:mb-8">
            <NotificationPanel
              notifications={notifications}
              onMarkAsRead={handleMarkNotificationAsRead}
              onMarkAllAsRead={handleMarkAllNotificationsAsRead}
              onDismiss={handleDismissNotification}
            />
          </div>
        </div>
      </main>

      {/* Mobile Footer Navigation */}
      <MobileFooter />
    </div>
  );
};

export default UserDashboard;
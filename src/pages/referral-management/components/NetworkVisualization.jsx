import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NetworkVisualization = ({ networkData }) => {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [expandedUsers, setExpandedUsers] = useState(new Set());

  const toggleUserExpansion = (userId) => {
    const newExpanded = new Set(expandedUsers);
    if (newExpanded?.has(userId)) {
      newExpanded?.delete(userId);
    } else {
      newExpanded?.add(userId);
    }
    setExpandedUsers(newExpanded);
  };

  const getPackageColor = (packageType) => {
    switch (packageType) {
      case 'Silver': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'Gold': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Platinum': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPackagePrice = (packageType) => {
    switch (packageType) {
      case 'Silver': return '₹2,950';
      case 'Gold': return '₹5,310';
      case 'Platinum': return '₹8,850';
      default: return '₹0';
    }
  };

  const filteredData = selectedLevel === 'all' 
    ? networkData 
    : networkData?.filter(user => user?.level === parseInt(selectedLevel));

  const levelStats = {
    level1: networkData?.filter(u => u?.level === 1)?.length,
    level2: networkData?.filter(u => u?.level === 2)?.length,
    totalCommission: networkData?.reduce((sum, user) => sum + user?.commissionEarned, 0)
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-2 p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Network Overview</h2>
          <p className="text-sm text-muted-foreground">Your referral network structure</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <Button
            variant={selectedLevel === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedLevel('all')}
          >
            All Levels
          </Button>
          <Button
            variant={selectedLevel === '1' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedLevel('1')}
          >
            Level 1
          </Button>
          <Button
            variant={selectedLevel === '2' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedLevel('2')}
          >
            Level 2
          </Button>
        </div>
      </div>
      {/* Network Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} color="white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{levelStats?.level1}</div>
              <div className="text-sm text-muted-foreground">Direct Referrals</div>
            </div>
          </div>
        </div>
        <div className="bg-secondary/5 rounded-lg p-4 border border-secondary/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
              <Icon name="UserPlus" size={20} color="white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-secondary">{levelStats?.level2}</div>
              <div className="text-sm text-muted-foreground">Indirect Referrals</div>
            </div>
          </div>
        </div>
        <div className="bg-success/5 rounded-lg p-4 border border-success/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} color="white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-success">₹{levelStats?.totalCommission?.toLocaleString('en-IN')}</div>
              <div className="text-sm text-muted-foreground">Total Earned</div>
            </div>
          </div>
        </div>
      </div>
      {/* Network Tree */}
      <div className="space-y-4">
        <h3 className="font-medium text-foreground">Network Structure</h3>
        <div className="space-y-3">
          {filteredData?.map((user) => (
            <div key={user?.id} className="border border-border rounded-lg p-4 hover:shadow-elevation-1 transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} color="var(--color-primary)" />
                    </div>
                    <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      user?.level === 1 ? 'bg-primary text-white' : 'bg-secondary text-white'
                    }`}>
                      L{user?.level}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-foreground">{user?.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPackageColor(user?.packageType)}`}>
                        {user?.packageType}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Joined: {user?.registrationDate}</span>
                      <span>•</span>
                      <span>Package: {getPackagePrice(user?.packageType)}</span>
                      <span>•</span>
                      <span className="text-success font-medium">Earned: ₹{user?.commissionEarned?.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {user?.subReferrals && user?.subReferrals?.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName={expandedUsers?.has(user?.id) ? "ChevronUp" : "ChevronDown"}
                      onClick={() => toggleUserExpansion(user?.id)}
                    >
                      {user?.subReferrals?.length} referrals
                    </Button>
                  )}
                  <div className={`w-3 h-3 rounded-full ${user?.isActive ? 'bg-success' : 'bg-gray-300'}`}></div>
                </div>
              </div>

              {/* Sub-referrals */}
              {expandedUsers?.has(user?.id) && user?.subReferrals && (
                <div className="mt-4 pl-8 border-l-2 border-border space-y-2">
                  {user?.subReferrals?.map((subUser) => (
                    <div key={subUser?.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                          <Icon name="User" size={16} color="var(--color-secondary)" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-foreground text-sm">{subUser?.name}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPackageColor(subUser?.packageType)}`}>
                              {subUser?.packageType}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {subUser?.registrationDate} • ₹{subUser?.commissionEarned?.toLocaleString('en-IN')} earned
                          </div>
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${subUser?.isActive ? 'bg-success' : 'bg-gray-300'}`}></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NetworkVisualization;
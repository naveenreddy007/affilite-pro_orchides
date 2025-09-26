import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommissionBreakdown = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current-month');

  const breakdownData = {
    'current-month': {
      period: 'September 2024',
      directCommission: {
        amount: 12450,
        count: 23,
        rate: 15,
        packages: {
          silver: { count: 8, amount: 3540 },
          gold: { count: 10, amount: 7965 },
          platinum: { count: 5, amount: 6637.50 }
        }
      },
      indirectCommission: {
        amount: 6000,
        count: 47,
        rate: 5,
        packages: {
          silver: { count: 18, amount: 2655 },
          gold: { count: 20, amount: 5310 },
          platinum: { count: 9, amount: 3982.50 }
        }
      },
      totalGST: 3321,
      netEarnings: 15129
    },
    'last-month': {
      period: 'August 2024',
      directCommission: {
        amount: 10850,
        count: 19,
        rate: 15,
        packages: {
          silver: { count: 7, amount: 3097.50 },
          gold: { count: 8, amount: 6372 },
          platinum: { count: 4, amount: 5310 }
        }
      },
      indirectCommission: {
        amount: 5200,
        count: 38,
        rate: 5,
        packages: {
          silver: { count: 15, amount: 2212.50 },
          gold: { count: 16, amount: 4248 },
          platinum: { count: 7, amount: 3097.50 }
        }
      },
      totalGST: 2889,
      netEarnings: 13161
    }
  };

  const currentData = breakdownData?.[selectedPeriod];

  const packageColors = {
    silver: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' },
    gold: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200' },
    platinum: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' }
  };

  const CommissionCard = ({ title, data, type }) => (
    <div className="bg-background rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-foreground">{title}</h4>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
          type === 'direct' ?'bg-primary/10 text-primary border border-primary/20' :'bg-secondary/10 text-secondary border border-secondary/20'
        }`}>
          {data?.rate}% Rate
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-foreground">
            ₹{data?.amount?.toLocaleString('en-IN')}
          </span>
          <span className="text-sm text-muted-foreground">
            {data?.count} referrals
          </span>
        </div>
        
        <div className="space-y-2">
          {Object.entries(data?.packages)?.map(([packageType, packageData]) => {
            const colors = packageColors?.[packageType];
            return (
              <div key={packageType} className={`flex items-center justify-between p-3 rounded-lg ${colors?.bg} border ${colors?.border}`}>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${colors?.text} capitalize`}>
                    {packageType}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({packageData?.count} sales)
                  </span>
                </div>
                <span className={`text-sm font-semibold ${colors?.text}`}>
                  ₹{packageData?.amount?.toLocaleString('en-IN')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Commission Breakdown</h3>
          <p className="text-sm text-muted-foreground">Detailed analysis of your earnings structure</p>
        </div>
        
        <div className="flex items-center bg-muted rounded-lg p-1 mt-4 sm:mt-0">
          <Button
            variant={selectedPeriod === 'current-month' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedPeriod('current-month')}
            className="text-xs"
          >
            This Month
          </Button>
          <Button
            variant={selectedPeriod === 'last-month' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedPeriod('last-month')}
            className="text-xs"
          >
            Last Month
          </Button>
        </div>
      </div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-base font-medium text-foreground">
            {currentData?.period} Summary
          </h4>
          <Button variant="ghost" size="sm" iconName="Download" iconPosition="left">
            Export Report
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-primary/5 rounded-lg p-4 border border-primary/10">
            <p className="text-xs text-muted-foreground mb-1">Gross Earnings</p>
            <p className="text-lg font-bold text-primary">
              ₹{(currentData?.directCommission?.amount + currentData?.indirectCommission?.amount)?.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-secondary/5 rounded-lg p-4 border border-secondary/10">
            <p className="text-xs text-muted-foreground mb-1">Total GST</p>
            <p className="text-lg font-bold text-secondary">
              ₹{currentData?.totalGST?.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-success/5 rounded-lg p-4 border border-success/10">
            <p className="text-xs text-muted-foreground mb-1">Net Earnings</p>
            <p className="text-lg font-bold text-success">
              ₹{currentData?.netEarnings?.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-accent/5 rounded-lg p-4 border border-accent/10">
            <p className="text-xs text-muted-foreground mb-1">Total Referrals</p>
            <p className="text-lg font-bold text-accent">
              {currentData?.directCommission?.count + currentData?.indirectCommission?.count}
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CommissionCard 
          title="Direct Commission (Level 1)" 
          data={currentData?.directCommission} 
          type="direct"
        />
        <CommissionCard 
          title="Indirect Commission (Level 2)" 
          data={currentData?.indirectCommission} 
          type="indirect"
        />
      </div>
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Commission Structure</p>
            <p>
              <strong>Direct Commission:</strong> Earn 15% on packages purchased by users you directly refer.
            </p>
            <p>
              <strong>Indirect Commission:</strong> Earn 5% on packages purchased by users referred by your direct referrals.
            </p>
            <p className="mt-2">
              <strong>GST:</strong> 18% GST is applicable on all commission earnings as per Indian tax regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommissionBreakdown;
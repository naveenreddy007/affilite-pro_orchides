import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralAnalytics = ({ analyticsData }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const conversionData = [
    { month: 'Jan', clicks: 245, conversions: 23, rate: 9.4 },
    { month: 'Feb', clicks: 312, conversions: 31, rate: 9.9 },
    { month: 'Mar', clicks: 289, conversions: 28, rate: 9.7 },
    { month: 'Apr', clicks: 356, conversions: 34, rate: 9.5 },
    { month: 'May', clicks: 423, conversions: 42, rate: 9.9 },
    { month: 'Jun', clicks: 398, conversions: 39, rate: 9.8 },
  ];

  const sourceData = [
    { name: 'WhatsApp', value: 45, color: '#25D366' },
    { name: 'Direct Link', value: 25, color: '#1E40AF' },
    { name: 'Email', value: 15, color: '#7C3AED' },
    { name: 'Social Media', value: 10, color: '#F59E0B' },
    { name: 'Others', value: 5, color: '#6B7280' },
  ];

  const performanceMetrics = [
    {
      title: 'Total Clicks',
      value: '2,023',
      change: '+12.5%',
      trend: 'up',
      icon: 'MousePointer',
      color: 'primary'
    },
    {
      title: 'Conversion Rate',
      value: '9.7%',
      change: '+0.3%',
      trend: 'up',
      icon: 'TrendingUp',
      color: 'success'
    },
    {
      title: 'Avg. Commission',
      value: '₹485',
      change: '+₹23',
      trend: 'up',
      icon: 'DollarSign',
      color: 'accent'
    },
    {
      title: 'Best Performing Day',
      value: 'Saturday',
      change: '23% higher',
      trend: 'up',
      icon: 'Calendar',
      color: 'secondary'
    }
  ];

  const getColorClass = (color) => {
    const colorMap = {
      primary: 'bg-primary/5 border-primary/20 text-primary',
      success: 'bg-success/5 border-success/20 text-success',
      accent: 'bg-accent/5 border-accent/20 text-accent',
      secondary: 'bg-secondary/5 border-secondary/20 text-secondary'
    };
    return colorMap?.[color] || colorMap?.primary;
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'conversion', label: 'Conversion', icon: 'TrendingUp' },
    { id: 'sources', label: 'Traffic Sources', icon: 'Globe' },
  ];

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevation-2 p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Referral Analytics</h2>
          <p className="text-sm text-muted-foreground">Track your referral performance and insights</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          {tabs?.map((tab) => (
            <Button
              key={tab?.id}
              variant={activeTab === tab?.id ? 'default' : 'outline'}
              size="sm"
              iconName={tab?.icon}
              iconPosition="left"
              onClick={() => setActiveTab(tab?.id)}
            >
              {tab?.label}
            </Button>
          ))}
        </div>
      </div>
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {performanceMetrics?.map((metric, index) => (
              <div key={index} className={`rounded-lg p-4 border ${getColorClass(metric?.color)}`}>
                <div className="flex items-center justify-between mb-2">
                  <Icon name={metric?.icon} size={20} />
                  <div className={`flex items-center space-x-1 text-xs ${
                    metric?.trend === 'up' ? 'text-success' : 'text-error'
                  }`}>
                    <Icon name={metric?.trend === 'up' ? 'ArrowUp' : 'ArrowDown'} size={12} />
                    <span>{metric?.change}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold mb-1">{metric?.value}</div>
                <div className="text-sm opacity-80">{metric?.title}</div>
              </div>
            ))}
          </div>

          {/* Monthly Performance Chart */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h3 className="font-medium text-foreground mb-4">Monthly Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="conversions" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'conversion' && (
        <div className="space-y-6">
          {/* Conversion Rate Trend */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h3 className="font-medium text-foreground mb-4">Conversion Rate Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="rate" 
                    stroke="var(--color-success)" 
                    strokeWidth={3}
                    dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversion Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-success/5 rounded-lg p-4 border border-success/20">
              <div className="flex items-center space-x-3 mb-3">
                <Icon name="Target" size={20} color="var(--color-success)" />
                <h4 className="font-medium text-success">Best Converting Content</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Course Bundle Offer</span>
                  <span className="font-medium text-success">12.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Limited Time Discount</span>
                  <span className="font-medium text-success">10.8%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Success Stories</span>
                  <span className="font-medium text-success">9.2%</span>
                </div>
              </div>
            </div>

            <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
              <div className="flex items-center space-x-3 mb-3">
                <Icon name="Clock" size={20} color="var(--color-accent)" />
                <h4 className="font-medium text-accent">Peak Conversion Times</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday 8-10 PM</span>
                  <span className="font-medium text-accent">15.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday 6-8 PM</span>
                  <span className="font-medium text-accent">13.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Friday 7-9 PM</span>
                  <span className="font-medium text-accent">11.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === 'sources' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Traffic Sources Pie Chart */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h3 className="font-medium text-foreground mb-4">Traffic Sources</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sourceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sourceData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Source Details */}
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Source Breakdown</h3>
              {sourceData?.map((source, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: source?.color }}
                    ></div>
                    <span className="font-medium text-foreground">{source?.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-foreground">{source?.value}%</div>
                    <div className="text-xs text-muted-foreground">
                      {Math.round((source?.value / 100) * 2023)} clicks
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Source Performance Tips */}
          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <div className="flex items-center space-x-3 mb-3">
              <Icon name="Lightbulb" size={20} color="var(--color-primary)" />
              <h4 className="font-medium text-primary">Optimization Tips</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h5 className="font-medium text-foreground mb-2">WhatsApp (Top Performer)</h5>
                <p className="text-muted-foreground">Continue sharing personal success stories and course highlights in WhatsApp groups and personal chats.</p>
              </div>
              <div>
                <h5 className="font-medium text-foreground mb-2">Email (Opportunity)</h5>
                <p className="text-muted-foreground">Create email templates with compelling subject lines to improve open rates and conversions.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferralAnalytics;
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommissionChart = () => {
  const [chartType, setChartType] = useState('bar');
  const [timeRange, setTimeRange] = useState('7days');

  const chartData = {
    '7days': [
      { date: '02 Sep', direct: 1250, indirect: 850, total: 2100 },
      { date: '03 Sep', direct: 980, indirect: 1200, total: 2180 },
      { date: '04 Sep', direct: 1450, indirect: 950, total: 2400 },
      { date: '05 Sep', direct: 1100, indirect: 1350, total: 2450 },
      { date: '06 Sep', direct: 1650, indirect: 1100, total: 2750 },
      { date: '07 Sep', direct: 1300, indirect: 1450, total: 2750 },
      { date: '08 Sep', direct: 1800, indirect: 1250, total: 3050 }
    ],
    '30days': [
      { date: 'Week 1', direct: 8500, indirect: 6200, total: 14700 },
      { date: 'Week 2', direct: 9200, indirect: 7100, total: 16300 },
      { date: 'Week 3', direct: 10100, indirect: 8300, total: 18400 },
      { date: 'Week 4', direct: 11500, indirect: 9100, total: 20600 }
    ],
    '90days': [
      { date: 'Month 1', direct: 35000, indirect: 28000, total: 63000 },
      { date: 'Month 2', direct: 42000, indirect: 31000, total: 73000 },
      { date: 'Month 3', direct: 48000, indirect: 35000, total: 83000 }
    ]
  };

  const pieData = [
    { name: 'Direct Commission', value: 65, color: '#1E40AF' },
    { name: 'Indirect Commission', value: 35, color: '#059669' }
  ];

  const currentData = chartData?.[timeRange];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              ></div>
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-foreground">
                ₹{entry?.value?.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Commission Analytics</h3>
          <p className="text-sm text-muted-foreground">Track your earnings performance over time</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              variant={timeRange === '7days' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange('7days')}
              className="text-xs"
            >
              7D
            </Button>
            <Button
              variant={timeRange === '30days' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange('30days')}
              className="text-xs"
            >
              30D
            </Button>
            <Button
              variant={timeRange === '90days' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeRange('90days')}
              className="text-xs"
            >
              90D
            </Button>
          </div>
          
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              variant={chartType === 'bar' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setChartType('bar')}
            >
              <Icon name="BarChart3" size={16} />
            </Button>
            <Button
              variant={chartType === 'line' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setChartType('line')}
            >
              <Icon name="TrendingUp" size={16} />
            </Button>
            <Button
              variant={chartType === 'pie' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setChartType('pie')}
            >
              <Icon name="PieChart" size={16} />
            </Button>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' && (
            <BarChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="direct" 
                fill="var(--color-primary)" 
                name="Direct Commission"
                radius={[2, 2, 0, 0]}
              />
              <Bar 
                dataKey="indirect" 
                fill="var(--color-secondary)" 
                name="Indirect Commission"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          )}
          
          {chartType === 'line' && (
            <LineChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="direct" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                name="Direct Commission"
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="indirect" 
                stroke="var(--color-secondary)" 
                strokeWidth={3}
                name="Indirect Commission"
                dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          )}
          
          {chartType === 'pie' && (
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value}%`, 'Percentage']}
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
      {chartType === 'pie' && (
        <div className="flex items-center justify-center space-x-6 mt-4">
          {pieData?.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item?.color }}
              ></div>
              <span className="text-sm text-muted-foreground">{item?.name}</span>
              <span className="text-sm font-medium text-foreground">{item?.value}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommissionChart;
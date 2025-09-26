import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications, onMarkAsRead, onMarkAllAsRead, onDismiss }) => {
  const [filter, setFilter] = useState('all');

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'unread') return !notification?.read;
    if (filter === 'commission') return notification?.type === 'commission';
    if (filter === 'course') return notification?.type === 'course';
    return true;
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'commission': return 'DollarSign';
      case 'course': return 'BookOpen';
      case 'referral': return 'Users';
      case 'system': return 'Bell';
      default: return 'Info';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'commission': return 'var(--color-success)';
      case 'course': return 'var(--color-accent)';
      case 'referral': return 'var(--color-secondary)';
      case 'system': return 'var(--color-primary)';
      default: return 'var(--color-muted-foreground)';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
          <Button 
            variant="ghost" 
            size="sm" 
            iconName="CheckCheck"
            onClick={onMarkAllAsRead}
          >
            Mark All Read
          </Button>
        </div>
        
        <div className="flex space-x-2">
          {['all', 'unread', 'commission', 'course']?.map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors capitalize ${
                filter === filterType
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {filterType}
            </button>
          ))}
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications?.length > 0 ? (
          filteredNotifications?.map((notification) => (
            <div
              key={notification?.id}
              className={`p-4 border-b border-border hover:bg-muted transition-colors cursor-pointer ${
                !notification?.read ? 'bg-primary/5' : ''
              }`}
              onClick={() => onMarkAsRead(notification?.id)}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mt-1`}
                     style={{ backgroundColor: getNotificationColor(notification?.type) + '20' }}>
                  <Icon 
                    name={getNotificationIcon(notification?.type)} 
                    size={16} 
                    color={getNotificationColor(notification?.type)} 
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {notification?.title}
                    </h4>
                    <div className="flex items-center space-x-2 ml-2">
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatTime(notification?.timestamp)}
                      </span>
                      {!notification?.read && (
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {notification?.message}
                  </p>
                  {notification?.amount && (
                    <div className="flex items-center space-x-1 mt-2">
                      <Icon name="DollarSign" size={14} color="var(--color-success)" />
                      <span className="text-sm font-medium text-success">
                        +₹{notification?.amount?.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  iconName="X"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onDismiss(notification?.id);
                  }}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
            <p className="text-muted-foreground">No notifications found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
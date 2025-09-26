import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course, onEnroll, onPreview, userPackage }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getPackageBadgeColor = (requiredPackage) => {
    switch (requiredPackage) {
      case 'Silver':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'Gold':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Platinum':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-success';
      case 'Intermediate':
        return 'text-accent';
      case 'Advanced':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const canAccess = () => {
    const packageHierarchy = { 'Silver': 1, 'Gold': 2, 'Platinum': 3 };
    return packageHierarchy?.[userPackage] >= packageHierarchy?.[course?.requiredPackage];
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div 
      className="bg-card border border-border rounded-lg overflow-hidden shadow-elevation-1 hover:shadow-elevation-2 transition-all duration-300 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Course Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={course?.thumbnail}
          alt={course?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button
            variant="secondary"
            size="lg"
            iconName="Play"
            iconPosition="left"
            onClick={() => onPreview(course)}
            className="bg-white/90 text-foreground hover:bg-white"
          >
            Preview
          </Button>
        </div>

        {/* Package Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-md text-xs font-medium border ${getPackageBadgeColor(course?.requiredPackage)}`}>
          {course?.requiredPackage}
        </div>

        {/* Duration Badge */}
        <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium">
          {formatDuration(course?.duration)}
        </div>

        {/* Progress Bar (if enrolled) */}
        {course?.isEnrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/30">
            <div 
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${course?.progress}%` }}
            />
          </div>
        )}
      </div>
      {/* Course Content */}
      <div className="p-4">
        {/* Course Title */}
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {course?.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="User" size={12} color="var(--color-primary)" />
          </div>
          <span className="text-sm text-muted-foreground">{course?.instructor}</span>
        </div>

        {/* Course Stats */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} color="var(--color-accent)" />
              <span className="text-sm font-medium text-foreground">{course?.rating}</span>
              <span className="text-xs text-muted-foreground">({course?.reviews})</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{course?.students}</span>
            </div>
          </div>
          <span className={`text-sm font-medium ${getDifficultyColor(course?.difficulty)}`}>
            {course?.difficulty}
          </span>
        </div>

        {/* Course Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {course?.description}
        </p>

        {/* Action Button */}
        <div className="flex items-center justify-between">
          {course?.isEnrolled ? (
            <div className="flex items-center space-x-3 flex-1">
              <Button
                variant="default"
                size="sm"
                iconName="Play"
                iconPosition="left"
                className="flex-1"
                disabled={!canAccess()}
              >
                Continue Learning
              </Button>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Progress</div>
                <div className="text-sm font-medium text-primary">{course?.progress}%</div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full">
              <Button
                variant={canAccess() ? "default" : "outline"}
                size="sm"
                iconName={canAccess() ? "BookOpen" : "Lock"}
                iconPosition="left"
                onClick={() => canAccess() && onEnroll(course)}
                disabled={!canAccess()}
                className="flex-1 mr-2"
              >
                {canAccess() ? "Enroll Now" : "Upgrade Required"}
              </Button>
              {course?.lessons && (
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Lessons</div>
                  <div className="text-sm font-medium text-foreground">{course?.lessons}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
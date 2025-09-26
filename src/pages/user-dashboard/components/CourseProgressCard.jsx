import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseProgressCard = ({ courses, onViewAll, onResumeCourse }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Course Progress</h3>
        <Button variant="ghost" size="sm" onClick={onViewAll}>
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {courses?.map((course) => (
          <div key={course?.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted transition-colors">
            <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-muted">
              <Image
                src={course?.thumbnail}
                alt={course?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <Icon name="Play" size={16} color="white" />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground truncate">{course?.title}</h4>
              <p className="text-xs text-muted-foreground">{course?.instructor}</p>
              
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div 
                    className="h-2 bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${course?.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs font-medium text-primary">{course?.progress}%</span>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-1">
              <span className="text-xs text-muted-foreground">{course?.duration}</span>
              <Button 
                variant="ghost" 
                size="sm" 
                iconName="Play"
                onClick={() => onResumeCourse(course?.id)}
              >
                {course?.progress > 0 ? 'Resume' : 'Start'}
              </Button>
            </div>
          </div>
        ))}
      </div>
      {courses?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="BookOpen" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-muted-foreground">No courses enrolled yet</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={onViewAll}>
            Browse Courses
          </Button>
        </div>
      )}
    </div>
  );
};

export default CourseProgressCard;
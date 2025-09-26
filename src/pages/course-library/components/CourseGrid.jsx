import React from 'react';
import CourseCard from './CourseCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseGrid = ({ 
  courses, 
  loading, 
  onEnroll, 
  onPreview, 
  userPackage,
  hasMore,
  onLoadMore,
  loadingMore
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
            <div className="aspect-video bg-muted"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              <div className="flex justify-between">
                <div className="h-3 bg-muted rounded w-1/4"></div>
                <div className="h-3 bg-muted rounded w-1/4"></div>
              </div>
              <div className="h-8 bg-muted rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (courses?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="BookOpen" size={32} color="var(--color-muted-foreground)" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No courses found</h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          We couldn't find any courses matching your current filters. Try adjusting your search criteria or browse all available courses.
        </p>
        <Button
          variant="outline"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={() => window.location?.reload()}
        >
          Reset Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses?.map((course) => (
          <CourseCard
            key={course?.id}
            course={course}
            onEnroll={onEnroll}
            onPreview={onPreview}
            userPackage={userPackage}
          />
        ))}
      </div>
      {/* Load More Button */}
      {hasMore && (
        <div className="flex justify-center pt-8">
          <Button
            variant="outline"
            size="lg"
            loading={loadingMore}
            iconName="ChevronDown"
            iconPosition="right"
            onClick={onLoadMore}
            className="min-w-[200px]"
          >
            {loadingMore ? 'Loading...' : 'Load More Courses'}
          </Button>
        </div>
      )}
      {/* End of Results */}
      {!hasMore && courses?.length > 0 && (
        <div className="text-center py-8 border-t border-border">
          <p className="text-muted-foreground">
            You've reached the end of the course library. 
            <span className="block mt-1 text-sm">
              {courses?.length} courses displayed
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default CourseGrid;
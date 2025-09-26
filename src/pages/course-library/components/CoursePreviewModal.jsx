import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const CoursePreviewModal = ({ course, isOpen, onClose, onEnroll, userPackage }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      modalRef?.current?.focus();
    } else {
      document.body.style.overflow = 'unset';
      setIsPlaying(false);
      setCurrentTime(0);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e?.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  const canAccess = () => {
    const packageHierarchy = { 'Silver': 1, 'Gold': 2, 'Platinum': 3 };
    return packageHierarchy?.[userPackage] >= packageHierarchy?.[course?.requiredPackage];
  };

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

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handlePlayPause = () => {
    if (videoRef?.current) {
      if (isPlaying) {
        videoRef?.current?.pause();
      } else {
        videoRef?.current?.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef?.current) {
      setCurrentTime(videoRef?.current?.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef?.current) {
      setDuration(videoRef?.current?.duration);
    }
  };

  const handleSeek = (e) => {
    const rect = e?.currentTarget?.getBoundingClientRect();
    const clickX = e?.clientX - rect?.left;
    const newTime = (clickX / rect?.width) * duration;
    
    if (videoRef?.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div 
        ref={modalRef}
        className="bg-card rounded-lg shadow-elevation-4 w-full max-w-4xl max-h-[90vh] overflow-hidden"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-semibold text-foreground">Course Preview</h2>
            <div className={`px-2 py-1 rounded-md text-xs font-medium border ${getPackageBadgeColor(course?.requiredPackage)}`}>
              {course?.requiredPackage}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-muted"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row max-h-[calc(90vh-80px)]">
          {/* Video Section */}
          <div className="flex-1 bg-black relative">
            <div className="aspect-video relative">
              {/* Video Player */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                poster={course?.thumbnail}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src={course?.previewVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Video Controls Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end">
                {/* Progress Bar */}
                <div className="px-4 pb-2">
                  <div 
                    className="w-full h-1 bg-white/30 rounded-full cursor-pointer"
                    onClick={handleSeek}
                  >
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-150"
                      style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                {/* Control Bar */}
                <div className="flex items-center justify-between px-4 pb-4">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handlePlayPause}
                      className="text-white hover:bg-white/20"
                    >
                      <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
                    </Button>
                    <span className="text-white text-sm font-mono">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20"
                    >
                      <Icon name="Volume2" size={18} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20"
                    >
                      <Icon name="Maximize" size={18} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Play Button Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    variant="secondary"
                    size="lg"
                    iconName="Play"
                    onClick={handlePlayPause}
                    className="bg-white/90 text-foreground hover:bg-white shadow-elevation-2"
                  >
                    Play Preview
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Course Details Sidebar */}
          <div className="w-full lg:w-80 bg-card border-l border-border overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Course Title */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{course?.title}</h3>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="User" size={14} />
                  <span>{course?.instructor}</span>
                </div>
              </div>

              {/* Course Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-foreground">{course?.rating}</div>
                  <div className="text-xs text-muted-foreground">Rating</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-foreground">{course?.students}</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-foreground">{formatDuration(course?.duration)}</div>
                  <div className="text-xs text-muted-foreground">Duration</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-lg font-semibold text-foreground">{course?.lessons}</div>
                  <div className="text-xs text-muted-foreground">Lessons</div>
                </div>
              </div>

              {/* Course Description */}
              <div>
                <h4 className="font-medium text-foreground mb-2">About this course</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {course?.description}
                </p>
              </div>

              {/* What You'll Learn */}
              <div>
                <h4 className="font-medium text-foreground mb-3">What you'll learn</h4>
                <ul className="space-y-2">
                  {course?.learningOutcomes?.map((outcome, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Requirements */}
              {course?.requirements && (
                <div>
                  <h4 className="font-medium text-foreground mb-3">Requirements</h4>
                  <ul className="space-y-2">
                    {course?.requirements?.map((requirement, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <Icon name="Dot" size={16} className="mt-0.5 flex-shrink-0 text-muted-foreground" />
                        <span className="text-muted-foreground">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-border">
                {course?.isEnrolled ? (
                  <Button
                    variant="default"
                    fullWidth
                    iconName="Play"
                    iconPosition="left"
                    disabled={!canAccess()}
                  >
                    Continue Learning
                  </Button>
                ) : (
                  <Button
                    variant={canAccess() ? "default" : "outline"}
                    fullWidth
                    iconName={canAccess() ? "BookOpen" : "Lock"}
                    iconPosition="left"
                    onClick={() => canAccess() && onEnroll(course)}
                    disabled={!canAccess()}
                  >
                    {canAccess() ? "Enroll Now" : `Upgrade to ${course?.requiredPackage}`}
                  </Button>
                )}

                <Button
                  variant="outline"
                  fullWidth
                  iconName="Share2"
                  iconPosition="left"
                >
                  Share Course
                </Button>
              </div>

              {/* Package Access Notice */}
              {!canAccess() && (
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <Icon name="Lock" size={16} color="var(--color-accent)" className="mt-0.5" />
                    <div>
                      <h5 className="font-medium text-accent mb-1">Upgrade Required</h5>
                      <p className="text-sm text-muted-foreground">
                        This course requires a {course?.requiredPackage} package or higher to access.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePreviewModal;
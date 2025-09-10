import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ 
  size = 'default', 
  className = '', 
  text = 'Loading...',
  showText = true 
}) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    default: 'h-6 w-6',
    large: 'h-8 w-8',
    xl: 'h-12 w-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="flex flex-col items-center space-y-2">
        <Loader2 className={`${sizeClasses[size]} animate-spin text-gray-600`} />
        {showText && (
          <p className="text-sm text-gray-600">{text}</p>
        )}
      </div>
    </div>
  );
};

// Full page loading component
export const PageLoader = ({ text = 'Loading...' }) => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <LoadingSpinner size="xl" text={text} />
  </div>
);

// Video grid skeleton loader
export const VideoGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="animate-pulse">
        <div className="bg-gray-300 w-full aspect-video rounded-xl mb-3"></div>
        <div className="flex space-x-3">
          <div className="bg-gray-300 h-9 w-9 rounded-full flex-shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="bg-gray-300 h-4 rounded"></div>
            <div className="bg-gray-300 h-3 rounded w-2/3"></div>
            <div className="bg-gray-300 h-3 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default LoadingSpinner;
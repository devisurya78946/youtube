import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Button } from '../ui/button';

const ErrorMessage = ({ 
  error, 
  onRetry, 
  onDismiss, 
  className = '',
  variant = 'default' 
}) => {
  if (!error) return null;

  const variants = {
    default: 'bg-red-50 border-red-200 text-red-800',
    inline: 'bg-red-100 border-red-300 text-red-700',
    toast: 'bg-white border-red-200 shadow-lg',
  };

  return (
    <div className={`border rounded-lg p-4 ${variants[variant]} ${className}`}>
      <div className="flex items-start">
        <AlertCircle className="h-5 w-5 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="font-medium mb-1">
            {typeof error === 'string' ? 'Error' : error.title || 'Something went wrong'}
          </h3>
          <p className="text-sm opacity-90">
            {typeof error === 'string' ? error : error.message || 'An unexpected error occurred'}
          </p>
          {(onRetry || onDismiss) && (
            <div className="mt-3 flex space-x-2">
              {onRetry && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onRetry}
                  className="text-current border-current hover:bg-current hover:bg-opacity-10"
                >
                  Try Again
                </Button>
              )}
              {onDismiss && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onDismiss}
                  className="text-current hover:bg-current hover:bg-opacity-10"
                >
                  Dismiss
                </Button>
              )}
            </div>
          )}
        </div>
        {onDismiss && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onDismiss}
            className="p-1 h-auto text-current hover:bg-current hover:bg-opacity-10"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

// Full page error component
export const PageError = ({ error, onRetry }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
    <div className="max-w-md w-full">
      <ErrorMessage 
        error={error} 
        onRetry={onRetry}
        variant="default"
        className="text-center"
      />
    </div>
  </div>
);

export default ErrorMessage;
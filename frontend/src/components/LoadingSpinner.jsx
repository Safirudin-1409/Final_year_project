import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="flex items-center justify-center">
            <div className="relative">
                {/* Outer ring */}
                <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>

                {/* Inner ring */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-10 h-10 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin-reverse"></div>
                </div>
            </div>
        </div>
    );
};

export default LoadingSpinner;

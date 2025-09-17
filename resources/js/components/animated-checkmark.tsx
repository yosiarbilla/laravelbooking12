import React from 'react';
import { Check } from 'lucide-react';

interface AnimatedCheckmarkProps {
    size?: number;
    color?: string;
    className?: string;
}

export default function AnimatedCheckmark({ 
    size = 24, 
    color = '#10B981', 
    className = '' 
}: AnimatedCheckmarkProps) {
    return (
        <div className={`relative ${className}`}>
            {/* Outer rotating ring */}
            <div 
                className="absolute inset-0 rounded-full border-4 border-transparent border-t-green-500 animate-spin"
                style={{ 
                    width: size + 8, 
                    height: size + 8,
                    top: -4,
                    left: -4
                }}
            />
            
            {/* Inner rotating ring (counter-clockwise) */}
            <div 
                className="absolute inset-0 rounded-full border-2 border-transparent border-b-green-400 animate-spin"
                style={{ 
                    width: size + 4, 
                    height: size + 4,
                    top: -2,
                    left: -2,
                    animationDirection: 'reverse',
                    animationDuration: '0.8s'
                }}
            />
            
            {/* Checkmark icon */}
            <div 
                className="relative flex items-center justify-center rounded-full bg-green-500 animate-pulse"
                style={{ 
                    width: size, 
                    height: size 
                }}
            >
                <Check 
                    size={size * 0.6} 
                    color="white" 
                    className="animate-bounce"
                    style={{ animationDelay: '0.5s' }}
                />
            </div>
        </div>
    );
}

// Alternative version with more complex animation
export function SpinningCheckmark({ 
    size = 32, 
    className = '' 
}: { size?: number; className?: string }) {
    return (
        <div className={`relative ${className}`}>
            {/* Multiple rotating rings */}
            <div 
                className="absolute inset-0 rounded-full border-4 border-transparent border-t-green-500 animate-spin"
                style={{ 
                    width: size + 12, 
                    height: size + 12,
                    top: -6,
                    left: -6,
                    animationDuration: '2s'
                }}
            />
            
            <div 
                className="absolute inset-0 rounded-full border-3 border-transparent border-r-green-400 animate-spin"
                style={{ 
                    width: size + 8, 
                    height: size + 8,
                    top: -4,
                    left: -4,
                    animationDirection: 'reverse',
                    animationDuration: '1.5s'
                }}
            />
            
            <div 
                className="absolute inset-0 rounded-full border-2 border-transparent border-b-green-300 animate-spin"
                style={{ 
                    width: size + 4, 
                    height: size + 4,
                    top: -2,
                    left: -2,
                    animationDuration: '1s'
                }}
            />
            
            {/* Central checkmark with pulsing effect */}
            <div 
                className="relative flex items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-green-600 shadow-lg animate-pulse"
                style={{ 
                    width: size, 
                    height: size 
                }}
            >
                <Check 
                    size={size * 0.5} 
                    color="white" 
                    className="drop-shadow-sm"
                />
            </div>
            
            {/* Success particles effect */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-green-400 rounded-full animate-ping"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-${size/2 + 8}px)`,
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: '1.5s'
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

// Simple loading spinner with checkmark
export function LoadingCheckmark({ 
    size = 28, 
    className = '' 
}: { size?: number; className?: string }) {
    return (
        <div className={`relative ${className}`}>
            {/* Spinning border */}
            <div 
                className="absolute inset-0 rounded-full border-4 border-gray-200 border-t-green-500 animate-spin"
                style={{ 
                    width: size, 
                    height: size 
                }}
            />
            
            {/* Checkmark in center */}
            <div 
                className="relative flex items-center justify-center rounded-full bg-white"
                style={{ 
                    width: size - 8, 
                    height: size - 8,
                    top: 4,
                    left: 4
                }}
            >
                <Check 
                    size={size * 0.4} 
                    color="#10B981" 
                    className="animate-pulse"
                />
            </div>
        </div>
    );
}

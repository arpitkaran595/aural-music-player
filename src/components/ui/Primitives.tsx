import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'glass';
    size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
                    {
                        'bg-[#8EB69B] text-[#051F20] hover:brightness-110': variant === 'primary',
                        'bg-[#163832] text-[#DAF1DE] hover:bg-[#235347]': variant === 'secondary',
                        'bg-transparent hover:bg-white/5': variant === 'ghost',
                        'glass-panel hover:bg-white/10': variant === 'glass',
                        'h-8 px-3 text-xs': size === 'sm',
                        'h-12 px-6 text-base': size === 'md',
                        'h-14 px-8 text-lg': size === 'lg',
                        'h-10 w-10 p-0 rounded-full': size === 'icon',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, ...props }, ref) => {
        return (
            <input
                ref={ref}
                className={cn(
                    "flex h-12 w-full glass-panel rounded-xl px-4 py-2 text-sm text-[#DAF1DE] placeholder:text-[#8EB69B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8EB69B] disabled:cursor-not-allowed disabled:opacity-50",
                    className
                )}
                {...props}
            />
        );
    }
);
Input.displayName = "Input";

import React, { ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    isLoading?: boolean;
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    isLoading = false,
    children,
    className = '',
    disabled,
    ...props
}) => {
    const variants = {
        primary: 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-neon-cyan hover:shadow-neon-purple',
        secondary: 'bg-glass-white border border-glass-border text-white hover:border-neon-cyan',
        ghost: 'bg-transparent text-neon-cyan hover:bg-glass-white',
    };

    return (
        <motion.button
            whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
            whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
            className={`
        px-6 py-3 rounded-lg font-medium
        transition-all duration-300
        ${variants[variant]}
        ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Loading...
                </span>
            ) : (
                children
            )}
        </motion.button>
    );
};

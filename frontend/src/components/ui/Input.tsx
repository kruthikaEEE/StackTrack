import React, { InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}
            <motion.input
                whileFocus={{ scale: 1.01 }}
                className={`
          w-full px-4 py-3 rounded-lg
          bg-glass-white backdrop-blur-glass
          border border-glass-border
          text-white placeholder-gray-500
          focus:outline-none focus:border-neon-cyan focus:shadow-neon-cyan
          transition-all duration-300
          ${error ? 'border-neon-red' : ''}
          ${className}
        `}
                {...props}
            />
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-neon-red text-sm mt-1"
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
};

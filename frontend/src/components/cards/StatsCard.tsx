import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface StatsCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    gradient: string;
    delay?: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, gradient, delay = 0 }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const springValue = useSpring(0, { stiffness: 50, damping: 20 });
    const display = useTransform(springValue, (latest) => Math.round(latest));

    useEffect(() => {
        setTimeout(() => {
            springValue.set(value);
        }, delay);
    }, [value, springValue, delay]);

    useEffect(() => {
        const unsubscribe = display.on('change', (latest) => {
            setDisplayValue(latest);
        });
        return unsubscribe;
    }, [display]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ scale: 1.02 }}
            className="glass-card rounded-2xl p-6 shadow-glass relative overflow-hidden group"
        >
            {/* Gradient background effect */}
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <div className="text-gray-400 text-sm font-medium">{title}</div>
                    <motion.div
                        whileHover={{ scale: 1.2, rotate: 15 }}
                        className="text-neon-cyan"
                    >
                        {icon}
                    </motion.div>
                </div>

                <motion.div
                    className={`text-5xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
                >
                    {displayValue}
                </motion.div>
            </div>

            {/* Pulsing glow effect for current streak */}
            {title === 'Current Streak' && (
                <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-2xl opacity-20 blur-lg"
                    animate={{
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            )}
        </motion.div>
    );
};

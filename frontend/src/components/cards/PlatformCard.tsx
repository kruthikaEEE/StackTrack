import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Award, Zap } from 'lucide-react';
import type { Platform } from '../../types';

interface PlatformCardProps {
    platform: Platform;
    count: number;
    onClick: () => void;
    index: number;
}

const platformConfig = {
    LEETCODE: {
        icon: Code2,
        color: '#ff8c00',
        gradient: 'from-orange-500 to-yellow-500',
    },
    HACKERRANK: {
        icon: Award,
        color: '#00ff88',
        gradient: 'from-green-500 to-emerald-500',
    },
    CODEFORCES: {
        icon: Zap,
        color: '#00f5ff',
        gradient: 'from-cyan-500 to-blue-500',
    },
    GEEKSFORGEEKS: {
        icon: Code2,
        color: '#a855f7',
        gradient: 'from-purple-500 to-pink-500',
    },
    OTHER: {
        icon: Code2,
        color: '#6b7280',
        gradient: 'from-gray-500 to-gray-600',
    },
};

export const PlatformCard: React.FC<PlatformCardProps> = ({ platform, count, onClick, index }) => {
    const config = platformConfig[platform];
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -6 }}
            onClick={onClick}
            className="glass-card rounded-2xl p-6 cursor-pointer relative overflow-hidden group shadow-glass"
            style={{
                borderTop: `2px solid ${config.color}`,
            }}
        >
            {/* Animated background glow */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
                style={{ backgroundColor: config.color }}
            />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Icon
                            className="w-10 h-10"
                            style={{ color: config.color }}
                        />
                    </motion.div>
                    <div
                        className="px-3 py-1 rounded-full text-sm font-bold"
                        style={{
                            backgroundColor: `${config.color}20`,
                            color: config.color,
                            boxShadow: `0 0 15px ${config.color}40`,
                        }}
                    >
                        {count}
                    </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                    {platform.charAt(0) + platform.slice(1).toLowerCase().replace('_', ' ')}
                </h3>

                <p className="text-gray-400 text-sm">
                    {count} {count === 1 ? 'problem' : 'problems'} solved
                </p>

                {/* Animated border on hover */}
                <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${config.gradient}`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                />
            </div>
        </motion.div>
    );
};

import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { Difficulty } from '../../types';

interface DifficultyPieChartProps {
    data: Record<Difficulty, number>;
}

const COLORS = {
    EASY: '#00ff88',
    MEDIUM: '#ff8c00',
    HARD: '#ff0055',
};

export const DifficultyPieChart: React.FC<DifficultyPieChartProps> = ({ data }) => {
    const chartData = Object.entries(data).map(([key, value]) => ({
        name: key,
        value,
        color: COLORS[key as Difficulty],
    }));

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card p-3 rounded-lg">
                    <p className="text-white font-medium">{payload[0].name}</p>
                    <p className="text-neon-cyan">{payload[0].value} problems</p>
                </div>
            );
        }
        return null;
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 h-full shadow-glass animate-float"
        >
            <h3 className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Difficulty Distribution
            </h3>

            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        animationBegin={0}
                        animationDuration={1000}
                    >
                        {chartData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.color}
                                stroke={entry.color}
                                strokeWidth={2}
                                style={{
                                    filter: `drop-shadow(0 0 10px ${entry.color})`,
                                }}
                            />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>
            </ResponsiveContainer>

            <div className="flex justify-around mt-6">
                {chartData.map((item) => (
                    <motion.div
                        key={item.name}
                        whileHover={{ scale: 1.1 }}
                        className="text-center"
                    >
                        <div
                            className="w-4 h-4 rounded-full mx-auto mb-2"
                            style={{
                                backgroundColor: item.color,
                                boxShadow: `0 0 10px ${item.color}`,
                            }}
                        />
                        <p className="text-sm text-gray-400">{item.name}</p>
                        <p className="text-lg font-bold text-white">{item.value}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

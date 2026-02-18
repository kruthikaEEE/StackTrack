import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { dashboardApi } from '../api/dashboardApi';
import type { DashboardData, Submission } from '../types';
import { ProfileSection } from '../components/layout/ProfileSection';
import { DifficultyPieChart } from '../components/charts/DifficultyPieChart';
import { StreakCalendar } from '../components/calendar/StreakCalendar';
import { PlatformCard } from '../components/cards/PlatformCard';
import { StatsCard } from '../components/cards/StatsCard';
import { Target, TrendingUp, Award } from 'lucide-react';
import toast from 'react-hot-toast';

export const Dashboard: React.FC = () => {
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [dashboard, subs] = await Promise.all([
                    dashboardApi.getDashboard(),
                    dashboardApi.getSubmissions(),
                ]);
                setDashboardData(dashboard);
                setSubmissions(subs);
            } catch (error) {
                toast.error('Failed to load dashboard data');
                console.error('Dashboard fetch error:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-deep-black flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 border-4 border-neon-cyan border-t-transparent rounded-full"
                />
            </div>
        );
    }

    if (!dashboardData) {
        return null;
    }

    return (
        <div className="min-h-screen bg-deep-black relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan blur-[150px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple blur-[150px] animate-pulse" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 p-6 max-w-[1600px] mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-8"
                >
                    <div>
                        <h1 className="text-5xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                            DSA Tracker
                        </h1>
                        <p className="text-gray-400 mt-2">Track your competitive programming journey</p>
                    </div>
                    <ProfileSection currentStreak={dashboardData.currentStreak} />
                </motion.div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatsCard
                        title="Total Submissions"
                        value={dashboardData.totalSubmissions}
                        icon={<Target className="w-6 h-6" />}
                        gradient="from-neon-cyan to-blue-500"
                        delay={0}
                    />
                    <StatsCard
                        title="Current Streak"
                        value={dashboardData.currentStreak}
                        icon={<TrendingUp className="w-6 h-6" />}
                        gradient="from-neon-purple to-pink-500"
                        delay={0.1}
                    />
                    <StatsCard
                        title="Longest Streak"
                        value={dashboardData.longestStreak}
                        icon={<Award className="w-6 h-6" />}
                        gradient="from-neon-green to-emerald-500"
                        delay={0.2}
                    />
                </div>

                {/* Calendar and Pie Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <StreakCalendar submissions={submissions} />
                    <DifficultyPieChart data={dashboardData.submissionsByDifficulty} />
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Platform Statistics</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {Object.entries(dashboardData.submissionsByPlatform)
                            .sort(([p1], [p2]) => {
                                const order = ['LEETCODE', 'HACKERRANK', 'CODEFORCES', 'GEEKSFORGEEKS', 'OTHER'];
                                return order.indexOf(p1) - order.indexOf(p2);
                            })
                            .map(([platform, count], index) => (
                                <PlatformCard
                                    key={platform}
                                    platform={platform as any}
                                    count={count}
                                    onClick={() => {
                                        const urls: Record<string, string> = {
                                            LEETCODE: 'https://leetcode.com/problemset/all/',
                                            HACKERRANK: 'https://www.hackerrank.com/dashboard',
                                            CODEFORCES: 'https://codeforces.com/problemset',
                                            GEEKSFORGEEKS: 'https://practice.geeksforgeeks.org/explore?page=1',
                                            OTHER: '#'
                                        };
                                        if (urls[platform] && urls[platform] !== '#') {
                                            window.open(urls[platform], '_blank');
                                        }
                                    }}
                                    index={index}
                                />
                            ))}
                    </div>
                </div>

                {/* Recent Submissions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card rounded-2xl p-6"
                >
                    <h2 className="text-2xl font-bold text-white mb-4">Recent Submissions</h2>
                    <div className="space-y-3">
                        {dashboardData.recentSubmissions.slice(0, 5).map((submission, index) => (
                            <motion.div
                                key={submission.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * index }}
                                className="flex items-center justify-between p-4 bg-glass-white rounded-lg border border-glass-border hover:border-neon-cyan transition-all"
                            >
                                <div>
                                    <p className="font-medium text-white">{submission.problemTitle}</p>
                                    <p className="text-sm text-gray-400">{submission.platform}</p>
                                </div>
                                <div className={`
                  px-3 py-1 rounded-full text-sm font-medium
                  ${submission.difficulty === 'EASY' ? 'bg-neon-green bg-opacity-20 text-neon-green' : ''}
                  ${submission.difficulty === 'MEDIUM' ? 'bg-orange-500 bg-opacity-20 text-orange-500' : ''}
                  ${submission.difficulty === 'HARD' ? 'bg-neon-red bg-opacity-20 text-neon-red' : ''}
                `}>
                                    {submission.difficulty}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

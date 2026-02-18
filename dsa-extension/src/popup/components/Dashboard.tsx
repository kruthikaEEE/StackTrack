import React, { useEffect, useState } from 'react';
import type { User, StorageSchema } from '../../types';
import { storage } from '../../utils/storage';
import { LogOut, RefreshCw, Power, ExternalLink, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardProps {
    user: User;
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
    const [autoSync, setAutoSync] = useState(true);
    const [lastSynced, setLastSynced] = useState<StorageSchema['lastSynced']>(undefined);
    const [platformUsernames, setPlatformUsernames] = useState<StorageSchema['platformUsernames']>({});

    useEffect(() => {
        const loadSettings = async () => {
            const data = await storage.get(['autoSync', 'lastSynced', 'platformUsernames']);
            if (data.autoSync !== undefined) setAutoSync(data.autoSync);
            setLastSynced(data.lastSynced);
            setPlatformUsernames(data.platformUsernames || {});
        };
        loadSettings();
    }, []);

    const toggleSync = async () => {
        const newState = !autoSync;
        setAutoSync(newState);
        await storage.set({ autoSync: newState });
    };

    const handleLogout = async () => {
        await storage.remove(['token', 'user']);
        onLogout();
    };

    const openLink = (url: string) => {
        chrome.tabs.create({ url });
    };

    const getLeetCodeUrl = () => platformUsernames?.leetcode ? `https://leetcode.com/u/${platformUsernames.leetcode}/` : 'https://leetcode.com/problemset/all/';
    const getHackerRankUrl = () => platformUsernames?.hackerrank ? `https://www.hackerrank.com/${platformUsernames.hackerrank}` : 'https://www.hackerrank.com/dashboard';

    return (
        <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                <div>
                    <h2 className="text-xl font-bold text-white">Dashboard</h2>
                    <p className="text-neon-cyan text-xs font-mono">{user.email}</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-neon-red transition-colors p-2 rounded-full hover:bg-neon-red/10"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </div>

            <div className="space-y-4 flex-1">
                {/* Sync Status Card */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-panel p-4 rounded-xl relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="flex justify-between items-center relative z-10">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${autoSync ? 'bg-neon-green/20 text-neon-green' : 'bg-gray-700 text-gray-400'}`}>
                                <Power className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm">Auto Sync</h3>
                                <p className="text-[10px] text-gray-400">{autoSync ? 'Active' : 'Paused'}</p>
                            </div>
                        </div>
                        <button
                            onClick={toggleSync}
                            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${autoSync ? 'bg-neon-cyan' : 'bg-gray-700'}`}
                        >
                            <motion.div
                                animate={{ x: autoSync ? 24 : 0 }}
                                className="w-4 h-4 bg-white rounded-full shadow-md"
                            />
                        </button>
                    </div>
                </motion.div>

                {/* Quick Links */}
                <div className="grid grid-cols-2 gap-3">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => openLink(getLeetCodeUrl())}
                        className="glass-panel p-3 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors group"
                    >
                        <ExternalLink className="w-5 h-5 text-neon-green group-hover:text-neon-cyan transition-colors" />
                        <span className="text-xs font-semibold">LeetCode</span>
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => openLink(getHackerRankUrl())}
                        className="glass-panel p-3 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors group"
                    >
                        <UserIcon className="w-5 h-5 text-neon-green group-hover:text-neon-cyan transition-colors" />
                        <span className="text-xs font-semibold">HackerRank</span>
                    </motion.button>
                </div>

                {/* Last Synced Card */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`glass-panel p-4 rounded-xl border-l-4 border-neon-purple ${lastSynced?.link ? 'cursor-pointer hover:bg-white/5' : ''}`}
                    onClick={() => lastSynced?.link && openLink(lastSynced.link)}
                >
                    <div className="flex items-center gap-2 mb-2 text-neon-purple">
                        <RefreshCw className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Last Synced</span>
                        {lastSynced?.link && <ExternalLink className="w-3 h-3 ml-auto opacity-50" />}
                    </div>
                    {lastSynced ? (
                        <div>
                            <p className="font-medium text-sm truncate" title={lastSynced.title}>
                                {lastSynced.title}
                            </p>
                            <p className="text-[10px] text-gray-400 mt-1">
                                {new Date(lastSynced.timestamp).toLocaleString()}
                            </p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 italic">No submissions yet</p>
                    )}
                </motion.div>
            </div>

            <div className="mt-auto pt-4 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-surface border border-white/5 text-[10px] text-gray-400">
                    <div className="w-2 h-2 rounded-full bg-neon-green/50 animate-pulse" />
                    System Operational
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

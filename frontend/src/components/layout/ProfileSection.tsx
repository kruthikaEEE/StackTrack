import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { User, LogOut, Settings } from 'lucide-react';

interface ProfileSectionProps {
    currentStreak: number;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({ currentStreak }) => {
    const { user, logout } = useAuth();
    const [showDropdown, setShowDropdown] = React.useState(false);

    return (
        <div className="relative">
            <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-4 glass-card px-4 py-3 rounded-xl cursor-pointer border border-glass-border hover:border-neon-cyan transition-all"
            >
                {/* Avatar with glow */}
                <motion.div
                    animate={{
                        boxShadow: [
                            '0 0 20px rgba(0, 245, 255, 0.3)',
                            '0 0 30px rgba(0, 245, 255, 0.6)',
                            '0 0 20px rgba(0, 245, 255, 0.3)',
                        ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center"
                >
                    <User className="w-6 h-6 text-white" />
                </motion.div>

                <div className="flex-1">
                    <p className="font-bold text-white">{user?.name}</p>
                    <p className="text-sm text-gray-400">{user?.email}</p>
                </div>

                {/* Streak Badge */}
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple font-bold text-sm"
                >
                    🔥 {currentStreak}
                </motion.div>
            </motion.div>

            {/* Dropdown Menu */}
            {showDropdown && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-64 glass-card rounded-xl border border-glass-border overflow-hidden z-50"
                >
                    <button
                        className="w-full px-4 py-3 text-left hover:bg-glass-white flex items-center gap-3 text-white transition-colors"
                        onClick={() => {/* Navigate to profile */ }}
                    >
                        <Settings className="w-5 h-5 text-neon-cyan" />
                        View Profile
                    </button>
                    <button
                        className="w-full px-4 py-3 text-left hover:bg-glass-white flex items-center gap-3 text-neon-red transition-colors"
                        onClick={() => {
                            logout();
                            setShowDropdown(false);
                        }}
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </motion.div>
            )}
        </div>
    );
};

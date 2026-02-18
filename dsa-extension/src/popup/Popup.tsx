import React, { useEffect, useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { storage } from '../utils/storage';
import type { User } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const Popup: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const { user: storedUser, token } = await storage.get(['user', 'token']);
            if (storedUser && token) {
                setUser(storedUser);
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    if (loading) {
        return (
            <div className="w-80 h-96 flex items-center justify-center bg-neon-bg text-neon-cyan">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-neon-cyan"></div>
            </div>
        );
    }

    return (
        <div className="w-80 min-h-[500px] bg-neon-bg text-white overflow-hidden relative border border-neon-cyan/20">
            <AnimatePresence mode="wait">
                {user ? (
                    <motion.div
                        key="dashboard"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Dashboard user={user} onLogout={() => setUser(null)} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="login"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Login onLogin={(u) => setUser(u)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Popup;

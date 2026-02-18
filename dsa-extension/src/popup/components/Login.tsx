import React, { useState } from 'react';
import api from '../../api/axiosInstance';
import { storage } from '../../utils/storage';
import type { User, AuthResponse } from '../../types';
import { motion } from 'framer-motion';
import { LogIn, Loader2 } from 'lucide-react';

interface LoginProps {
    onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const { data } = await api.post<AuthResponse>('/auth/login', {
                email,
                password
            });

            const user: User = {
                id: data.userId,
                name: data.name,
                email: data.email
            };

            await storage.set({ token: data.token, user });
            onLogin(user);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-6 flex flex-col h-full justify-center">
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-8"
            >
                <h1 className="text-3xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent neon-text">
                    DSA Tracker
                </h1>
                <p className="text-gray-400 text-sm mt-2">Sync your coding journey</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-neon-bg/50 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan outline-none transition-all placeholder:text-gray-600"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-neon-bg/50 border border-white/10 rounded-lg p-3 text-white focus:border-neon-purple focus:ring-1 focus:ring-neon-purple outline-none transition-all placeholder:text-gray-600"
                        required
                    />
                </div>

                {error && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-neon-red text-xs text-center"
                    >
                        {error}
                    </motion.p>
                )}

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-bold py-3 rounded-lg shadow-lg shadow-neon-cyan/20 flex items-center justify-center gap-2 hover:shadow-neon-cyan/40 transition-shadow disabled:opacity-50"
                >
                    {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <>Login <LogIn className="w-4 h-4" /></>}
                </motion.button>
            </form>
        </div>
    );
};

export default Login;

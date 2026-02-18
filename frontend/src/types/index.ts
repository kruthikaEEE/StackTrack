// TypeScript Interfaces
export interface User {
    id: string;
    name: string;
    email: string;
    currentStreak: number;
    longestStreak: number;
}

export interface AuthResponse {
    token: string;
    userId: string;
    name: string;
    email: string;
}

export interface Submission {
    id: string;
    userId: string;
    problemTitle: string;
    problemLink: string;
    platform: Platform;
    difficulty: Difficulty;
    notes?: string;
    timeComplexity?: string;
    spaceComplexity?: string;
    createdAt: string;
    submissionDate: string;
}

export interface DashboardData {
    totalSubmissions: number;
    currentStreak: number;
    longestStreak: number;
    submissionsByDifficulty: Record<Difficulty, number>;
    submissionsByPlatform: Record<Platform, number>;
    recentSubmissions: Submission[];
}

export type Platform = 'LEETCODE' | 'HACKERRANK' | 'CODEFORCES' | 'GEEKSFORGEEKS' | 'OTHER';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface AuthResponse {
    token: string;
    userId: string;
    name: string;
    email: string;
}

export interface SubmissionPayload {
    problemTitle: string;
    problemLink: string;
    platform: 'LEETCODE' | 'HACKERRANK' | 'CODEFORCES' | 'GEEKSFORGEEKS' | 'OTHER';
    difficulty: 'EASY' | 'MEDIUM' | 'HARD';
    notes?: string;
    timeComplexity?: string;
    spaceComplexity?: string;
    platformUser?: string; // Optional field for username extraction
}

export interface StorageSchema {
    token?: string;
    user?: User;
    lastSynced?: {
        title: string;
        timestamp: number;
        link?: string;
    };
    platformUsernames?: {
        leetcode?: string;
        hackerrank?: string;
        geeksforgeeks?: string;
        codeforces?: string;
    };
    autoSync: boolean;
}

import axiosInstance from './axiosInstance';
import type { DashboardData, Submission, AuthResponse, ApiResponse } from '../types';

export const authApi = {
    register: async (name: string, email: string, password: string) => {
        const response = await axiosInstance.post<AuthResponse>('/auth/register', {
            name,
            email,
            password,
        });
        return response.data;
    },

    login: async (email: string, password: string) => {
        const response = await axiosInstance.post<AuthResponse>('/auth/login', {
            email,
            password,
        });
        return response.data;
    },
};

export const dashboardApi = {
    getDashboard: async () => {
        const response = await axiosInstance.get<DashboardData>('/dashboard');
        return response.data;
    },

    getSubmissions: async () => {
        const response = await axiosInstance.get<Submission[]>('/submissions');
        return response.data;
    },

    addSubmission: async (submission: Omit<Submission, 'id' | 'userId' | 'createdAt' | 'submissionDate'>) => {
        const response = await axiosInstance.post<Submission>('/submissions', submission);
        return response.data;
    },

    deleteSubmission: async (id: string) => {
        await axiosInstance.delete(`/submissions/${id}`);
    },
};

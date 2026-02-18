import api from '../api/axiosInstance';
import type { SubmissionPayload } from '../types';
import { storage } from '../utils/storage';

chrome.runtime.onMessage.addListener((message: { type: string; payload: SubmissionPayload }, _sender, sendResponse) => {
    if (message.type === 'SUBMIT_PROBLEM') {
        handleSubmission(message.payload)
            .then((res) => sendResponse(res))
            .catch((err) => sendResponse({ success: false, error: err.message }));
        return true;
    }
});

async function handleSubmission(payload: SubmissionPayload) {
    try {
        const { lastSynced, autoSync } = await storage.get(['lastSynced', 'autoSync']);

        if (autoSync === false) {
            console.log('Sync paused by user');
            return { success: false, reason: 'Sync paused' };
        }

        // Duplicate Check: Same problem within 24 hours
        if (lastSynced &&
            lastSynced.title === payload.problemTitle &&
            (Date.now() - lastSynced.timestamp < 24 * 60 * 60 * 1000)) {
            console.log('Duplicate submission prevented:', payload.problemTitle);
            return { success: true, duplicate: true };
        }

        await api.post('/submissions', payload);

        // Update last synced
        await storage.set({
            lastSynced: {
                title: payload.problemTitle,
                timestamp: Date.now(),
                // @ts-ignore - 'link' was added to types but might not be in payload yet or just use problemLink
                link: payload.problemLink
            }
        });

        // Save platform username if extracted
        if (payload.platformUser) {
            const { platformUsernames } = await storage.get(['platformUsernames']);
            const updatedUsernames = platformUsernames || {};

            if (payload.platform === 'LEETCODE') {
                updatedUsernames.leetcode = payload.platformUser;
            } else if (payload.platform === 'HACKERRANK') {
                updatedUsernames.hackerrank = payload.platformUser;
            } else if (payload.platform === 'GEEKSFORGEEKS') {
                updatedUsernames.geeksforgeeks = payload.platformUser;
            } else if (payload.platform === 'CODEFORCES') {
                updatedUsernames.codeforces = payload.platformUser;
            }

            await storage.set({ platformUsernames: updatedUsernames });
        }

        chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icon128.png',
            title: 'Problem Synced! 🚀',
            message: `Successfully synced: ${payload.problemTitle}`
        });

        return { success: true };
    } catch (error: any) {
        console.error('Sync failed:', error);

        // Handle 401 specifically
        if (error.response?.status === 401) {
            await storage.remove(['token', 'user']);
            chrome.notifications.create({
                type: 'basic',
                iconUrl: 'icon128.png',
                title: 'Session Expired 🔒',
                message: 'Please log in again via the extension.'
            });
        } else {
            chrome.notifications.create({
                type: 'basic',
                iconUrl: 'icon128.png',
                title: 'Sync Failed ❌',
                message: 'Could not reach the server.'
            });
        }
        throw error;
    }
}

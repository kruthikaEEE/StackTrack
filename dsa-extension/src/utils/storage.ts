import type { StorageSchema } from '../types';

export const storage = {
    get: async <K extends keyof StorageSchema>(keys: K[]): Promise<Pick<StorageSchema, K>> => {
        return (await chrome.storage.local.get(keys)) as Pick<StorageSchema, K>;
    },
    set: async (items: Partial<StorageSchema>): Promise<void> => {
        await chrome.storage.local.set(items);
    },
    remove: async (keys: (keyof StorageSchema)[]): Promise<void> => {
        await chrome.storage.local.remove(keys);
    },
    clear: async (): Promise<void> => {
        await chrome.storage.local.clear();
    }
};

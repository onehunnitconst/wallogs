import { v4 as uuidv4 } from 'uuid';

export interface LogEntry {
    id: string;
    content: string;
    timestamp: string; // ISO string
    createdAt: number;
}

const STORAGE_KEY = 'wallogs-data';

export const db = {
    getLogs: (): LogEntry[] => {
        if (typeof window === 'undefined') return [];
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    addLog: (content: string): LogEntry => {
        const logs = db.getLogs();
        const newLog: LogEntry = {
            id: uuidv4(),
            content,
            timestamp: new Date().toISOString(),
            createdAt: Date.now(),
        };
        const updatedLogs = [newLog, ...logs];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogs));
        return newLog;
    },

    clearLogs: () => {
        localStorage.removeItem(STORAGE_KEY);
    }
};

'use client';

import { useQuery } from '@tanstack/react-query';
import { db, LogEntry } from '@/lib/db';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Timeline() {
    // Client-side only to avoid hydration mismatch with local storage
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const { data: logs, isLoading } = useQuery({
        queryKey: ['logs'],
        queryFn: async () => {
            // slight delay to simulate async if needed, but not necessary
            return db.getLogs();
        },
        enabled: isMounted, // Only fetch client-side
    });

    if (!isMounted) return null; // or skeleton

    if (isLoading) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;
    }

    if (!logs || logs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50 space-y-2 mt-20">
                <p>No logs yet.</p>
                <p className="text-sm">Write something to start your timeline.</p>
            </div>
        );
    }

    // Group by date? For now plain list.
    return (
        <div className="flex flex-col space-y-6 pb-24">
            {logs.map((log) => (
                <div key={log.id} className="group relative pl-8 border-l border-border hover:border-sidebar-primary/50 transition-colors">
                    <div className="absolute -left-1.5 top-1 h-3 w-3 rounded-full border border-border bg-background group-hover:border-sidebar-primary group-hover:bg-sidebar-primary transition-colors" />
                    <div className="flex flex-col space-y-1">
                        <span className="text-xs text-muted-foreground font-mono">
                            {format(new Date(log.timestamp), 'HH:mm')}
                        </span>
                        <div className="text-sm whitespace-pre-wrap leading-relaxed text-foreground">
                            {log.content}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { db } from '@/lib/db';
import { SendHorizontal } from 'lucide-react';

export default function ComposeArea() {
    const [content, setContent] = useState('');
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (text: string) => {
            return db.addLog(text);
        },
        onSuccess: () => {
            setContent('');
            queryClient.invalidateQueries({ queryKey: ['logs'] });
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;
        mutation.mutate(content);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as any);
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t border-border">
            <div className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="relative flex items-end gap-2 p-2 rounded-xl border border-input bg-card shadow-sm focus-within:ring-2 focus-within:ring-ring/20 transition-all">
                    <textarea
                        className="flex-1 min-h-[40px] max-h-[120px] w-full resize-none bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Type a note..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={1}
                        autoFocus
                    />
                    <button
                        type="submit"
                        disabled={!content.trim() || mutation.isPending}
                        className="inline-flex items-center justify-center rounded-lg p-2 text-primary-foreground bg-primary hover:bg-primary/90 disabled:opacity-50 transition-colors mb-0.5"
                    >
                        <SendHorizontal className="h-4 w-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}

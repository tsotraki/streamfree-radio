// ============================================================
// Library Context — Favorites & Recently Played (localStorage)
// ============================================================

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Track } from '../types';

interface LibraryContextType {
    favorites: Track[];
    recentlyPlayed: Track[];
    isFavorite: (trackId: string) => boolean;
    toggleFavorite: (track: Track) => void;
    addToRecentlyPlayed: (track: Track) => void;
    removeFromRecentlyPlayed: (trackId: string) => void;
    clearRecentlyPlayed: () => void;
}

const FAVORITES_KEY = 'streamfree_favorites';
const RECENT_KEY = 'streamfree_recent';
const MAX_RECENT = 50;

function loadFromStorage<T>(key: string, fallback: T): T {
    try {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : fallback;
    } catch {
        return fallback;
    }
}

function saveToStorage<T>(key: string, data: T) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch { /* storage full */ }
}

const LibraryContext = createContext<LibraryContextType | null>(null);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useState<Track[]>(() => loadFromStorage(FAVORITES_KEY, []));
    const [recentlyPlayed, setRecentlyPlayed] = useState<Track[]>(() => loadFromStorage(RECENT_KEY, []));

    useEffect(() => saveToStorage(FAVORITES_KEY, favorites), [favorites]);
    useEffect(() => saveToStorage(RECENT_KEY, recentlyPlayed), [recentlyPlayed]);

    const isFavorite = useCallback(
        (trackId: string) => favorites.some((t) => t.id === trackId),
        [favorites]
    );

    const toggleFavorite = useCallback((track: Track) => {
        setFavorites((prev) => {
            const exists = prev.some((t) => t.id === track.id);
            if (exists) return prev.filter((t) => t.id !== track.id);
            return [track, ...prev];
        });
    }, []);

    const addToRecentlyPlayed = useCallback((track: Track) => {
        setRecentlyPlayed((prev) => {
            const filtered = prev.filter((t) => t.id !== track.id);
            return [track, ...filtered].slice(0, MAX_RECENT);
        });
    }, []);

    const removeFromRecentlyPlayed = useCallback((trackId: string) => {
        setRecentlyPlayed((prev) => prev.filter((t) => t.id !== trackId));
    }, []);

    const clearRecentlyPlayed = useCallback(() => setRecentlyPlayed([]), []);

    return (
        <LibraryContext.Provider
            value={{
                favorites,
                recentlyPlayed,
                isFavorite,
                toggleFavorite,
                addToRecentlyPlayed,
                removeFromRecentlyPlayed,
                clearRecentlyPlayed,
            }}
        >
            {children}
        </LibraryContext.Provider>
    );
}

export function useLibrary() {
    const context = useContext(LibraryContext);
    if (!context) throw new Error('useLibrary must be used within a LibraryProvider');
    return context;
}

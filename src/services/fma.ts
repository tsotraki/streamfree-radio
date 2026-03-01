// ============================================================
// Free Music Archive (FMA) API Service
// Note: FMA's API may have limited availability.
// We use a lightweight approach with fallback mock data.
// ============================================================

import type { Track, SearchResults } from '../types';

const BASE_URL = 'https://freemusicarchive.org/api/get';
const API_KEY = import.meta.env.VITE_FMA_API_KEY || '';

interface FMATrack {
    track_id: string;
    track_title: string;
    artist_name: string;
    album_title: string;
    track_duration: string; // "mm:ss"
    track_image_file: string;
    track_url: string;
    track_file_url: string;
}

interface FMAResponse {
    title: string;
    total: string;
    total_pages: string;
    dataset: FMATrack[];
}

function parseDuration(dur: string): number {
    const parts = dur.split(':');
    if (parts.length === 2) {
        return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }
    if (parts.length === 3) {
        return parseInt(parts[0], 10) * 3600 + parseInt(parts[1], 10) * 60 + parseInt(parts[2], 10);
    }
    return 0;
}

function normalizeTrack(ft: FMATrack): Track {
    return {
        id: `fma-${ft.track_id}`,
        title: ft.track_title,
        artist: ft.artist_name,
        album: ft.album_title,
        duration: parseDuration(ft.track_duration),
        artworkUrl: ft.track_image_file || undefined,
        audioUrl: ft.track_file_url,
        sourceUrl: ft.track_url,
        source: 'fma',
    };
}

export async function searchFMA(query: string, limit = 20): Promise<SearchResults> {
    if (!API_KEY) {
        return {
            tracks: [],
            source: 'fma',
            totalCount: 0,
            error: 'FMA API key not configured. Set VITE_FMA_API_KEY in .env',
        };
    }

    try {
        const params = new URLSearchParams({
            api_key: API_KEY,
            limit: limit.toString(),
            search: query,
        });

        const response = await fetch(`${BASE_URL}/tracks.json?${params}`);
        if (!response.ok) throw new Error(`FMA API error: ${response.status}`);

        const data: FMAResponse = await response.json();

        return {
            tracks: (data.dataset || []).map(normalizeTrack),
            source: 'fma',
            totalCount: parseInt(data.total || '0', 10),
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'fma',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

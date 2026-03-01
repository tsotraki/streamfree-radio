// ============================================================
// HearThis.at API Service (No API Key Required)
// ============================================================

import type { Track, SearchResults } from '../types';

const BASE_URL = 'https://api-v2.hearthis.at';

interface HearThisTrack {
    id: string;
    title: string;
    user: { username: string };
    duration: string; // in seconds
    thumb: string;
    stream_url: string;
    permalink_url: string;
}

function normalizeTrack(ht: HearThisTrack): Track {
    return {
        id: `hearthis-${ht.id}`,
        title: ht.title,
        artist: ht.user.username,
        duration: parseInt(ht.duration, 10) || 0,
        artworkUrl: ht.thumb,
        audioUrl: ht.stream_url,
        sourceUrl: ht.permalink_url,
        source: 'hearthis',
    };
}

export async function searchHearThis(query: string, count = 20): Promise<SearchResults> {
    try {
        const response = await fetch(`${BASE_URL}/search/?q=${encodeURIComponent(query)}&count=${count}`);
        if (!response.ok) throw new Error(`HearThis API error: ${response.status}`);

        const data: HearThisTrack[] = await response.json();

        // HearThis returns an array directly, or sometimes an object if empty
        const results = Array.isArray(data) ? data : [];

        return {
            tracks: results.map(normalizeTrack),
            source: 'hearthis',
            totalCount: results.length,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'hearthis',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

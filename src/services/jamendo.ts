// ============================================================
// Jamendo API Service
// REST API — https://api.jamendo.com/v3.0
// ============================================================

import type { Track, SearchResults } from '../types';

const BASE_URL = 'https://api.jamendo.com/v3.0';
const CLIENT_ID = import.meta.env.VITE_JAMENDO_CLIENT_ID || '56d30470';

interface JamendoTrack {
    id: string;
    name: string;
    artist_name: string;
    album_name: string;
    duration: number;
    image: string;
    audio: string;
    audiodownload: string;
    shareurl: string;
}

interface JamendoResponse {
    headers: {
        status: string;
        code: number;
        results_count: number;
    };
    results: JamendoTrack[];
}

function normalizeTrack(jt: JamendoTrack): Track {
    return {
        id: `jamendo-${jt.id}`,
        title: jt.name,
        artist: jt.artist_name,
        album: jt.album_name,
        duration: jt.duration,
        artworkUrl: jt.image || undefined,
        audioUrl: jt.audio,
        sourceUrl: jt.shareurl,
        source: 'jamendo',
    };
}

export async function searchJamendo(query: string, limit = 20): Promise<SearchResults> {
    try {
        const params = new URLSearchParams({
            client_id: CLIENT_ID,
            format: 'json',
            limit: limit.toString(),
            search: query,
            include: 'musicinfo',
            audiodlformat: 'mp32',
        });

        const response = await fetch(`${BASE_URL}/tracks/?${params}`);
        if (!response.ok) throw new Error(`Jamendo API error: ${response.status}`);

        const data: JamendoResponse = await response.json();

        return {
            tracks: data.results.map(normalizeTrack),
            source: 'jamendo',
            totalCount: data.headers.results_count,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'jamendo',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

export async function getTrendingJamendo(limit = 20): Promise<SearchResults> {
    try {
        const params = new URLSearchParams({
            client_id: CLIENT_ID,
            format: 'json',
            limit: limit.toString(),
            order: 'popularity_week',
            audiodlformat: 'mp32',
        });

        const response = await fetch(`${BASE_URL}/tracks/?${params}`);
        if (!response.ok) throw new Error(`Jamendo API error: ${response.status}`);

        const data: JamendoResponse = await response.json();

        return {
            tracks: data.results.map(normalizeTrack),
            source: 'jamendo',
            totalCount: data.headers.results_count,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'jamendo',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

export async function getJamendoByGenre(genre: string, limit = 20): Promise<SearchResults> {
    try {
        const params = new URLSearchParams({
            client_id: CLIENT_ID,
            format: 'json',
            limit: limit.toString(),
            tags: genre,
            order: 'popularity_week',
            audiodlformat: 'mp32',
        });

        const response = await fetch(`${BASE_URL}/tracks/?${params}`);
        if (!response.ok) throw new Error(`Jamendo API error: ${response.status}`);

        const data: JamendoResponse = await response.json();

        return {
            tracks: data.results.map(normalizeTrack),
            source: 'jamendo',
            totalCount: data.headers.results_count,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'jamendo',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

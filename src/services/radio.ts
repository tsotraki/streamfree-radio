// ============================================================
// Radio-Browser API Service (No API Key Required)
// Community-driven radio station database
// ============================================================

import type { Track, SearchResults } from '../types';

const BASE_URL = 'https://de1.api.radio-browser.info/json';

interface RadioStation {
    stationuuid: string;
    name: string;
    url_resolved: string;
    homepage: string;
    favicon: string;
    tags: string;
    country: string;
    countrycode: string;
    language: string;
    votes: number;
    codec: string;
    bitrate: number;
}

function normalizeStation(s: RadioStation): Track {
    return {
        id: `radio-${s.stationuuid}`,
        title: s.name,
        artist: s.tags?.split(',')[0] || s.country || 'Radio Station',
        album: s.country || 'Live Radio',
        duration: 0, // Live stream
        artworkUrl: s.favicon || undefined,
        audioUrl: s.url_resolved,
        sourceUrl: s.homepage || 'https://www.radio-browser.info/',
        source: 'radio',
    };
}

export async function searchRadio(query: string, limit = 20): Promise<SearchResults> {
    try {
        const response = await fetch(
            `${BASE_URL}/stations/search?name=${encodeURIComponent(query)}&limit=${limit}&hidebroken=true&order=votes&reverse=true`
        );
        if (!response.ok) throw new Error(`Radio-Browser error: ${response.status}`);

        const data: RadioStation[] = await response.json();

        return {
            tracks: data.map(normalizeStation),
            source: 'radio',
            totalCount: data.length,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'radio',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

export async function searchByCountry(countryCode: string, limit = 20): Promise<SearchResults> {
    try {
        const response = await fetch(
            `${BASE_URL}/stations/bycountrycodeexact/${countryCode}?limit=${limit}&hidebroken=true&order=votes&reverse=true`
        );
        if (!response.ok) throw new Error(`Radio-Browser error: ${response.status}`);

        const data: RadioStation[] = await response.json();

        return {
            tracks: data.map(normalizeStation),
            source: 'radio',
            totalCount: data.length,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'radio',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

export async function getTopStations(limit = 20): Promise<SearchResults> {
    try {
        const response = await fetch(
            `${BASE_URL}/stations/topvote?limit=${limit}&hidebroken=true`
        );
        if (!response.ok) throw new Error(`Radio-Browser error: ${response.status}`);

        const data: RadioStation[] = await response.json();

        return {
            tracks: data.map(normalizeStation),
            source: 'radio',
            totalCount: data.length,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'radio',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

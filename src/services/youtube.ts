// ============================================================
// YouTube Data API v3 + IFrame Player Service
// ============================================================

import type { Track, SearchResults } from '../types';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

interface YouTubeSearchItem {
    id: { videoId: string };
    snippet: {
        title: string;
        channelTitle: string;
        thumbnails: {
            high?: { url: string };
            medium?: { url: string };
            default?: { url: string };
        };
        publishedAt: string;
    };
}

interface YouTubeSearchResponse {
    items: YouTubeSearchItem[];
    pageInfo: { totalResults: number };
}

interface YouTubeVideoItem {
    id: string;
    contentDetails: {
        duration: string; // ISO 8601 duration
    };
}

function parseISO8601Duration(duration: string): number {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    const hours = parseInt(match[1] || '0', 10);
    const minutes = parseInt(match[2] || '0', 10);
    const seconds = parseInt(match[3] || '0', 10);
    return hours * 3600 + minutes * 60 + seconds;
}

function normalizeTrack(item: YouTubeSearchItem, duration = 0): Track {
    const thumbnail =
        item.snippet.thumbnails.high?.url ||
        item.snippet.thumbnails.medium?.url ||
        item.snippet.thumbnails.default?.url;

    return {
        id: `youtube-${item.id.videoId}`,
        title: item.snippet.title,
        artist: item.snippet.channelTitle,
        duration,
        artworkUrl: thumbnail,
        videoId: item.id.videoId,
        sourceUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        source: 'youtube',
    };
}

async function getVideoDurations(videoIds: string[]): Promise<Record<string, number>> {
    if (!API_KEY || videoIds.length === 0) return {};

    try {
        const params = new URLSearchParams({
            key: API_KEY,
            part: 'contentDetails',
            id: videoIds.join(','),
        });

        const response = await fetch(`${BASE_URL}/videos?${params}`);
        if (!response.ok) return {};

        const data: { items: YouTubeVideoItem[] } = await response.json();
        const durations: Record<string, number> = {};
        data.items.forEach((item) => {
            durations[item.id] = parseISO8601Duration(item.contentDetails.duration);
        });
        return durations;
    } catch {
        return {};
    }
}

export async function searchYouTube(query: string, limit = 20): Promise<SearchResults> {
    if (!API_KEY) {
        return {
            tracks: [],
            source: 'youtube',
            totalCount: 0,
            error: 'YouTube API key not configured. Set VITE_YOUTUBE_API_KEY in .env',
        };
    }

    try {
        const params = new URLSearchParams({
            key: API_KEY,
            part: 'snippet',
            type: 'video',
            videoCategoryId: '10', // Music category
            maxResults: limit.toString(),
            q: query,
        });

        const response = await fetch(`${BASE_URL}/search?${params}`);
        if (!response.ok) throw new Error(`YouTube API error: ${response.status}`);

        const data: YouTubeSearchResponse = await response.json();

        // Fetch durations for all videos
        const videoIds = data.items.map((item) => item.id.videoId);
        const durations = await getVideoDurations(videoIds);

        const tracks = data.items.map((item) =>
            normalizeTrack(item, durations[item.id.videoId] || 0)
        );

        return {
            tracks,
            source: 'youtube',
            totalCount: data.pageInfo.totalResults,
        };
    } catch (error) {
        return {
            tracks: [],
            source: 'youtube',
            totalCount: 0,
            error: error instanceof Error ? error.message : 'Unknown error',
        };
    }
}

// YouTube IFrame Player API helpers
let playerApiLoaded = false;
let playerApiLoadPromise: Promise<void> | null = null;

export function loadYouTubeAPI(): Promise<void> {
    if (playerApiLoaded) return Promise.resolve();
    if (playerApiLoadPromise) return playerApiLoadPromise;

    playerApiLoadPromise = new Promise<void>((resolve) => {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

        (window as unknown as Record<string, unknown>).onYouTubeIframeAPIReady = () => {
            playerApiLoaded = true;
            resolve();
        };
    });

    return playerApiLoadPromise;
}

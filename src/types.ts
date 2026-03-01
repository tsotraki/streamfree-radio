// ============================================================
// StreamFree — Unified Type Definitions
// ============================================================

export type MusicSource = 'jamendo' | 'youtube' | 'fma' | 'hearthis' | 'radio';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number; // seconds
  artworkUrl?: string;
  audioUrl?: string; // direct audio URL (Jamendo/FMA/HearThis)
  videoId?: string; // YouTube video ID
  sourceUrl: string; // link to original source
  source: MusicSource;
}

export interface SearchResults {
  tracks: Track[];
  source: MusicSource;
  totalCount: number;
  error?: string;
}

export interface AggregatedSearchResults {
  query: string;
  results: SearchResults[];
  isLoading: boolean;
}

export interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  queueIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isVisualizerOpen: boolean;
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const SOURCE_LABELS: Record<MusicSource, string> = {
  jamendo: 'Jamendo',
  youtube: 'YouTube',
  fma: 'Free Music Archive',
  hearthis: 'HearThis.at',
  radio: 'Live Radio',
};

export const SOURCE_COLORS: Record<MusicSource, string> = {
  jamendo: '#f0a500',
  youtube: '#ff0000',
  fma: '#8b5cf6',
  hearthis: '#00e676',
  radio: '#0ea5e9',
};

export const GENRES: Genre[] = [
  { id: 'rock', name: 'Rock', icon: '🎸', color: '#ef4444' },
  { id: 'electronic', name: 'Electronic', icon: '🎛️', color: '#3b82f6' },
  { id: 'jazz', name: 'Jazz', icon: '🎷', color: '#f59e0b' },
  { id: 'classical', name: 'Classical', icon: '🎻', color: '#8b5cf6' },
  { id: 'hiphop', name: 'Hip Hop', icon: '🎤', color: '#10b981' },
  { id: 'ambient', name: 'Ambient', icon: '🌊', color: '#06b6d4' },
  { id: 'pop', name: 'Pop', icon: '🎵', color: '#ec4899' },
  { id: 'folk', name: 'Folk', icon: '🪕', color: '#84cc16' },
];

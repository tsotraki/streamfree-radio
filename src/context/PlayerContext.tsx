// ============================================================
// Player Context — Global audio player state management
// ============================================================

import React, { createContext, useContext, useReducer, useRef, useCallback, useEffect } from 'react';
import type { Track, PlayerState } from '../types';
import { loadYouTubeAPI } from '../services/youtube';
import { useLibrary } from './LibraryContext';

interface PlayerContextType extends PlayerState {
    play: (track: Track, queue?: Track[]) => void;
    pause: () => void;
    resume: () => void;
    togglePlay: () => void;
    toggleVisualizer: () => void;
    next: () => void;
    prev: () => void;
    seek: (time: number) => void;
    setVolume: (vol: number) => void;
    toggleMute: () => void;
    addToQueue: (track: Track) => void;
    audioRef: React.RefObject<HTMLAudioElement | null>;
}

type PlayerAction =
    | { type: 'SET_TRACK'; track: Track; queue: Track[]; index: number }
    | { type: 'SET_PLAYING'; playing: boolean }
    | { type: 'SET_TIME'; time: number }
    | { type: 'SET_DURATION'; duration: number }
    | { type: 'SET_VOLUME'; volume: number }
    | { type: 'TOGGLE_MUTE' }
    | { type: 'NEXT' }
    | { type: 'PREV' }
    | { type: 'TOGGLE_VISUALIZER' }
    | { type: 'ADD_TO_QUEUE'; track: Track };

const initialState: PlayerState = {
    currentTrack: null,
    queue: [],
    queueIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.8,
    isMuted: false,
    isVisualizerOpen: false,
};

function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
    switch (action.type) {
        case 'SET_TRACK':
            return {
                ...state,
                currentTrack: action.track,
                queue: action.queue,
                queueIndex: action.index,
                isPlaying: true,
                currentTime: 0,
                duration: action.track.duration || 0,
            };
        case 'SET_PLAYING':
            return { ...state, isPlaying: action.playing };
        case 'SET_TIME':
            return { ...state, currentTime: action.time };
        case 'SET_DURATION':
            return { ...state, duration: action.duration };
        case 'SET_VOLUME':
            return { ...state, volume: action.volume, isMuted: false };
        case 'TOGGLE_MUTE':
            return { ...state, isMuted: !state.isMuted };
        case 'TOGGLE_VISUALIZER':
            return { ...state, isVisualizerOpen: !state.isVisualizerOpen };
        case 'NEXT': {
            const nextIndex = state.queueIndex + 1;
            if (nextIndex >= state.queue.length) return { ...state, isPlaying: false };
            return {
                ...state,
                currentTrack: state.queue[nextIndex],
                queueIndex: nextIndex,
                currentTime: 0,
                isPlaying: true,
            };
        }
        case 'PREV': {
            const prevIndex = Math.max(0, state.queueIndex - 1);
            return {
                ...state,
                currentTrack: state.queue[prevIndex],
                queueIndex: prevIndex,
                currentTime: 0,
                isPlaying: true,
            };
        }
        case 'ADD_TO_QUEUE':
            return { ...state, queue: [...state.queue, action.track] };
        default:
            return state;
    }
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(playerReducer, initialState);
    const { addToRecentlyPlayed } = useLibrary();
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const ytPlayerRef = useRef<YT.Player | null>(null);
    const ytContainerRef = useRef<HTMLDivElement | null>(null);
    const ytIntervalRef = useRef<number | null>(null);

    // Initialize audio element
    useEffect(() => {
        const audio = new Audio();
        audio.volume = initialState.volume;
        audioRef.current = audio;

        audio.addEventListener('timeupdate', () => {
            dispatch({ type: 'SET_TIME', time: audio.currentTime });
        });
        audio.addEventListener('loadedmetadata', () => {
            dispatch({ type: 'SET_DURATION', duration: audio.duration });
        });
        audio.addEventListener('ended', () => {
            dispatch({ type: 'NEXT' });
        });

        // Create hidden YT container
        const ytDiv = document.createElement('div');
        ytDiv.id = 'yt-player-hidden';
        ytDiv.style.position = 'fixed';
        ytDiv.style.top = '-9999px';
        ytDiv.style.left = '-9999px';
        ytDiv.style.width = '1px';
        ytDiv.style.height = '1px';
        document.body.appendChild(ytDiv);
        ytContainerRef.current = ytDiv;

        return () => {
            audio.pause();
            audio.src = '';
            if (ytPlayerRef.current) {
                try { ytPlayerRef.current.destroy(); } catch { /* ignore */ }
            }
            ytDiv.remove();
        };
    }, []);

    // Handle track changes
    useEffect(() => {
        if (!state.currentTrack) return;

        const track = state.currentTrack;

        if (track.source === 'youtube' && track.videoId) {
            // Stop HTML audio
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = '';
            }

            // Use YouTube IFrame Player
            loadYouTubeAPI().then(() => {
                if (ytPlayerRef.current) {
                    try { ytPlayerRef.current.destroy(); } catch { /* ignore */ }
                }

                ytPlayerRef.current = new YT.Player('yt-player-hidden', {
                    height: '1',
                    width: '1',
                    videoId: track.videoId!,
                    playerVars: {
                        autoplay: 1,
                        controls: 0,
                    },
                    events: {
                        onReady: (event: YT.PlayerEvent) => {
                            event.target.setVolume(state.volume * 100);
                            if (state.isMuted) event.target.mute();
                            dispatch({ type: 'SET_DURATION', duration: event.target.getDuration() });
                        },
                        onStateChange: (event: YT.OnStateChangeEvent) => {
                            if (event.data === YT.PlayerState.ENDED) {
                                dispatch({ type: 'NEXT' });
                            }
                        },
                    },
                });

                // Poll for time updates
                if (ytIntervalRef.current) clearInterval(ytIntervalRef.current);
                ytIntervalRef.current = window.setInterval(() => {
                    if (ytPlayerRef.current && typeof ytPlayerRef.current.getCurrentTime === 'function') {
                        dispatch({ type: 'SET_TIME', time: ytPlayerRef.current.getCurrentTime() });
                    }
                }, 500);
            });
        } else if (track.audioUrl) {
            // Stop YouTube player
            if (ytPlayerRef.current) {
                try { ytPlayerRef.current.stopVideo(); } catch { /* ignore */ }
            }
            if (ytIntervalRef.current) clearInterval(ytIntervalRef.current);

            // Use HTML5 audio
            const audio = audioRef.current!;
            console.log('Playing audio source:', track.audioUrl);
            audio.src = track.audioUrl;
            audio.load(); // Ensure source is loaded
            audio.volume = state.isMuted ? 0 : state.volume;
            audio.play()
                .then(() => console.log('Playback started successfully'))
                .catch(err => console.error('Playback failed:', err));
        }

        if (track) {
            addToRecentlyPlayed(track);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.currentTrack?.id]);

    // Handle volume/mute changes
    useEffect(() => {
        const effectiveVolume = state.isMuted ? 0 : state.volume;
        if (audioRef.current) {
            audioRef.current.volume = effectiveVolume;
        }
        if (ytPlayerRef.current && typeof ytPlayerRef.current.setVolume === 'function') {
            ytPlayerRef.current.setVolume(effectiveVolume * 100);
            if (state.isMuted) ytPlayerRef.current.mute();
            else ytPlayerRef.current.unMute();
        }
    }, [state.volume, state.isMuted]);

    // Handle play/pause state changes
    useEffect(() => {
        if (!state.currentTrack) return;

        if (state.currentTrack.source === 'youtube') {
            if (ytPlayerRef.current && typeof ytPlayerRef.current.getPlayerState === 'function') {
                if (state.isPlaying) ytPlayerRef.current.playVideo();
                else ytPlayerRef.current.pauseVideo();
            }
        } else {
            if (state.isPlaying) {
                audioRef.current?.play().catch(() => { });
            } else {
                audioRef.current?.pause();
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.isPlaying]);

    const play = useCallback((track: Track, queue?: Track[]) => {
        const trackQueue = queue || [track];
        const index = trackQueue.findIndex((t) => t.id === track.id);
        dispatch({ type: 'SET_TRACK', track, queue: trackQueue, index: index >= 0 ? index : 0 });
    }, []);

    const pause = useCallback(() => dispatch({ type: 'SET_PLAYING', playing: false }), []);
    const resume = useCallback(() => dispatch({ type: 'SET_PLAYING', playing: true }), []);
    const togglePlay = useCallback(() => dispatch({ type: 'SET_PLAYING', playing: !state.isPlaying }), [state.isPlaying]);
    const next = useCallback(() => dispatch({ type: 'NEXT' }), []);
    const prev = useCallback(() => dispatch({ type: 'PREV' }), []);
    const toggleVisualizer = useCallback(() => dispatch({ type: 'TOGGLE_VISUALIZER' }), []);

    const seek = useCallback((time: number) => {
        dispatch({ type: 'SET_TIME', time });
        if (state.currentTrack?.source === 'youtube' && ytPlayerRef.current) {
            ytPlayerRef.current.seekTo(time, true);
        } else if (audioRef.current) {
            audioRef.current.currentTime = time;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.currentTrack?.source]);

    const setVolume = useCallback((vol: number) => dispatch({ type: 'SET_VOLUME', volume: vol }), []);
    const toggleMute = useCallback(() => dispatch({ type: 'TOGGLE_MUTE' }), []);
    const addToQueue = useCallback((track: Track) => dispatch({ type: 'ADD_TO_QUEUE', track }), []);

    return (
        <PlayerContext.Provider
            value={{
                ...state,
                play,
                pause,
                resume,
                togglePlay,
                next,
                prev,
                toggleVisualizer,
                seek,
                setVolume,
                toggleMute,
                addToQueue,
                audioRef,
            }}
        >
            {children}
        </PlayerContext.Provider>
    );
}

export function usePlayer() {
    const context = useContext(PlayerContext);
    if (!context) throw new Error('usePlayer must be used within a PlayerProvider');
    return context;
}

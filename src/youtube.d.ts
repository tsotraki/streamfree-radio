// YouTube IFrame Player API type declarations

declare namespace YT {
    enum PlayerState {
        UNSTARTED = -1,
        ENDED = 0,
        PLAYING = 1,
        PAUSED = 2,
        BUFFERING = 3,
        CUED = 5,
    }

    interface PlayerEvent {
        target: Player;
    }

    interface OnStateChangeEvent {
        data: PlayerState;
        target: Player;
    }

    interface PlayerVars {
        autoplay?: 0 | 1;
        controls?: 0 | 1;
        loop?: 0 | 1;
        modestbranding?: 0 | 1;
        rel?: 0 | 1;
        showinfo?: 0 | 1;
        start?: number;
        end?: number;
    }

    interface PlayerOptions {
        height?: string | number;
        width?: string | number;
        videoId?: string;
        playerVars?: PlayerVars;
        events?: {
            onReady?: (event: PlayerEvent) => void;
            onStateChange?: (event: OnStateChangeEvent) => void;
            onError?: (event: { data: number }) => void;
        };
    }

    class Player {
        constructor(elementId: string | HTMLElement, options: PlayerOptions);
        playVideo(): void;
        pauseVideo(): void;
        stopVideo(): void;
        seekTo(seconds: number, allowSeekAhead: boolean): void;
        setVolume(volume: number): void;
        getVolume(): number;
        mute(): void;
        unMute(): void;
        isMuted(): boolean;
        getCurrentTime(): number;
        getDuration(): number;
        getPlayerState(): PlayerState;
        destroy(): void;
    }
}

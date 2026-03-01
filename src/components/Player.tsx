// ============================================================
// Player Bar — Bottom fixed player with controls
// ============================================================

import { usePlayer } from '../context/PlayerContext';
import { useLibrary } from '../context/LibraryContext';
import SourceBadge from './SourceBadge';
import AudioVisualizer from './AudioVisualizer';
import {
    FaPlay, FaPause, FaStepForward, FaStepBackward,
    FaVolumeUp, FaVolumeMute, FaHeart, FaRegHeart, FaExternalLinkAlt, FaExpand
} from 'react-icons/fa';
import './Player.css';

function formatTime(seconds: number): string {
    if (!seconds || !isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function Player() {
    const {
        currentTrack, isPlaying, currentTime, duration,
        volume, isMuted, togglePlay, next, prev, seek,
        setVolume, toggleMute, toggleVisualizer
    } = usePlayer();

    const { isFavorite, toggleFavorite } = useLibrary();

    if (!currentTrack) return null;

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
    const loved = isFavorite(currentTrack.id);

    const fallbackGradient = `linear-gradient(135deg, 
    hsl(${Math.abs(currentTrack.title.charCodeAt(0) * 7) % 360}, 70%, 40%), 
    hsl(${Math.abs(currentTrack.title.charCodeAt(1 % currentTrack.title.length) * 13) % 360}, 60%, 30%))`;

    return (
        <div className="player" id="player-bar">
            {/* Visualizer background */}
            <AudioVisualizer />

            {/* Progress bar on top */}
            <div
                className="player__progress-bar"
                onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seek(percent * duration);
                }}
            >
                <div className="player__progress-fill" style={{ width: `${progress}%` }} />
                <div className="player__progress-thumb" style={{ left: `${progress}%` }} />
            </div>

            <div className="player__content">
                {/* Track info */}
                <div className="player__track">
                    <div
                        className="player__art"
                        style={currentTrack.artworkUrl ? {} : { background: fallbackGradient }}
                    >
                        {currentTrack.artworkUrl && <img src={currentTrack.artworkUrl} alt="" />}
                    </div>
                    <div className="player__info">
                        <span className="player__title">{currentTrack.title}</span>
                        <span className="player__artist">{currentTrack.artist}</span>
                    </div>
                    <SourceBadge source={currentTrack.source} size="md" />
                    <button
                        className={`player__fav ${loved ? 'player__fav--active' : ''}`}
                        onClick={() => toggleFavorite(currentTrack)}
                        aria-label={loved ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        {loved ? <FaHeart /> : <FaRegHeart />}
                    </button>
                </div>

                {/* Controls */}
                <div className="player__controls">
                    <button className="player__btn player__btn--sm" onClick={prev} aria-label="Previous">
                        <FaStepBackward />
                    </button>
                    <button className="player__btn player__btn--play" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
                        {isPlaying ? <FaPause /> : <FaPlay />}
                    </button>
                    <button className="player__btn player__btn--sm" onClick={next} aria-label="Next">
                        <FaStepForward />
                    </button>
                </div>

                {/* Time + Volume + Options */}
                <div className="player__right">
                    <span className="player__time">
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>

                    <div className="player__volume">
                        <button className="player__btn player__btn--sm" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
                            {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
                        </button>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={isMuted ? 0 : volume}
                            onChange={(e) => setVolume(parseFloat(e.target.value))}
                            className="player__volume-slider"
                            aria-label="Volume"
                        />
                    </div>

                    <a
                        className="player__source-link"
                        href={currentTrack.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Source"
                    >
                        <FaExternalLinkAlt />
                    </a>

                    <button
                        className="player__btn player__btn--sm"
                        onClick={toggleVisualizer}
                        title="Fullscreen Visualizer"
                    >
                        <FaExpand />
                    </button>
                </div>
            </div>
        </div>
    );
}

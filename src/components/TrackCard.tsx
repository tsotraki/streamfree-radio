// ============================================================
// Track Card — Individual track display with play/fav interaction
// ============================================================

import React from 'react';
import type { Track } from '../types';
import { usePlayer } from '../context/PlayerContext';
import { useLibrary } from '../context/LibraryContext';
import SourceBadge from './SourceBadge';
import { FaPlay, FaPause, FaHeart, FaRegHeart, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import './TrackCard.css';

interface TrackCardProps {
    track: Track;
    queue?: Track[];
    style?: 'card' | 'row';
    onRemove?: (trackId: string) => void;
}

function formatDuration(seconds: number): string {
    if (!seconds) return '--:--';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function TrackCard({ track, queue, style = 'card', onRemove }: TrackCardProps) {
    const { play, pause, currentTrack, isPlaying } = usePlayer();
    const { isFavorite, toggleFavorite } = useLibrary();
    const [imgError, setImgError] = React.useState(false);

    const isCurrentTrack = currentTrack?.id === track.id;
    const isActive = isCurrentTrack && isPlaying;
    const loved = isFavorite(track.id);

    const handlePlay = () => {
        if (isActive) {
            pause();
        } else {
            play(track, queue);
        }
    };

    const fallbackGradient = `linear-gradient(135deg, 
    hsl(${Math.abs(track.title.charCodeAt(0) * 7) % 360}, 70%, 45%), 
    hsl(${Math.abs(track.title.charCodeAt(1 % track.title.length) * 13) % 360}, 65%, 35%))`;

    const showArt = track.artworkUrl && !imgError;

    if (style === 'row') {
        return (
            <div className={`track-row ${isCurrentTrack ? 'track-row--active' : ''}`} id={`track-${track.id}`}>
                <button className="track-row__play" onClick={handlePlay} aria-label={isActive ? 'Pause' : 'Play'}>
                    {isActive ? <FaPause /> : <FaPlay />}
                </button>

                <div className="track-row__art" style={showArt ? {} : { background: fallbackGradient }}>
                    {showArt && (
                        <img
                            src={track.artworkUrl}
                            alt=""
                            loading="lazy"
                            onError={() => setImgError(true)}
                        />
                    )}
                </div>

                <div className="track-row__info">
                    <span className="track-row__title">{track.title}</span>
                    <span className="track-row__artist">{track.artist}</span>
                </div>

                <SourceBadge source={track.source} />

                <span className="track-row__duration">{formatDuration(track.duration)}</span>

                <button
                    className={`track-row__fav ${loved ? 'track-row__fav--active' : ''}`}
                    onClick={() => toggleFavorite(track)}
                    aria-label={loved ? 'Remove from favorites' : 'Add to favorites'}
                >
                    {loved ? <FaHeart /> : <FaRegHeart />}
                </button>

                <a
                    className="track-row__link"
                    href={track.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in original source"
                >
                    <FaExternalLinkAlt />
                </a>

                {onRemove && (
                    <button
                        className="track-row__remove"
                        onClick={(e) => { e.stopPropagation(); onRemove(track.id); }}
                        title="Remove from history"
                    >
                        <FaTimes />
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className={`track-card ${isCurrentTrack ? 'track-card--active' : ''}`} id={`track-${track.id}`}>
            <div className="track-card__art" style={showArt ? {} : { background: fallbackGradient }}>
                {showArt && (
                    <img
                        src={track.artworkUrl}
                        alt=""
                        loading="lazy"
                        onError={() => setImgError(true)}
                    />
                )}
                <button className="track-card__play-btn" onClick={handlePlay} aria-label={isActive ? 'Pause' : 'Play'}>
                    {isActive ? <FaPause /> : <FaPlay />}
                </button>
                {isActive && (
                    <div className="track-card__equalizer">
                        <span /><span /><span /><span />
                    </div>
                )}
            </div>

            <div className="track-card__body">
                <div className="track-card__top">
                    <SourceBadge source={track.source} />
                    <span className="track-card__duration">{formatDuration(track.duration)}</span>
                </div>
                <h4 className="track-card__title" title={track.title}>{track.title}</h4>
                <p className="track-card__artist" title={track.artist}>{track.artist}</p>
            </div>

            <div className="track-card__actions">
                <button
                    className={`track-card__fav ${loved ? 'track-card__fav--active' : ''}`}
                    onClick={() => toggleFavorite(track)}
                    aria-label={loved ? 'Remove from favorites' : 'Add to favorites'}
                >
                    {loved ? <FaHeart /> : <FaRegHeart />}
                </button>
                <a
                    className="track-card__link"
                    href={track.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in source"
                >
                    <FaExternalLinkAlt />
                </a>
            </div>
        </div>
    );
}

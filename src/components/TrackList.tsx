// ============================================================
// Track List — Grid/list view with loading skeletons
// ============================================================

import type { Track } from '../types';
import TrackCard from './TrackCard';
import './TrackList.css';

interface TrackListProps {
    tracks: Track[];
    isLoading?: boolean;
    style?: 'grid' | 'list';
    emptyMessage?: string;
    onRemove?: (trackId: string) => void;
}

function SkeletonCard() {
    return (
        <div className="skeleton-card">
            <div className="skeleton-card__art skeleton-pulse" />
            <div className="skeleton-card__body">
                <div className="skeleton-card__badge skeleton-pulse" />
                <div className="skeleton-card__title skeleton-pulse" />
                <div className="skeleton-card__artist skeleton-pulse" />
            </div>
        </div>
    );
}

function SkeletonRow() {
    return (
        <div className="skeleton-row">
            <div className="skeleton-row__btn skeleton-pulse" />
            <div className="skeleton-row__art skeleton-pulse" />
            <div className="skeleton-row__info">
                <div className="skeleton-row__title skeleton-pulse" />
                <div className="skeleton-row__artist skeleton-pulse" />
            </div>
            <div className="skeleton-row__dur skeleton-pulse" />
        </div>
    );
}

export default function TrackList({ tracks, isLoading, style = 'grid', emptyMessage, onRemove }: TrackListProps) {
    if (isLoading) {
        return style === 'grid' ? (
            <div className="track-grid">
                {Array.from({ length: 8 }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        ) : (
            <div className="track-list">
                {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonRow key={i} />
                ))}
            </div>
        );
    }

    if (tracks.length === 0) {
        return (
            <div className="track-empty">
                <span className="track-empty__icon">🎵</span>
                <p>{emptyMessage || 'No tracks found'}</p>
            </div>
        );
    }

    if (style === 'list') {
        return (
            <div className="track-list">
                {tracks.map((track) => (
                    <TrackCard
                        key={track.id}
                        track={track}
                        queue={tracks}
                        style="row"
                        onRemove={onRemove}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="track-grid">
            {tracks.map((track) => (
                <TrackCard
                    key={track.id}
                    track={track}
                    queue={tracks}
                    style="card"
                    onRemove={onRemove}
                />
            ))}
        </div>
    );
}

// ============================================================
// Genres Page — Browse radio stations by genre
// ============================================================

import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import type { Track } from '../types';
import { searchRadio } from '../services/radio';
import TrackList from '../components/TrackList';
import './Genres.css';

const GENRES = [
    { id: 'pop', name: 'Pop', icon: '🎵', color: '#ec4899' },
    { id: 'rock', name: 'Rock', icon: '🎸', color: '#ef4444' },
    { id: 'jazz', name: 'Jazz', icon: '🎷', color: '#f59e0b' },
    { id: 'electronic', name: 'Electronic', icon: '🎛️', color: '#3b82f6' },
    { id: 'classical', name: 'Classical', icon: '🎻', color: '#8b5cf6' },
    { id: 'hiphop', name: 'Hip Hop', icon: '🎤', color: '#10b981' },
    { id: 'lounge', name: 'Lounge', icon: '🍸', color: '#06b6d4' },
    { id: 'ambient', name: 'Ambient', icon: '🌊', color: '#0ea5e9' },
    { id: 'country', name: 'Country', icon: '🤠', color: '#d97706' },
    { id: 'reggae', name: 'Reggae', icon: '🌴', color: '#16a34a' },
    { id: 'blues', name: 'Blues', icon: '🎹', color: '#6366f1' },
    { id: 'metal', name: 'Metal', icon: '🤘', color: '#dc2626' },
    { id: 'soul', name: 'Soul', icon: '💜', color: '#a855f7' },
    { id: 'funk', name: 'Funk', icon: '🕺', color: '#f97316' },
    { id: 'latin', name: 'Latin', icon: '💃', color: '#e11d48' },
    { id: 'folk', name: 'Folk', icon: '🪕', color: '#84cc16' },
];

export default function Genres() {
    const { genre } = useParams<{ genre: string }>();
    const navigate = useNavigate();
    const [stations, setStations] = useState<Track[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const selectedGenre = GENRES.find(g => g.id === genre);

    useEffect(() => {
        if (!genre) return;
        setIsLoading(true);
        searchRadio(genre, 40)
            .then(res => setStations(res.tracks))
            .catch(() => setStations([]))
            .finally(() => setIsLoading(false));
    }, [genre]);

    // Genre grid
    if (!genre) {
        return (
            <div className="genres-page" id="genres-page">
                <h1 className="genres-page__title">Browse by Genre</h1>
                <p className="genres-page__subtitle">
                    Find radio stations by music genre
                </p>

                <div className="genres-grid">
                    {GENRES.map(g => (
                        <button
                            key={g.id}
                            className="genre-card"
                            style={{ '--genre-color': g.color } as React.CSSProperties}
                            onClick={() => navigate(`/genres/${g.id}`)}
                        >
                            <span className="genre-card__icon">{g.icon}</span>
                            <span className="genre-card__name">{g.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // Genre results
    return (
        <div className="genres-page" id="genres-page">
            <button className="genres-page__back" onClick={() => navigate('/genres')}>
                <FaArrowLeft /> All Genres
            </button>

            <div className="genres-page__header">
                {selectedGenre && (
                    <span className="genres-page__genre-icon" style={{ '--genre-color': selectedGenre.color } as React.CSSProperties}>
                        {selectedGenre.icon}
                    </span>
                )}
                <h1 className="genres-page__title">
                    {selectedGenre?.name || genre} Radio
                </h1>
            </div>
            <p className="genres-page__subtitle">
                Radio stations playing {selectedGenre?.name || genre} music
            </p>

            <TrackList
                tracks={stations}
                isLoading={isLoading}
                style="grid"
                emptyMessage={`No ${genre} stations found. Try another genre!`}
            />
        </div>
    );
}

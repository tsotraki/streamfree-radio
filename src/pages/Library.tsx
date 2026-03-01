// ============================================================
// Library Page — Favorites & Recently Played
// ============================================================

import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import TrackList from '../components/TrackList';
import { FaHeart, FaClock, FaTrash } from 'react-icons/fa';
import './Library.css';

type LibraryTab = 'favorites' | 'recent';

export default function Library() {
    const [tab, setTab] = useState<LibraryTab>('favorites');
    const { favorites, recentlyPlayed, removeFromRecentlyPlayed, clearRecentlyPlayed } = useLibrary();

    return (
        <div className="library-page" id="library-page">
            <h1 className="library-page__title">Your Library</h1>

            <div className="library-tabs">
                <button
                    className={`library-tab ${tab === 'favorites' ? 'library-tab--active' : ''}`}
                    onClick={() => setTab('favorites')}
                >
                    <FaHeart /> Favorites
                    {favorites.length > 0 && <span className="library-tab__count">{favorites.length}</span>}
                </button>
                <button
                    className={`library-tab ${tab === 'recent' ? 'library-tab--active' : ''}`}
                    onClick={() => setTab('recent')}
                >
                    <FaClock /> Recently Played
                    {recentlyPlayed.length > 0 && <span className="library-tab__count">{recentlyPlayed.length}</span>}
                </button>
            </div>

            {tab === 'favorites' && (
                <div className="library-content">
                    <TrackList
                        tracks={favorites}
                        style="list"
                        emptyMessage="No favorites yet. Click the ❤️ icon on any track to save it here."
                    />
                </div>
            )}

            {tab === 'recent' && (
                <div className="library-content">
                    {recentlyPlayed.length > 0 && (
                        <div className="library-content__actions">
                            <button className="library-clear" onClick={clearRecentlyPlayed}>
                                <FaTrash /> Clear history
                            </button>
                        </div>
                    )}
                    <TrackList
                        tracks={recentlyPlayed}
                        style="list"
                        emptyMessage="No recently played tracks. Start discovering music!"
                        onRemove={removeFromRecentlyPlayed}
                    />
                </div>
            )}
        </div>
    );
}

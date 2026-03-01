// ============================================================
// Search Page — Clean results from Radio-Browser
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Track, SearchResults as SearchResultsType } from '../types';
import { aggregateSearch } from '../services/searchAggregator';
import SearchBar from '../components/SearchBar';
import TrackList from '../components/TrackList';
import './Search.css';

export default function Search() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    const [results, setResults] = useState<SearchResultsType[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const performSearch = useCallback(async (q: string) => {
        if (!q.trim()) return;
        setIsLoading(true);
        try {
            const res = await aggregateSearch(q);
            setResults(res);
        } catch {
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (query) {
            performSearch(query);
        }
    }, [query, performSearch]);

    const allTracks: Track[] = results.flatMap((r) => r.tracks);

    // Check for errors
    const errors = results.filter((r) => r.error);

    return (
        <div className="search-page" id="search-page">
            <h1 className="search-page__title">Search</h1>

            <div className="search-page__bar">
                <SearchBar />
            </div>

            {query && (
                <div className="search-page__results">
                    <p className="search-page__meta">
                        {isLoading
                            ? 'Searching radio stations...'
                            : `Found ${allTracks.length} stations for "${query}"`}
                    </p>

                    {/* Error notices */}
                    {errors.map((r) => (
                        <div key={r.source} className="search-page__error">
                            ⚠️ Search error: {r.error}
                        </div>
                    ))}

                    <TrackList
                        tracks={allTracks}
                        isLoading={isLoading}
                        style="grid"
                        emptyMessage="No stations found. Try a different search term like 'jazz', 'rock', or a country name."
                    />
                </div>
            )}

            {!query && !isLoading && (
                <div className="search-page__empty">
                    <span className="search-page__empty-icon">📻</span>
                    <p>Search for radio stations by name, genre, or country</p>
                    <div className="search-page__suggestions">
                        <p className="search-page__suggestions-label">Try searching for:</p>
                        <div className="search-page__suggestion-chips">
                            {['Jazz', 'Rock', 'Classical', 'News', 'Lounge', 'Brazil', 'Japan'].map(s => (
                                <a key={s} href={`/search?q=${s}`} className="suggestion-chip">{s}</a>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

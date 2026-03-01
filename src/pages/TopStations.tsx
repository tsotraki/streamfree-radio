// ============================================================
// Top Stations Page — Most popular radio stations
// ============================================================

import { useState, useEffect } from 'react';
import type { Track } from '../types';
import { getTopStations, searchRadio } from '../services/radio';
import TrackList from '../components/TrackList';
import './TopStations.css';

export default function TopStations() {
    const [topVoted, setTopVoted] = useState<Track[]>([]);
    const [topHits, setTopHits] = useState<Track[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        Promise.all([
            getTopStations(20).catch(() => ({ tracks: [] })),
            searchRadio('top hits', 20).catch(() => ({ tracks: [] })),
        ]).then(([votedRes, hitsRes]) => {
            setTopVoted(votedRes.tracks);
            setTopHits(hitsRes.tracks);
        }).finally(() => setIsLoading(false));
    }, []);

    return (
        <div className="top-page" id="top-page">
            <h1 className="top-page__title">📻 Top Stations</h1>
            <p className="top-page__subtitle">
                The most popular radio stations worldwide, ranked by community votes
            </p>

            <section className="top-page__section">
                <h2 className="top-page__section-title"><span>🏆</span> Most Voted</h2>
                <TrackList tracks={topVoted} isLoading={isLoading} style="grid" />
            </section>

            <section className="top-page__section">
                <h2 className="top-page__section-title"><span>🔥</span> Top Hits Radio</h2>
                <TrackList tracks={topHits} isLoading={isLoading} style="grid" />
            </section>
        </div>
    );
}

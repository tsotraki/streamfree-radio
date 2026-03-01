// ============================================================
// Browse by Country Page — Grid of countries with real flag images
// ============================================================

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaGlobe } from 'react-icons/fa';
import type { Track } from '../types';
import { searchByCountry } from '../services/radio';
import TrackList from '../components/TrackList';
import Flag from '../components/Flag';
import './Country.css';

// Top countries with most radio stations
const COUNTRIES = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'BR', name: 'Brazil' },
    { code: 'ES', name: 'Spain' },
    { code: 'IT', name: 'Italy' },
    { code: 'GR', name: 'Greece' },
    { code: 'JP', name: 'Japan' },
    { code: 'RU', name: 'Russia' },
    { code: 'MX', name: 'Mexico' },
    { code: 'IN', name: 'India' },
    { code: 'AU', name: 'Australia' },
    { code: 'CA', name: 'Canada' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'PT', name: 'Portugal' },
    { code: 'AR', name: 'Argentina' },
    { code: 'TR', name: 'Turkey' },
    { code: 'PL', name: 'Poland' },
    { code: 'SE', name: 'Sweden' },
    { code: 'AT', name: 'Austria' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'CO', name: 'Colombia' },
    { code: 'KR', name: 'South Korea' },
];

export default function Country() {
    const { code } = useParams<{ code: string }>();
    const navigate = useNavigate();
    const [stations, setStations] = useState<Track[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const selectedCountry = COUNTRIES.find(c => c.code === code?.toUpperCase());

    useEffect(() => {
        if (!code) return;
        setIsLoading(true);
        searchByCountry(code, 40)
            .then(res => setStations(res.tracks))
            .catch(() => setStations([]))
            .finally(() => setIsLoading(false));
    }, [code]);

    // Show country grid if no code selected
    if (!code) {
        return (
            <div className="country-page" id="country-page">
                <div className="country-page__header">
                    <FaGlobe className="country-page__header-icon" />
                    <h1 className="country-page__title">Browse by Country</h1>
                </div>
                <p className="country-page__subtitle">
                    Explore radio stations from around the world. Click a country to discover its most popular stations.
                </p>

                <div className="country-grid">
                    {COUNTRIES.map(c => (
                        <button
                            key={c.code}
                            className="country-card"
                            onClick={() => navigate(`/country/${c.code}`)}
                        >
                            <Flag code={c.code} size="md" name={c.name} />
                            <span className="country-card__name">{c.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // Show stations for selected country
    return (
        <div className="country-page" id="country-page">
            <button className="country-page__back" onClick={() => navigate('/country')}>
                <FaArrowLeft /> All Countries
            </button>

            <div className="country-page__header">
                {selectedCountry && (
                    <Flag code={selectedCountry.code} size="lg" name={selectedCountry.name} />
                )}
                <h1 className="country-page__title">
                    {selectedCountry?.name || code?.toUpperCase()} Stations
                </h1>
            </div>
            <p className="country-page__subtitle">
                Most popular radio stations
                {selectedCountry ? ` in ${selectedCountry.name}` : ''}
            </p>

            <TrackList
                tracks={stations}
                isLoading={isLoading}
                style="grid"
                emptyMessage={`No stations found for this country. Try another one!`}
            />
        </div>
    );
}

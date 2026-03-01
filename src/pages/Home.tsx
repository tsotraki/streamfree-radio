// ============================================================
// Home Page — Clean landing with hero + search
// ============================================================

import { FaBroadcastTower, FaGlobe, FaMusic, FaHeart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import './Home.css';

const QUICK_LINKS = [
    { icon: <FaMusic />, label: 'Browse Genres', path: '/genres', color: '#8b5cf6' },
    { icon: <FaGlobe />, label: 'By Country', path: '/country', color: '#06b6d4' },
    { icon: <FaBroadcastTower />, label: 'Top Stations', path: '/top', color: '#f59e0b' },
    { icon: <FaHeart />, label: 'My Library', path: '/library', color: '#ec4899' },
];

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page" id="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__bg">
                    <div className="hero__orb hero__orb--1" />
                    <div className="hero__orb hero__orb--2" />
                    <div className="hero__orb hero__orb--3" />
                </div>
                <div className="hero__content">
                    <h1 className="hero__title">
                        <FaBroadcastTower className="hero__title-icon" />
                        <span>Stream<span className="hero__title--accent">Free</span></span>
                    </h1>
                    <p className="hero__subtitle">
                        Thousands of live radio stations from around the world — completely free, no account needed
                    </p>
                    <div className="hero__search">
                        <SearchBar size="lg" />
                    </div>
                    <p className="hero__powered">
                        Powered by <a href="https://www.radio-browser.info/" target="_blank" rel="noopener noreferrer">Radio-Browser.info</a> — a community-driven open directory
                    </p>
                </div>
            </section>

            {/* Quick Links */}
            <section className="quick-links">
                {QUICK_LINKS.map(link => (
                    <button
                        key={link.path}
                        className="quick-link"
                        style={{ '--link-color': link.color } as React.CSSProperties}
                        onClick={() => navigate(link.path)}
                    >
                        <span className="quick-link__icon">{link.icon}</span>
                        <span className="quick-link__label">{link.label}</span>
                    </button>
                ))}
            </section>
        </div>
    );
}

// ============================================================
// Layout — App shell with sidebar + main content + player
// ============================================================

import { NavLink, Outlet } from 'react-router-dom';
import { FaHome, FaSearch, FaHeart, FaMusic, FaGlobe, FaBroadcastTower } from 'react-icons/fa';
import { usePlayer } from '../context/PlayerContext';
import Player from './Player';
import './Layout.css';

export default function Layout() {
    const { currentTrack } = usePlayer();

    return (
        <div className={`app-layout ${currentTrack ? 'app-layout--has-player' : ''}`}>
            {/* Sidebar */}
            <nav className="sidebar" id="sidebar">
                <div className="sidebar__logo">
                    <FaMusic className="sidebar__logo-icon" />
                    <span className="sidebar__logo-text">StreamFree</span>
                </div>

                <div className="sidebar__nav">
                    <NavLink to="/" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`} end>
                        <FaHome />
                        <span>Discover</span>
                    </NavLink>
                    <NavLink to="/search" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
                        <FaSearch />
                        <span>Search</span>
                    </NavLink>

                    <div className="sidebar__separator" />

                    <NavLink to="/genres" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
                        <FaMusic />
                        <span>Genres</span>
                    </NavLink>
                    <NavLink to="/country" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
                        <FaGlobe />
                        <span>Countries</span>
                    </NavLink>
                    <NavLink to="/top" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
                        <FaBroadcastTower />
                        <span>Top Stations</span>
                    </NavLink>

                    <div className="sidebar__separator" />

                    <NavLink to="/library" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
                        <FaHeart />
                        <span>Library</span>
                    </NavLink>
                </div>

                <div className="sidebar__footer">
                    <p className="sidebar__credits">
                        Powered by
                        <br />
                        <a href="https://www.radio-browser.info/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-2)' }}>
                            Radio-Browser.info
                        </a>
                    </p>
                </div>
            </nav>

            {/* Mobile bottom nav */}
            <nav className="mobile-nav" id="mobile-nav">
                <NavLink to="/" className={({ isActive }) => `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`} end>
                    <FaHome />
                    <span>Home</span>
                </NavLink>
                <NavLink to="/search" className={({ isActive }) => `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}>
                    <FaSearch />
                    <span>Search</span>
                </NavLink>
                <NavLink to="/genres" className={({ isActive }) => `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}>
                    <FaMusic />
                    <span>Genres</span>
                </NavLink>
                <NavLink to="/country" className={({ isActive }) => `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}>
                    <FaGlobe />
                    <span>Countries</span>
                </NavLink>
                <NavLink to="/library" className={({ isActive }) => `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}>
                    <FaHeart />
                    <span>Library</span>
                </NavLink>
            </nav>

            {/* Main content */}
            <main className="main-content" id="main-content">
                <Outlet />
            </main>

            {/* Player bar */}
            <Player />
        </div>
    );
}

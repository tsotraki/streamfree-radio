// ============================================================
// Search Bar — Glassmorphism search input
// ============================================================

import { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaSearch, FaTimes } from 'react-icons/fa';
import './SearchBar.css';

interface SearchBarProps {
    onSearch?: (query: string) => void;
    size?: 'sm' | 'lg';
}

export default function SearchBar({ onSearch, size = 'sm' }: SearchBarProps) {
    const [searchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('q') || '');
    const inputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(() => {
        const q = searchParams.get('q');
        if (q !== null) setQuery(q);
    }, [searchParams]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        navigate(`/search?q=${encodeURIComponent(query)}`);
        onSearch?.(query);
    };

    const handleInputChange = (value: string) => {
        setQuery(value);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        if (value.trim().length >= 2) {
            debounceRef.current = setTimeout(() => {
                navigate(`/search?q=${encodeURIComponent(value)}`);
                onSearch?.(value);
            }, 600);
        }
    };

    const clearSearch = () => {
        setQuery('');
        inputRef.current?.focus();
    };

    return (
        <div className={`search-bar search-bar--${size}`}>
            <form className="search-bar__form" onSubmit={handleSubmit}>
                <FaSearch className="search-bar__icon" />
                <input
                    ref={inputRef}
                    type="text"
                    className="search-bar__input"
                    placeholder="Search radio stations, genres, countries..."
                    value={query}
                    onChange={(e) => handleInputChange(e.target.value)}
                    id="search-input"
                />
                {query && (
                    <button type="button" className="search-bar__clear" onClick={clearSearch} aria-label="Clear search">
                        <FaTimes />
                    </button>
                )}
            </form>
        </div>
    );
}

// ============================================================
// Flag — Country flag image from CDN (works on all OS/browsers)
// ============================================================

import './Flag.css';

interface FlagProps {
    code: string;       // ISO 3166-1 alpha-2 code (e.g. 'GR', 'US')
    size?: 'sm' | 'md' | 'lg';
    name?: string;
}

export default function Flag({ code, size = 'md', name }: FlagProps) {
    const lowerCode = code.toLowerCase();
    const src = `https://flagcdn.com/w80/${lowerCode}.png`;
    const srcSet = `https://flagcdn.com/w160/${lowerCode}.png 2x`;

    return (
        <img
            className={`flag flag--${size}`}
            src={src}
            srcSet={srcSet}
            alt={name || code}
            loading="lazy"
        />
    );
}

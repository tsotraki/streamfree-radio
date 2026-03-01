// ============================================================
// Source Badge — Color-coded pill showing track source
// ============================================================

import type { MusicSource } from '../types';
import { SOURCE_LABELS, SOURCE_COLORS } from '../types';
import './SourceBadge.css';

interface SourceBadgeProps {
    source: MusicSource;
    size?: 'sm' | 'md';
}

export default function SourceBadge({ source, size = 'sm' }: SourceBadgeProps) {
    const color = SOURCE_COLORS[source];
    const label = SOURCE_LABELS[source];

    return (
        <span
            className={`source-badge source-badge--${size}`}
            style={{
                '--badge-color': color,
                backgroundColor: `${color}20`,
                color: color,
                borderColor: `${color}40`,
            } as React.CSSProperties}
        >
            {label}
        </span>
    );
}

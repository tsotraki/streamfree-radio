// ============================================================
// Search Aggregator — Currently powered by Radio-Browser (no key)
// Additional sources can be enabled by providing API keys in .env
// ============================================================

import type { SearchResults } from '../types';
import { searchRadio } from './radio';

export type SourceFilter = 'all' | 'radio';

export async function aggregateSearch(
    query: string,
    _sourceFilter: SourceFilter = 'all',
    limit = 20
): Promise<SearchResults[]> {
    if (!query.trim()) return [];

    const searches: Promise<SearchResults>[] = [
        searchRadio(query, limit),
    ];

    const settled = await Promise.allSettled(searches);

    return settled.map((result) => {
        if (result.status === 'fulfilled') {
            return result.value;
        }
        return {
            tracks: [],
            source: 'radio' as const,
            totalCount: 0,
            error: result.reason?.message || 'Unknown error',
        };
    });
}

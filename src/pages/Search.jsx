import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import { fetchMoviesBySearch } from '../services/omdbApi';
import MovieCard from '../components/MovieCard';

const Search = ({ watchlist, toggleWatchlist }) => {
    const [query, setQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!query) {
            setMovies([]);
            return;
        }

        const timer = setTimeout(async () => {
            setLoading(true);
            setError(null);
            const data = await fetchMoviesBySearch(query);
            if (data.Response === "True") {
                setMovies(data.Search);
            } else {
                setError(data.Error);
                setMovies([]);
            }
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div className="search-page container fade-in" style={{ paddingTop: '100px' }}>
            <div className="search-header">
                <div className="search-input-wrapper">
                    <SearchIcon className="search-icon" size={24} />
                    <input
                        type="text"
                        placeholder="Search for movies, actors, genres..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>

            <div className="search-results">
                {loading && (
                    <div className="loading-state">
                        <Loader2 size={40} className="spinner" />
                        <p>Scanning the catalog...</p>
                    </div>
                )}

                {!loading && error && <p className="error-msg">{error}</p>}

                {!loading && movies.length > 0 && (
                    <div className="movie-grid">
                        {movies.map(movie => (
                            <MovieCard
                                key={movie.imdbID}
                                movie={movie}
                                watchlist={watchlist}
                                toggleWatchlist={toggleWatchlist}
                            />
                        ))}
                    </div>
                )}

                {!loading && !query && (
                    <div className="search-placeholder">
                        <h2>Find what to watch next</h2>
                        <p>Search for titles, years, or categories</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;

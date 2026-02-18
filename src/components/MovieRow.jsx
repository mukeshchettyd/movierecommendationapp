import React, { useState, useEffect } from 'react';
import { fetchMoviesByCategory } from '../services/omdbApi';
import MovieCard from './MovieCard';

const MovieRow = ({ title, category, watchlist, toggleWatchlist }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadMovies = async () => {
            setLoading(true);
            const data = await fetchMoviesByCategory(category);
            if (data.Search) {
                setMovies(data.Search);
            }
            setLoading(false);
        };
        loadMovies();
    }, [category]);

    return (
        <div className="movie-row">
            <h2 className="row-title">{title}</h2>
            <div className="movies-container">
                {loading ? (
                    Array(6).fill(0).map((_, i) => (
                        <div key={i} className="movie-card skeleton" style={{ height: '300px' }}></div>
                    ))
                ) : (
                    movies.map(movie => (
                        <MovieCard
                            key={movie.imdbID}
                            movie={movie}
                            watchlist={watchlist}
                            toggleWatchlist={toggleWatchlist}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default MovieRow;

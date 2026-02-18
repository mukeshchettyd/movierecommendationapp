import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Calendar, Bookmark, Plus, Check, ArrowLeft } from 'lucide-react';
import { fetchMovieDetails } from '../services/omdbApi';

const MovieDetails = ({ watchlist, toggleWatchlist }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDetails = async () => {
            setLoading(true);
            const data = await fetchMovieDetails(id);
            setMovie(data);
            setLoading(false);
        };
        loadDetails();
    }, [id]);

    if (loading) return <div className="details-loading skeleton" style={{ height: '100vh' }}></div>;
    if (!movie) return <div className="error-container">Movie not found</div>;

    const isBookmarked = watchlist.some(m => m.imdbID === movie.imdbID);

    return (
        <div className="movie-details fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={24} />
            </button>

            <div className="details-hero" style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 30%, transparent), url(${movie.Poster})` }}>
                <div className="details-container">
                    <div className="details-main">
                        <img className="details-poster" src={movie.Poster} alt={movie.Title} />
                        <div className="details-info">
                            <h1 className="details-title">{movie.Title}</h1>
                            <div className="details-meta">
                                <span className="rating-pill"><Star size={14} fill="currentColor" /> {movie.imdbRating}</span>
                                <span>{movie.Runtime}</span>
                                <span>{movie.Year}</span>
                                <span className="genre-label">{movie.Genre}</span>
                            </div>

                            <p className="details-plot">{movie.Plot}</p>

                            <div className="details-cast">
                                <p><strong>Director:</strong> {movie.Director}</p>
                                <p><strong>Actors:</strong> {movie.Actors}</p>
                            </div>

                            <div className="details-actions">
                                <button className={`details-watchlist-btn ${isBookmarked ? 'active' : ''}`} onClick={() => toggleWatchlist(movie)}>
                                    {isBookmarked ? <Check size={20} /> : <Plus size={20} />}
                                    {isBookmarked ? 'In Watchlist' : 'Add to Watchlist'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Check, Star } from 'lucide-react';

const MovieCard = ({ movie, watchlist, toggleWatchlist }) => {
    const navigate = useNavigate();
    const isBookmarked = watchlist?.some(m => m.imdbID === movie.imdbID);

    const handleClick = () => {
        navigate(`/movie/${movie.imdbID}`);
    };

    const handleToggle = (e) => {
        e.stopPropagation();
        toggleWatchlist(movie);
    };

    return (
        <div className="movie-card fade-in" onClick={handleClick}>
            <button
                className={`watchlist-toggle ${isBookmarked ? 'active' : ''}`}
                onClick={handleToggle}
                title={isBookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
            >
                {isBookmarked ? <Check size={18} /> : <Plus size={18} />}
            </button>

            <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=2059'} alt={movie.Title} />

            <div className="card-overlay">
                <h3 className="card-title">{movie.Title}</h3>
                <div className="card-meta">
                    <span>{movie.Year}</span>
                    <span>{movie.Type.toUpperCase()}</span>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;

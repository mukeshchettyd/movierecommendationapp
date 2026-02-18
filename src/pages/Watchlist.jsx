import React from 'react';
import MovieCard from '../components/MovieCard';
import { Bookmark } from 'lucide-react';

const Watchlist = ({ watchlist, toggleWatchlist }) => {
    return (
        <div className="watchlist-page container fade-in" style={{ paddingTop: '100px' }}>
            <div className="page-header">
                <h1>My Watchlist</h1>
                <p>You have {watchlist.length} movies saved</p>
            </div>

            {watchlist.length === 0 ? (
                <div className="empty-watchlist">
                    <Bookmark size={60} strokeWidth={1} />
                    <h2>Your watchlist is empty</h2>
                    <p>Add movies to keep track of what you want to watch.</p>
                    <button className="browse-btn" onClick={() => window.location.href = '/'}>Browse Movies</button>
                </div>
            ) : (
                <div className="movie-grid">
                    {watchlist.map(movie => (
                        <MovieCard
                            key={movie.imdbID}
                            movie={movie}
                            watchlist={watchlist}
                            toggleWatchlist={toggleWatchlist}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Watchlist;

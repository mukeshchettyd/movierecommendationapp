import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import MovieRow from '../components/MovieRow';
import { fetchMovieDetails } from '../services/omdbApi';
import { useNavigate } from 'react-router-dom';

const Home = ({ watchlist, toggleWatchlist }) => {
    const [heroMovie, setHeroMovie] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch a cinematic movie for the hero section
        const loadHero = async () => {
            const data = await fetchMovieDetails('tt0848228'); // Avengers
            setHeroMovie(data);
        };
        loadHero();
    }, []);

    return (
        <div className="home-page fade-in">
            {heroMovie && (
                <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), var(--background-dark)), url(${heroMovie.Poster})` }}>
                    {/* Fallback pattern for Poster as OMDb posters are portrait, we usually need wide images but OMDb only provides portrait. I'll use a backdrop mock or just the poster with blur */}
                    <div className="hero-content">
                        <h1 className="hero-title">{heroMovie.Title}</h1>
                        <p className="hero-excerpt">{heroMovie.Plot}</p>
                        <div className="hero-btns">
                            <button className="play-btn" onClick={() => navigate(`/movie/${heroMovie.imdbID}`)}>
                                <Play fill="black" size={20} /> Play
                            </button>
                            <button className="info-btn" onClick={() => navigate(`/movie/${heroMovie.imdbID}`)}>
                                <Info size={20} /> More Info
                            </button>
                        </div>
                    </div>
                </section>
            )}

            <div className="rows-container">
                <MovieRow title="Trending Now" category="Popular" watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
                <MovieRow title="Action Packed" category="Action" watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
                <MovieRow title="Laughter Riot" category="Comedy" watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
                <MovieRow title="Sci-Fi Adventures" category="Sci-Fi" watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
            </div>
        </div>
    );
};

export default Home;

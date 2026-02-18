import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';
import './App.css';

function App() {
    const [watchlist, setWatchlist] = useState(() => {
        const saved = localStorage.getItem('watchlist');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
    }, [watchlist]);

    const toggleWatchlist = (movie) => {
        setWatchlist(prev => {
            const isBookmarked = prev.find(m => m.imdbID === movie.imdbID);
            if (isBookmarked) {
                return prev.filter(m => m.imdbID !== movie.imdbID);
            } else {
                return [...prev, movie];
            }
        });
    };

    return (
        <Router basename={import.meta.env.DEV ? '/' : '/movierecommendationapp'}>
            <div className="app">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home watchlist={watchlist} toggleWatchlist={toggleWatchlist} />} />
                        <Route path="/search" element={<Search watchlist={watchlist} toggleWatchlist={toggleWatchlist} />} />
                        <Route path="/movie/:id" element={<MovieDetails watchlist={watchlist} toggleWatchlist={toggleWatchlist} />} />
                        <Route path="/watchlist" element={<Watchlist watchlist={watchlist} toggleWatchlist={toggleWatchlist} />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;

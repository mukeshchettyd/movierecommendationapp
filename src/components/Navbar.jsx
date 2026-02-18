import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Home, Bookmark, Play } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <div className="nav-left">
                    <Link to="/" className="brand">
                        STREAM<span>FLIX</span>
                    </Link>
                    <div className="nav-links">
                        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                        <Link to="/search" className={location.pathname === '/search' ? 'active' : ''}>Search</Link>
                        <Link to="/watchlist" className={location.pathname === '/watchlist' ? 'active' : ''}>Watchlist</Link>
                    </div>
                </div>

                <div className="nav-right">
                    <button className="icon-btn search-trigger" onClick={() => navigate('/search')}>
                        <Search size={22} />
                    </button>
                    <div className="profile">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="mobile-nav">
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}><Home size={20} /></Link>
                <Link to="/search" className={location.pathname === '/search' ? 'active' : ''}><Search size={20} /></Link>
                <Link to="/watchlist" className={location.pathname === '/watchlist' ? 'active' : ''}><Bookmark size={20} /></Link>
            </div>
        </nav>
    );
};

export default Navbar;

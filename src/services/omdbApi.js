const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'ca41737d';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMoviesBySearch = async (query, page = 1) => {
    try {
        const response = await fetch(`${BASE_URL}?s=${query}&page=${page}&apikey=${API_KEY}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching movies:", error);
        return { Response: "False", Error: "Network error" };
    }
};

export const fetchMovieDetails = async (imdbID) => {
    try {
        const response = await fetch(`${BASE_URL}?i=${imdbID}&plot=full&apikey=${API_KEY}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching details:", error);
        return null;
    }
};

// Function to fetch a list of movies for home rows
export const fetchMoviesByCategory = async (category) => {
    // OMDb doesn't have categories, so we search for specific keywords
    // and filter/sort them loosely.
    const queries = {
        "Popular": "Marvel",
        "Action": "Action",
        "Comedy": "Comedy",
        "Top Rated": "Top Rated",
        "Sci-Fi": "Sci-Fi"
    };

    const query = queries[category] || category;
    return await fetchMoviesBySearch(query);
};

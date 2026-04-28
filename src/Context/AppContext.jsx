import { createContext, useContext, useState } from "react";
import { profiles } from "../Data/Content";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentProfile, setCurrentProfile] = useState(null);
  const [currentPage, setCurrentPage] = useState("profiles");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [continueWatchingList, setContinueWatchingList] = useState(
    [1, 2, 4, 6, 8].map(id => ({ movieId: id, progress: Math.floor(Math.random() * 80) + 10 }))
  );

  const navigate = (page, movie = null) => {
    setSelectedMovie(movie);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const toggleWatchlist = (movieId) => {
    setWatchlist(prev =>
      prev.includes(movieId) ? prev.filter(id => id !== movieId) : [...prev, movieId]
    );
  };

  const updateProgress = (movieId, progress) => {
    setContinueWatchingList(prev => {
      const exists = prev.find(item => item.movieId === movieId);
      if (exists) {
        return prev.map(item => item.movieId === movieId ? { ...item, progress } : item);
      }
      return [...prev, { movieId, progress }];
    });
  };

  const getProgress = (movieId) => {
    const item = continueWatchingList.find(item => item.movieId === movieId);
    return item ? item.progress : 0;
  };

  return (
    <AppContext.Provider value={{
      currentProfile, setCurrentProfile,
      currentPage, navigate,
      selectedMovie, setSelectedMovie,
      watchlist, toggleWatchlist,
      searchQuery, setSearchQuery,
      continueWatchingList, updateProgress, getProgress,
      profiles,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

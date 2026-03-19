import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import MovieApi from "./components/MoviesApi";
import MusicApi from "./components/MusicApi";
import SeriesApi from "./components/SeriesApi";
import PhotosApi from "./components/PhotosApi";
import { UserInteractionProvider } from "./context/UserInteractionContext";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("movies");

  const renderPage = () => {
    switch (currentPage) {
      case "movies":
        return <MovieApi apiKey={import.meta.env.VITE_TMDB_KEY} />;
      case "series":
        return <SeriesApi apiKey={import.meta.env.VITE_TMDB_KEY} />;
      case "music":
        return <MusicApi />;
      case "photos":
        return <PhotosApi />;
      case "My List":
        return <Dashboard />;
      default:
        return (
          <>
            <div className="app-container">
              <Navbar onNavigate={setCurrentPage} />
              <div className="home-page">{renderPage()}</div>
            </div>
          </>
        );
    }
  };

  return (
    <>
      <UserInteractionProvider>
        <div className="app-container">
          <Navbar onNavigate={setCurrentPage} />
          <div className="home-page">{renderPage()}</div>
        {/* <Footer/> */}
        </div>
      </UserInteractionProvider>
    </>
  );
}

export default App;

import { useState } from "react";
import { SearchBar } from "../SearchBar/SearchBar";
import { fetchMovies } from "../../services/movieService";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import { MovieGrid } from "../MovieGrid/MovieGrid";
import { MovieModal } from "../MovieModal/MovieModal";
import { Toaster, toast } from "react-hot-toast";
import type { Movie } from "../../types/movie";

export const App = () => {
  const [films, setFilms] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleInputSubmit = async (formData: FormData) => {
    const query = formData.get("query")?.toString().trim();
    if (!query) return;

    setFilms([]);
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetchMovies(query);

      if (res.length === 0) {
        toast("No movies found for your request.");
      }

      setFilms(res);
    } catch (err) {
      console.error(err);
      setError("There was an error, please try again...");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SearchBar onSubmit={handleInputSubmit} />
      {isLoading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && films.length > 0 && (
        <MovieGrid
          films={films}
          onSelect={(movie) => setSelectedMovie(movie)}
        />
      )}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
};

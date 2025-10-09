import axios from "axios";
import type { Movie, MovieList } from "../types/movie";
import type { AxiosResponse } from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const response: AxiosResponse<MovieList> = await axios.get(
    `${BASE_URL}/search/movie`,
    {
      params: {
        query,
      },
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  return response.data.results;
};

import type { Movie } from "../../types/movie";
import css from "./MovieGrid.module.css";

interface MovieGridProps {
  films: Movie[];
  onSelect: (movie: Movie) => void;
}

export const MovieGrid = ({ films, onSelect }: MovieGridProps) => {
  return (
    <div>
      <ul className={css.grid}>
        {films.map((film) => (
          <li key={film.id}>
            <div className={css.card}>
              <img
                className={css.image}
                src={`https://image.tmdb.org/t/p/w500${film.poster_path}`}
                alt={film.title}
                loading="lazy"
                onClick={() => onSelect(film)}
              />
              <h2 className={css.title}>{film.title}</h2>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

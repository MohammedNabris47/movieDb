import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import backup from "../assets/backup.avif";
import { convertMinutes } from "../util";
export const MovieDetails = () => {
  const [movie, setMovie] = useState([]);
  const params = useParams();
  const { id } = params;
  const key = import.meta.env.VITE_API_KEY;
  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}`;
  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/original/${movie.poster_path}`
    : backup;
  useEffect(() => {
    async function fetchMovie() {
      await fetch(url)
        .then((res) => res.json())
        .then((data) => setMovie(data));
    }
    fetchMovie();
  }, []);

  useEffect(() => {
    document.title = `${movie.title}`;
  });
  return (
    <div className="container">
      <h5 className="py-2 border-bottom mb-4">{movie.title}</h5>
      <div className="row">
        <div className="col-md-4">
          <img src={image} alt="img" className="img-fluid post" />
        </div>
        <div className="col-md-8 py-3 px-4">
          <h3 className="title fs-5 text-white">{movie.title}</h3>
          <p className="mt-3">{movie.overview}</p>

          {movie.genres ? (
            <p className="d-flex gap-2">
              {movie.genres.map((genre) => (
                <span key={genre.id} className="badge bg-secondary">
                  {genre.name}
                </span>
              ))}
            </p>
          ) : (
            ""
          )}

          <p className="mt-2 para d-flex align-items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              fill="currentColor"
              className="bi bi-star-fill text-white"
              viewBox="0 0 16 16"
            >
              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
            </svg>
            {movie.vote_average} |
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              fill="currentColor"
              className="bi bi-people-fill text-white"
              viewBox="0 0 16 16"
            >
              <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
            </svg>
            {movie.vote_count} reviews
          </p>

          <table className="table table-bordered w-50 mt-2">
            <tbody>
              <tr>
                <th>Run Time</th>
                <td>{convertMinutes(movie.runtime)}</td>
              </tr>
              <tr>
                <th>Budget</th>
                <td>{movie.budget}</td>
              </tr>
              <tr>
                <th>Revenue</th>
                <td>{movie.revenue}</td>
              </tr>
              <tr>
                <th>Release Date</th>
                <td>{movie.release_date}</td>
              </tr>
            </tbody>
          </table>

          <a
            target="_blank"
            className="buttonTxt"
            href={`https://www.imdb.com/title/${movie.imdb_id}/`}
          >
            View in IMDB
          </a>
        </div>
      </div>
    </div>
  );
};

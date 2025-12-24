import React from "react";
import backup from "../assets/backup.avif";
import "./card.css";
import { Link } from "react-router-dom";
export const Card = ({ movie }) => {
  const {
    title,
    overview,
    vote_average,
    vote_count,
    release_date,
    poster_path,
    id,
  } = movie;

  const image = poster_path
    ? `https://image.tmdb.org/t/p/original/${poster_path}`
    : backup;
  return (
    <div className="col">
      <div className="card blackTheme" title={title}>
        <img src={image} alt="backup" className="img" />
        <div className="card-body">
          <h6 className="card-title title-overflow">{title}</h6>
          <p className="para card-text text-overflow">{overview}</p>
          <p className="rs">{release_date}</p>
          <div className="d-flex justify-content-between align-items-center">
            <Link to={`/movie/${id}`} className="buttonTxt stretched-link">
              Read More
            </Link>
            <small>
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
              {vote_average} | {vote_count} Reviews
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

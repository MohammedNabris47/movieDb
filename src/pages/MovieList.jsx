import React, { useEffect } from "react";
import banner from "../assets/banner.jpg";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/Card";
import UseFetch from "../hook/UseFetch";
export const MovieList = ({ title, apiPath }) => {
  let navigator = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const queryTerm = e.target.search.value;
    e.target.reset();
    return navigator(`/search?q=${queryTerm}`);
  };
  const { data: movies } = UseFetch(apiPath);

  const navigate = useNavigate();
  useEffect(() => {
    document.title = title;
  });
  return (
    <>
      <div className="container-fluid">
        {title == "Movie World" ? (
          <div className="position-relative">
            <img src={banner} alt="banner" className="custom" />
            <div className="position-absolute titlePosition">
              <h3 className="text-white fs-1 text-center mb-2">
                Welcome to Movie World
              </h3>
              <p className="text-white ft">
                Discover movies you&apos;ll love with personalized suggestions,
                curated collections, and quick searches - your guide to finding
                great films.
              </p>
              <button
                className="button"
                onClick={() => navigate("/movies/upcoming")}
              >
                Explore More
              </button>
              <form
                className="searchWidth mt-5 mx-auto"
                onSubmit={handleSubmit}
              >
                <input
                  className="frm"
                  type="search"
                  placeholder="Search Movie..."
                  aria-label="Search"
                  name="search"
                ></input>
              </form>
            </div>
          </div>
        ) : (
          ""
        )}
        <h6 className="text-white py-2 border-bottom my-2">{title}</h6>
      </div>
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 py-3 g-3">
          {movies.map((movie) => {
            return <Card key={movie.id} movie={movie} />;
          })}
        </div>
      </div>
    </>
  );
};

import { Routes, Route } from "react-router-dom";
import { MovieList, MovieDetails, Search, PageNotFound } from "../pages";

const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <MovieList title="Movie World" apiPath="movie/now_playing" />
          }
        />
        <Route
          path="/movies/top"
          element={
            <MovieList title="Top Rated Movies" apiPath="movie/top_rated" />
          }
        />
        <Route
          path="/movies/popular"
          element={<MovieList title="Popular Movies" apiPath="movie/popular" />}
        />
        <Route
          path="/movies/upcoming"
          element={
            <MovieList title="Upcoming Movies" apiPath="movie/upcoming" />
          }
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/search" element={<Search apiPath="search/movie" />} />
        <Route path="*" element={<PageNotFound title="Page Not Found" />} />
      </Routes>
    </div>
  );
};

export default AllRoutes;

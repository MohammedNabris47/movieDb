import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import UseFetch from "../hook/UseFetch";
import { Card } from "../components/Card";

export const Search = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q");
  const { data: movies } = UseFetch(apiPath, queryTerm);

  useEffect(() => {
    document.title = `Search result for ${queryTerm}`;
  });
  return (
    <div className="container">
      <h5 className="py-2  border-bottom">
        {movies.length == 0
          ? `No result found for ${queryTerm}`
          : `Result for ${queryTerm}`}
      </h5>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 py-3 g-3">
        {movies.map((movie) => {
          return <Card key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
};

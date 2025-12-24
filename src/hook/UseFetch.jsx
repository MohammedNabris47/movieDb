import React, { useEffect, useState } from "react";

const UseFetch = (apiPath, queryTerm = "") => {
  const [data, setData] = useState([]);

  const key = import.meta.env.VITE_API_KEY;

  const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${key}&query=${queryTerm}`;

  useEffect(() => {
    async function fetchData() {
      await fetch(url)
        .then((res) => res.json())
        .then((data) => setData(data.results));
    }

    fetchData();
  }, [url]);
  return { data };
};

export default UseFetch;

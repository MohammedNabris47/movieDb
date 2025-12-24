import { Link } from "react-router-dom";
import notFound from "../assets/404.png";
import { useEffect } from "react";

export const PageNotFound = ({ title }) => {
  useEffect(() => {
    document.title = title;
  });
  return (
    <div className="container-fluid position-relative">
      <img src={notFound} alt="404" className="img-fluid  customImg" />
      <p className="position-absolute buttonPosition">
        <Link to={"/"} className="buttonTxt">
          Goto Home Page
        </Link>
      </p>
    </div>
  );
};

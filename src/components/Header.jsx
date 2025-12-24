import React from "react";
import img from "../assets/logo.png";
import "./header.css";
import { NavLink } from "react-router-dom";
export const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-black sticky-top back">
        <div className="container-fluid">
          <NavLink
            className="navbar-brand text-decoration-none text-white d-flex align-items-center"
            to={"/"}
          >
            <img src={img} alt="logo" className="img-fluid w me-2" />
            Movie World
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" aria-current="page" to={"/"}>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/movies/top"}>
                  Top Rated
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/movies/popular"}>
                  Popular
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/movies/upcoming"}>
                  Upcoming
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

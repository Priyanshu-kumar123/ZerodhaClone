import React from "react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom pt-2"
      style={{ backgroundColor: "#FFF " }}
    >
      <div className="container">
        <Link className="navbar-brand" to={"/"}>
          <img
            src="media/images/logo.svg"
            alt="img for logo"
            style={{ width: "20%" }}
          ></img>
        </Link>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="d-flex">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item ">
                <Link className="nav-link active" to={"/about"}>
                  About
                </Link>
              </li>

              <li className="nav-item ">
                <Link className="nav-link active" to={"/products"}>
                  Products
                </Link>
              </li>

              <li className="nav-item ">
                <Link className="nav-link active" to={"/pricing"}>
                  Pricing
                </Link>
              </li>

              <li className="nav-item ">
                <Link className="nav-link active" to={"/support"}>
                  Support
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link active "
                  aria-current="page"
                  to={"/signup"}
                >
                  Signup
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link active "
                  aria-current="page"
                  to={"/login"}
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Nav;

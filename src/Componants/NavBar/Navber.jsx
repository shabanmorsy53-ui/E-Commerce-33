import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.webp";
import cart from "../../assets/cart_icon.png";
import { Link } from "react-router-dom";

const Navber = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          <div className="navbar-brand" href="#">
            <img src={logo} style={{ width: "50px" }} alt="" />
            <span className="logoText">shopify</span>
          </div>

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
            <ul className="navbar-nav m-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  to={"/"}
                  className="nav-link active"
                  aria-current="page"
                  href="#"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"men"} className="nav-link" href="#">
                  Men
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"wommen"} className="nav-link" href="#">
                  Wommen
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"kids"} className="nav-link" href="#">
                  Kids
                </Link>
              </li>
            </ul>

            <div className="d-flex gap-5 align-items-center">
              <Link to={'login'} className="btn btn-outline-success">
                Login
              </Link>

              <div className="position-relative">
                <Link to={'cart'}>
                  <img
                    src={cart}
                    style={{ width: "45px", cursor: "pointer" }}
                    alt=""
                  />
                </Link>

                <div className="cartNum">0</div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navber;

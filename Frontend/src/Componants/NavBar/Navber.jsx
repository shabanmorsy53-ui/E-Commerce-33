import React from "react";
import './Navbar.css'
import logo from '../../assets/logo.webp'
import cart from '../../assets/cart_icon.png'


const Navber = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">

        <div className="container">

          <div className="navbar-brand" href="#">
            <img src={logo} style={{width:'50px'}} alt="" />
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
                <a className="nav-link active" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Men
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Wommen
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Kids
                </a>
              </li>
            </ul>

            <div className="d-flex gap-5 align-items-center">
              <button className="btn btn-outline-success" type="submit">
                Login
              </button>

                <div className="position-relative">
                    <img src={cart} style={{width:'45px',cursor:'pointer'}} alt="" />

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

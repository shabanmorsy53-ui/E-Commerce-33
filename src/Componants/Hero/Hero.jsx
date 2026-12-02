import React from "react";
import hand from "../../assets/hand_icon.png";
import men from '../../assets/p8.webp'
import { FaArrowRight } from "react-icons/fa";
import './Hero.css'

const Hero = () => {
  return (
    <div className="hero">
      <div className="container pt-5">
        <div className="row pt-5">
          <div className="col-sm-12 col-md-6">
            <h3>Best Deals ! Best Prices !</h3>
            <div className="d-flex align-items-center justfit-content-center gap-3">
              <p style={{fontSize:'50px',fontWeight:'900'}}>new</p>
              <img src={hand} style={{width:'50px'}} alt="" />
            </div>
            <p style={{fontSize:'50px',fontWeight:'900'}}>collections</p>
            <p style={{fontSize:'50px',fontWeight:'900'}}>for everyone</p>
            <button className="btn btn-danger">
              Latest Collection
              <FaArrowRight  style={{marginLeft:'10px'}}/>
            </button>
          </div>
          <div className="col-sm-12 col-md-6">
            <img src={men} style={{width:'400px',marginTop:'20px'}}  className="heroImg" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

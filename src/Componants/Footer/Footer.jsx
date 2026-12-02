import React from "react";
import logo from "../../assets/logo.webp";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import './Footer.css'


const Footer = () => {
  return (
    <div className="container text-center pt-5">

      <div>
        <img src={logo} style={{ width: "50px" , marginRight:'10px'}} alt="" />
        <span className="logoText">shopify</span>
      </div>

      <div className="d-flex my-5 align-items-center gap-5 justify-content-center ">
        
        <p>About</p>
        <p>Products</p>
        <p>Offices</p>
        <p>Company</p>
        <p>Contact</p>

      </div>

      <div className="d-flex my-5 align-items-center gap-5 justify-content-center ">
        
        <FaInstagram size={40}/>
        <FaFacebookF size={40}/>
        <FaWhatsapp size={40}/>

      </div>

        <div style={{width:'90%',margin:'auto',height:'2px',backgroundColor:'#82a8ec'}}></div>

        <h4 style={{fontWeight:'800',marginBlock:'25px'}}>Copyright @ 2023 - All Right Reserved</h4>

    </div>
  );
};

export default Footer;

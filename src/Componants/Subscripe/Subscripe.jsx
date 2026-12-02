import React from "react";

const Subscripe = () => {
  return (
    <div className="container text-center my-5 py-5">
      <h1 style={{ fontWeight: "900", fontSize: "40px", color: "#484646" }}>
        Get Exclusive Offers on Your Email
      </h1>

      <p style={{ fontWeight: "900", fontSize: "20px", marginBlock: "30px" }}>
        Subscribe to our newsletter and stay updated
      </p>

      <div
        style={{
        //   paddingInline: "10px",
          width: "60%",
          margin: "auto",
          height: "40px",
          borderRadius: "20px",
          display: "flex",
          border: "1px solid #8fa2df",
        }}
      >
        <input
          type="email"
          placeholder="Your Email Id"
          style={{
            flex: "1",
            border: "none",
            outline: "none",
            height: "100%",
            borderRadius: "20px",
            paddingInline:'20px'
          }}
        />

        <button className="btn btn-dark" style={{height:'100%',borderRadius:'20px'}}>Subscripe</button>
      </div>
    </div>
  );
};

export default Subscripe;

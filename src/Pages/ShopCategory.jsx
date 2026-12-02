import React, { useEffect, useState } from "react";
import { FaArrowDown } from "react-icons/fa";
import all_product from "../assets/all_product";
import Item from "../Componants/Item/Item";
import Footer from "../Componants/Footer/Footer";

const ShopCategory = ({ banner, category }) => {
  console.log(all_product);

  const [myProduct, setMyProduct] = useState([]);

  useEffect(() => {
    const filterdProduct = all_product.filter(
      (product) => category === product.category,
    );

    setMyProduct(filterdProduct);

    console.log(myProduct);
  }, [category]);

  return (
    <div className="container">
      <div className="slider" style={{ margin: "30px auto", height: "400px" }}>
        <img style={{ width: "100%", height: "100%" }} src={banner} alt="" />
      </div>

      <div style={{ width: "80%", margin: "auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBlock: "50px",
          }}
        >
          <p>Showing 1-12 out of 36 products</p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
              padding: "20px",
              height: "50px",
              border: "1px solid black",
              borderRadius: "35px",
            }}
          >
            <p style={{ marginTop: "10px" }}>Sort by </p>
            <FaArrowDown />
          </div>
        </div>

        <div className="row">
          {myProduct.map((item, index) => (
            <Item key={index} item={item} />
          ))}
        </div>
      </div>

      <div style={{display:'flex',justifyContent:'center',marginBlock:'70px'}}>
        <button style={{margin:'auto'}} className="btn btn-dark">Explore More</button>
      </div>

      <Footer />
    </div>
  );
};

export default ShopCategory;

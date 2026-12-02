import React from "react";
import Item from "../Item/Item";
import new_collections from "../../assets/newcollections";
import Title from "../Title/Title";
import './Collection.css'

const Collection = () => {
  return (
    <div className="collection">
      <div className="container">
        <Title title={'NEW COLLECTIONS'}/>

        <div className="row">
          {new_collections.map((item, index) => (
            <Item key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;

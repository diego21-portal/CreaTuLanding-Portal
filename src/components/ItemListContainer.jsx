import React from "react";

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="item-container">
      <h2>{greeting}</h2>
      <p>
        Descubrí los mejores productos seleccionados especialmente para vos.
      </p>
    </div>
  );
};

export default ItemListContainer;

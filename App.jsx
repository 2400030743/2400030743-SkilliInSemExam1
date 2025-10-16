import React, { useState } from "react";

function ProductList() {
  
  const products = [
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Laptop Bag", price: 700, category: "Bags" },
    { name: "Headphones", price: 1200, category: "Electronics" },
    { name: "Charger", price: 600, category: "Electronics" },
  ];

  
  const [selectedCategory, setSelectedCategory] = useState("All");

  
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

 
  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        marginTop: "50px",
      }}
    >
      <h2> Product List with Category Filter</h2>

      {/* Dropdown for category selection */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          marginBottom: "20px",
          borderRadius: "5px",
        }}
      >
        <option value="All">All</option>
        <option value="Stationery">Stationery</option>
        <option value="Bags">Bags</option>
        <option value="Electronics">Electronics</option>
      </select>

      {/* Display filtered products */}
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          maxWidth: "400px",
          margin: "auto",
        }}
      >
        {filteredProducts.map((product, index) => (
          <li
            key={index}
            style={{
              backgroundColor: "#f4f4f4",
              margin: "10px 0",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Category: {product.category}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;

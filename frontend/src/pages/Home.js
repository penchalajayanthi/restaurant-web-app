import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import { notification } from "antd";
import { useNavigate } from "react-router-dom";

function Home() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  // Fetch Products
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data));
  }, []);

  // Search Filter
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        backgroundColor: "#fff8f0",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >

      <div
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "320px",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.55)",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
            padding: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "50px",
              fontWeight: "bold",
            }}
          >
            🍕 Foodies Restaurant
          </h1>

          <p style={{ fontSize: "20px" }}>
            Delicious Food Delivered Fast 🚀
          </p>

          <input
            type="text"
            placeholder="Search food items..."
            className="form-control mt-3"
            style={{
              maxWidth: "400px",
              borderRadius: "12px",
              padding: "12px",
            }}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="text-center mt-5 mb-4">
        <h2
          style={{
            fontWeight: "bold",
            color: "#e65100",
          }}
        >
          🍔 Popular Dishes
        </h2>

        <p className="text-muted">
          Fresh • Hot • Tasty
        </p>
      </div>

      <div className="container">
        <div className="row g-4">

          {filteredProducts.map((product) => (

            <div
              className="col-sm-6 col-md-4 col-lg-3"
              key={product._id}
            >

              <div
                className="card border-0 shadow-lg h-100"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: "0.3s",
                }}
              >

                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{
                    height: "230px",
                    objectFit: "cover",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    navigate("/product", {
                      state: product,
                    })
                  }
                />

                <div className="card-body text-center">

                  <h5
                    style={{
                      fontWeight: "bold",
                    }}
                  >
                    {product.name}
                  </h5>

                  <p
                    style={{
                      color: "#e65100",
                      fontWeight: "bold",
                      fontSize: "18px",
                    }}
                  >
                    ₹{product.price}
                  </p>

                  <button
                    className="btn w-100"
                    style={{
                      backgroundColor: "#e65100",
                      color: "white",
                      borderRadius: "10px",
                      fontWeight: "bold",
                    }}
                    onClick={() => {

                      addToCart(product);

                      notification.success({
                        message: "Added to Cart 🛒",
                        description: `${product.name} added successfully`,
                        duration: 2,
                      });

                    }}
                  >
                    Add To Cart
                  </button>

                </div>
              </div>

            </div>

          ))}

        </div>
      </div>
    </div>
  );
}

export default Home;
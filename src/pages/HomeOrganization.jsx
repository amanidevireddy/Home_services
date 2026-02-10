import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";


const services = [
  { id: 1, name: "Complete Home Organization", price: 3000, rating: 4.8, image: "../assets/services/home_organization.jpg" },
  { id: 2, name: "Bedroom & Closet Organization", price: 2000, rating: 4.7, image: "../assets/services/closet_organization.jpg" },
  { id: 3, name: "Kitchen & Pantry Organization", price: 2500, rating: 4.6, image: "../assets/services/kitchen_pantry.jpg" },
  { id: 4, name: "Living Room & Storage Optimization", price: 2200, rating: 4.5, image: "../assets/services/living_room_organization.jpg" },
  { id: 5, name: "Study Room Organization", price: 1800, rating: 4.4, image: "../assets/services/study_room.jpg" },
  { id: 6, name: "Moving & Packing Assistance", price: 2800, rating: 4.7, image: "../assets/services/moving_packing.jpg" }
];

const HomeOrganization = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
 const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const handleBooking = (service) => {
    if (!isAuthenticated) {
      alert("Please sign up or log in first.");
      navigate("/login");
      return;
    }

    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    const isAlreadyInCart = cartItems.some((item) => item.id === service.id);

    if (isAlreadyInCart) {
      alert(`${service.name} is already in the cart.`);
    } else {
      const updatedCart = [...cartItems, service];
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      setCart(updatedCart);
      alert(`${service.name} added to cart!`);
    }
  };

  

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Home Organization Services</h2>
      <div className="row g-4">
        {services.map((service) => (
          <div key={service.id} className="col-md-4">
            <div className="card service-card">
              <img src={service.image} alt={service.name} className="card-img-top" />
              <div className="card-body text-center">
                <h5 className="card-title">{service.name}</h5>
                <p className="card-text">Price: ₹{service.price}</p>
                <p className="card-text">⭐ {service.rating}</p>
                <button className="btn btn-primary me-2" onClick={() => handleBooking(service)}>Add to Cart</button>
                <button className="btn btn-success" onClick={() => handleBooking(service)}>Book Your Service</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-4">
        <button className="btn btn-warning" onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>
    </div>
  );
};

export default HomeOrganization;

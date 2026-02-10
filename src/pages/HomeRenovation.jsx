import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";



import "bootstrap/dist/css/bootstrap.min.css";


const services = [
  { id: 1, name: "Painting (Interior & Exterior)", price: 5000, rating: 4.7, image: "../assets/services/painting.jpg" },
  { id: 2, name: "Flooring Installation & Repair", price: 7000, rating: 4.6, image: "../assets/services/flooring_installation.jpg" },
  { id: 3, name: "Drywall & Plastering", price: 6500, rating: 4.5, image: "../assets/services/drywall_plastering.jpg" },
  { id: 4, name: "Kitchen & Bathroom Remodeling", price: 12000, rating: 4.8, image: "../assets/services/kitchen_bathroom_remodeling.jpg" },
  { id: 5, name: "Interior Designing", price: 10000, rating: 4.9, image: "../assets/services/interior_designing.jpg" },
  { id: 6, name: "Smart Home Automation", price: 15000, rating: 4.8, image: "../assets/services/smart_home_automation.jpg" }
];

const HomeRenovation = () => {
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
      <h2 className="text-center mb-4">Home Renovation Services</h2>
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

export default HomeRenovation;
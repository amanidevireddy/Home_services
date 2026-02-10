import React, { useState ,useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";


const services = [
  { id: 1, name: "Party Decoration - Birthday, Anniversary, Festive Decor", price: 5000, rating: 4.7, image: "../assets/services/party_decoration.jpg" },
  { id: 2, name: "Photography & Videography", price: 8000, rating: 4.9, image: "../assets/services/photography_videography.jpg" },
  { id: 3, name: "Catering Assistance", price: 6000, rating: 4.6, image: "../assets/services/catering_assistance.jpg" },
  { id: 4, name: "Cleaning after Event", price: 3000, rating: 4.5, image: "../assets/services/event_cleaning.jpg" },
  { id: 5, name: "DJ & Music Setup", price: 7000, rating: 4.8, image: "../assets/services/dj_music.jpg" },
  { id: 6, name: "Wedding Planning & Coordination", price: 15000, rating: 5.0, image: "../assets/services/wedding_planning.jpg" }
];

const EventDecoration = () => {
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
      <h2 className="text-center mb-4">Event Decoration & Management Services</h2>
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

export default EventDecoration;

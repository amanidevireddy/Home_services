// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";


// const services = [
//   { id: 1, name: "Deep Cleaning", price: 1500, rating: 4.5, image: "../assets/services/deep_cleaning.jpg" },
//   { id: 2, name: "Sofa Cleaning", price: 800, rating: 4.2, image: "../assets/services/sofa_cleaning.jpg" },
//   { id: 3, name: "Kitchen Cleaning", price: 1200, rating: 4.7, image: "../assets/services/kitchen_cleaning.jpg" },
//   { id: 4, name: "Bathroom Cleaning", price: 1000, rating: 4.3, image: "../assets/services/bathroom_cleaning.jpg" },
//   { id: 5, name: "Carpet Cleaning", price: 1100, rating: 4.4, image: "../assets/services/carpet_cleaning.jpg" },
//   { id: 6, name: "Full Home Cleaning", price: 2500, rating: 4.8, image: "../assets/services/full_home_cleaning.jpg" }
// ];

// const HouseCleaning = () => {
//   const [cart, setCart] = useState([]);
//   const navigate = useNavigate();
  
//   // Check if user is logged in
   
//    const isAuthenticated = !!localStorage.getItem("token");
//   const handleBooking = (service) => {
//     if (!isAuthenticated) {
//       alert("Please sign up or log in first.");
//       navigate("/login"); // Login page ki redirect avvali
//       return;
//     }
  
//     // LocalStorage lo existing cart data thisukovadam
//     const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  
//     // Already cart lo unna item add kakunda prevent cheyyali
//     const isAlreadyInCart = cartItems.some((item) => item.id === service.id);
  
//     if (isAlreadyInCart) {
//       alert(`${service.name} is already in the cart.`);
//     } else {
//       const updatedCart = [...cartItems, service];
//       localStorage.setItem("cart", JSON.stringify(updatedCart)); // Save to localStorage
//       setCart(updatedCart); // UI update cheyyadam
//       alert(`${service.name} added to cart!`);
//     }
//   };
  

  

  

//   return (
//     <div className="container my-5">
//       <h2 className="text-center mb-4">House Cleaning Services</h2>
//       <div className="row g-4">
//         {services.map((service) => (
//           <div key={service.id} className="col-md-4">
//             <div className="card service-card">
//               <img src={service.image} alt={service.name} className="card-img-top" />
//               <div className="card-body text-center">
//                 <h5 className="card-title">{service.name}</h5>
//                 <p className="card-text">Price: ₹{service.price}</p>
//                 <p className="card-text">⭐ {service.rating}</p>
//                 <button className="btn btn-primary me-2" onClick={() => handleBooking(service)}>Add to Cart</button>
//                 <button className="btn btn-success" onClick={() => handleBooking(service)}>Book Your Service</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       {cart.length > 0 && (
//         <div className="text-center mt-4">
//           <button className="btn btn-warning" onClick={() => navigate("/cart")}>
//             Go to Cart
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default HouseCleaning;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const services = [
  { id: 1, name: "Deep Cleaning", price: 1500, rating: 4.5, image: "../assets/services/deep_cleaning.jpg" },
  { id: 2, name: "Sofa Cleaning", price: 800, rating: 4.2, image: "../assets/services/sofa_cleaning.jpg" },
  { id: 3, name: "Kitchen Cleaning", price: 1200, rating: 4.7, image: "../assets/services/kitchen_cleaning.jpg" },
  { id: 4, name: "Bathroom Cleaning", price: 1000, rating: 4.3, image: "../assets/services/bathroom_cleaning.jpg" },
  { id: 5, name: "Carpet Cleaning", price: 1100, rating: 4.4, image: "../assets/services/carpet_cleaning.jpg" },
  { id: 6, name: "Full Home Cleaning", price: 2500, rating: 4.8, image: "../assets/services/full_home_cleaning.jpg" }
];

const HouseCleaning = () => {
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
      <h2 className="text-center mb-4">House Cleaning Services</h2>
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

export default HouseCleaning;


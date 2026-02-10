// import React from "react";
// import { useEffect } from "react";
// import { useCart } from "../context/CartContext";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
 

// const Cart = () => {
//   const { cart } = useCart();
//     // Context lo data receive cheyyali
//     useEffect(() => {
//       console.log("Updated Cart:", cart);
//     }, [cart]);// Cart state change aithe print avvuddi
// console.log("Cart Data:", cart); // Console lo check cheyyandi

//   const navigate = useNavigate();

//   const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

//   const handleOrder = async () => {
//     console.log("Place order button clicked");
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("http://localhost:5000/api/orders/place", 
//         { services: cart, totalPrice }, 
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert("Order placed successfully!");
//       navigate("/profile"); // Redirect to Profile Page
//     } catch (error) {
//       alert("Failed to place order");
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Shopping Cart</h2>
//       {cart.length === 0 ? <p>Your cart is empty</p> : (
//         <div>
//           {cart.map((item, index) => (
//             <div key={index} className="cart-item">
//               <p>{item.name} - ₹{item.price}</p>
//             </div>
//           ))}
//           <h4>Total: ₹{totalPrice}</h4>
//           <button onClick={handleOrder} className="btn btn-success">Place Order</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // const handleOrder = async () => {
  //   if (cart.length === 0) {
  //     alert("Your cart is empty!");
  //     return;
  //   }

  //   try {
  //     const token = localStorage.getItem("token");
  //     await axios.post("http://localhost:5000/api/orders/place", 
  //       { services: cart, totalPrice: cart.reduce((acc, item) => acc + item.price, 0) }, 
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );
  //     alert("Order placed successfully!");
  //     localStorage.removeItem("cart"); // Clear cart after ordering
  //     setCart([]);
  //     navigate("/profile");
  //   } catch (error) {
  //     alert("Failed to place order");
  //   }
  // };

  const handleOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first!");
      navigate("/login"); // Redirect to login if no token
      return;
    }
  
    try {
      const response = await axios.post(
        "http://localhost:5000/api/orders/place",
        { 
          services: cart, 
          totalPrice: cart.reduce((acc, item) => acc + item.price, 0) 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      alert("Order placed successfully!");
      localStorage.removeItem("cart"); // Clear cart after ordering
      setCart([]);
      navigate("/profile");
    } catch (error) {
      console.error("Order placement error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to place order");
    }
  };
  

  return (
    <div className="container mt-4">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="row">
          {cart.map((item) => (
            <div key={item.id} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <img 
                  src={item.image || "https://via.placeholder.com/180"} 
                  className="card-img-top" 
                  alt={item.name} 
                  style={{ height: "180px", objectFit: "cover" }} 
                />
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">₹{item.price}</p>
                  <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {cart.length > 0 && (
        <div className="mt-3">
          <h4>Total: ₹{cart.reduce((acc, item) => acc + item.price, 0)}</h4>
          <button onClick={handleOrder} className="btn btn-success">Place Order</button>
        </div>
      )}
    </div>
  );
};

export default Cart;




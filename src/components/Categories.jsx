import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Categories.css"; // Updated to be part of Home page styling
import Category1 from "../assets/Categories/Category1.jpg"
import Category2 from "../assets/Categories/Category2.jpg"
import Category3 from "../assets/Categories/Category3.jpg"
import Category4 from "../assets/Categories/Category4.jpg"
import Category5 from "../assets/Categories/Category5.jpg"
import Category6 from "../assets/Categories/Category6.jpg"

const categories = [
  { name: "House Cleaning", image: Category1, path: "/house-cleaning" },
  { name: "Appliance Repair", image: Category2, path: "/appliance-repair" },
  { name: "Cooking Service", image: Category3, path: "/cooking-service" },
  { name: "Room Organization", image: Category4, path: "/home-organization" },
  { name: "Home Renovation", image: Category5, path: "/home-renovation" },
  { name: "Event Decoration & Management", image: Category6, path: "/event-decoration" },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div id="categories-section" className="categories-section container text-center my-5">
      <h2 className="mb-4">Our Services</h2>
      <div className="row g-4">
        {categories.map((category, index) => (
          <div key={index} className="col-md-4">
            <div className="category-card" onClick={() => navigate(category.path)}>
              <img src={category.image} alt={category.name} className="img-fluid category-image" />
              <div className="category-name">{category.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;

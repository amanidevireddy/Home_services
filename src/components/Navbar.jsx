// import { Link } from "react-router-dom";
// import { FaShoppingCart, FaUser, FaSearch, FaMapMarkerAlt } from "react-icons/fa";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { useState } from "react";
// import GTSLogo from "../assets/GTSLogo.png";
// import "../styles/Navbar.css";

// const Navbar = () => {
//   const [search, setSearch] = useState("");
//   const [location, setLocation] = useState("");

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
//   <div className="container-fluid px-3">
//     <Link to="/" className="navbar-brand">
//       <img src={GTSLogo} alt="GTS Home Fix" height="35" className="rounded-circle" />
//     </Link>

//     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//       <span className="navbar-toggler-icon"></span>
//     </button>

//     <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
//       <ul className="navbar-nav">
//         <li className="nav-item"><Link className="nav-link text-black" to="/">Home</Link></li>
//         <li className="nav-item"><Link className="nav-link text-black" to="/services">Services</Link></li>
//         <li className="nav-item"><Link className="nav-link text-black" to="/about">About</Link></li>
//         <li className="nav-item"><Link className="nav-link text-black" to="/contact">Contact</Link></li>
//       </ul>

//       <div className="d-flex flex-column flex-lg-row align-items-center flex-grow-1 justify-content-center mt-2">
//         <div className="search-container mx-lg-2">
//           <FaSearch className="input-icon" />
//           <input className="search-input" type="text" placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} />
//         </div>

//         <div className="search-container mx-lg-2">
//           <FaMapMarkerAlt className="input-icon" />
//           <input className="search-input" type="text" placeholder="Enter location..." value={location} onChange={(e) => setLocation(e.target.value)} />
//         </div>
//       </div>

//       <div className="d-flex gap-4">
//         <Link className="nav-link text-black mx-2" to="/cart">
//           <FaShoppingCart />
//         </Link>
//         <Link className="nav-link text-black mx-2" to="/profile">
//           <FaUser />
//         </Link>
//       </div>
//     </div>
//   </div>
// </nav>

//   );
// };

// export default Navbar;


import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import GTSLogo from "../assets/GTSLogo.png";
import "../styles/Navbar.css";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const scrollToCategories = () => {
    const section = document.getElementById("categories-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
      <div className="container-fluid px-3">
        <Link to="/" className="navbar-brand">
          <img src={GTSLogo} alt="GTS Home Fix" height="35" className="rounded-circle" />
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link text-black" to="/">Home</Link>
            </li>
            {/* Services Dropdown with Scroll Functionality */}
            <li className="nav-item dropdown">
              <button 
                className="nav-link dropdown-toggle text-black btn btn-link" 
                style={{ cursor: "pointer" }}
                onClick={scrollToCategories}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                Services
              </button>
              {dropdownOpen && (
                <ul className="dropdown-menu show" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
                  <li><Link className="dropdown-item" to="/house-cleaning">House Cleaning</Link></li>
                  <li><Link className="dropdown-item" to="/appliance-repair">Appliance Repair</Link></li>
                  <li><Link className="dropdown-item" to="/cooking-service">Cooking Service</Link></li>
                  <li><Link className="dropdown-item" to="/home-organization">Home Organization</Link></li>
                  <li><Link className="dropdown-item" to="/home-renovation">Home Renovation</Link></li>
                  <li><Link className="dropdown-item" to="/event-decoration">Event Decoration & Management</Link></li>
                </ul>
              )}
            </li>
            <li className="nav-item"><Link className="nav-link text-black" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link text-black" to="/contact">Contact</Link></li>
          </ul>

          <div className="d-flex flex-column flex-lg-row align-items-center flex-grow-1 justify-content-center mt-2">
            <div className="search-container mx-lg-2">
              <FaSearch className="input-icon" />
              <input className="search-input" type="text" placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className="search-container mx-lg-2">
              <FaMapMarkerAlt className="input-icon" />
              <input className="search-input" type="text" placeholder="Enter location..." value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
          </div>

          <div className="d-flex gap-4">
            <Link className="nav-link text-black mx-2" to="/cart">
              <FaShoppingCart />
            </Link>
            <Link className="nav-link text-black mx-2" to="/profile">
              <FaUser />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;






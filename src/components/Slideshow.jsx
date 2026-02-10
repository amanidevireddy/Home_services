// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Ensure Bootstrap JS is loaded
// import "../styles/Slideshow.css";

// // Import service images
// import Slide1 from "../assets/Slide1.jpg";
// import Slide2 from "../assets/Slide2.jpg";
// import Slide3 from "../assets/Slide3.jpg";
// import Slide4 from "../assets/Slide4.jpg";
// import Slide5 from "../assets/Slide5.jpg";
// import Slide6 from "../assets/Slide6.jpg";

// const Slideshow = () => {
//   return (
//     <section className="slideshow-section">
//       <div id="serviceCarousel" className="carousel slide" data-bs-ride="carousel">
//         <div className="carousel-inner">
//           <div className="carousel-item active">
//             <img src={Slide1} className="d-block w-100" alt="Service 1" />
//           </div>
//           <div className="carousel-item">
//             <img src={Slide2} className="d-block w-100" alt="Service 2" />
//           </div>
//           <div className="carousel-item">
//             <img src={Slide3} className="d-block w-100" alt="Service 3" />
//           </div>
//           <div className="carousel-item active">
//             <img src={Slide4} className="d-block w-100" alt="Service 1" />
//           </div>
//           <div className="carousel-item">
//             <img src={Slide5} className="d-block w-100" alt="Service 2" />
//           </div>
//           <div className="carousel-item">
//             <img src={Slide6} className="d-block w-100" alt="Service 3" />
//           </div>
//         </div>
//         {/* Carousel Controls */}
//         <button className="carousel-control-prev" type="button" data-bs-target="#serviceCarousel" data-bs-slide="prev">
//           <span className="carousel-control-prev-icon" aria-hidden="true"></span>
//         </button>
//         <button className="carousel-control-next" type="button" data-bs-target="#serviceCarousel" data-bs-slide="next">
//           <span className="carousel-control-next-icon" aria-hidden="true"></span>
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Slideshow;

import { Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/Slideshow.css"; // Ensure styling
import Slide1 from "../assets/Slide1.jpg"
import Slide2 from "../assets/Slide2.jpg"
import Slide3 from "../assets/Slide3.jpg"
import Slide4 from "../assets/Slide4.jpg"
import Slide5 from "../assets/Slide5.jpg"
import Slide6 from "../assets/Slide6.jpg"

const Slideshow = () => {
  return (
    <>
    <div className="slideshow-container">
        <div className="slideshow-section">
        <Carousel>
      <Carousel.Item>
        <img className="d-block w-100" src={Slide1} alt="Service 1" />
        <Carousel.Caption className="caption-overlay">
          <h3>Best Home Services</h3>
          <p>Book professionals for all your home needs.</p>
          <Link to="/services">
            <button className="btn btn-primary book-btn">Book Your Service</button>
          </Link>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="d-block w-100" src={Slide2} alt="Service 2" />
        <Carousel.Caption className="caption-overlay">
          <h3>Quality Service at Your Doorstep</h3>
          <p>Find trusted experts for every service.</p>
          <Link to="/services">
            <button className="btn btn-primary book-btn">Book Your Service</button>
          </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100" src={Slide3} alt="Service 2" />
        <Carousel.Caption className="caption-overlay">
          <h3>Quality Service at Your Doorstep</h3>
          <p>Find trusted experts for every service.</p>
          <Link to="/services">
            <button className="btn btn-primary book-btn">Book Your Service</button>
          </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100" src={Slide4} alt="Service 2" />
        <Carousel.Caption className="caption-overlay">
          <h3>Quality Service at Your Doorstep</h3>
          <p>Find trusted experts for every service.</p>
          <Link to="/services">
            <button className="btn btn-primary book-btn">Book Your Service</button>
          </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100" src={Slide5} alt="Service 2" />
        <Carousel.Caption className="caption-overlay">
          <h3>Quality Service at Your Doorstep</h3>
          <p>Find trusted experts for every service.</p>
          <Link to="/services">
            <button className="btn btn-primary book-btn">Book Your Service</button>
          </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100" src={Slide6} alt="Service 2" />
        <Carousel.Caption className="caption-overlay">
          <h3>Quality Service at Your Doorstep</h3>
          <p>Find trusted experts for every service.</p>
          <Link to="/services">
            <button className="btn btn-primary book-btn">Book Your Service</button>
          </Link>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
        </div>
    </div>
    </>
   
  );
};

export default Slideshow;




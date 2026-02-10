import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Cart from './components/Cart';
import Profile from './components/Profile';
import Footer from './components/Footer';
import HouseCleaning from './pages/HouseCleaning';
import ApplianceRepair from './pages/ApplianceRepair';
import CookingService from './pages/CookingService';
import HomeOrganization from './pages/HomeOrganization';
import HomeRenovation from './pages/HomeRenovation';
import EventDecoration from './pages/EventDecoration';
import Login from './components/Login';
import Signup from './components/Signup';

import 'bootstrap/dist/css/bootstrap.min.css';



const App = () => {
  return (
    <Router>
      <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/house-cleaning" element={<HouseCleaning />} /> 
        <Route path="/appliance-repair" element={<ApplianceRepair/>} /> 
        <Route path="/cooking-service" element={<CookingService/>} /> 
        <Route path="/home-organization" element={<HomeOrganization/>} />
        <Route path="/home-renovation" element={<HomeRenovation/>} /> 
        <Route path="/event-decoration" element={<EventDecoration/>} /> 
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />


        

      </Routes>
      </CartProvider>
      <Footer />
    </Router>
  );
};
export default App;

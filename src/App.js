import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Events from "./components/Events";
import Navbar from "./components/NavBar";
import CorporateEvents from "./components/CorporateEvents";
import Weddings from "./components/weddings";
import SocialEvents from "./components/Socialevents";
import Momking from "./components/Momking";
import Dietitian from "./components/Dietitian";
import Mehandi from "./components/Mehandi";
import FoodDistribution from "./components/FoodDistribution";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <HashRouter>
            <ScrollToTop/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/events" element={<Events />} />
        <Route path="/NavBar" element={<Navbar />} />
        <Route path="/CorporateEvents" element={<CorporateEvents />} />
        <Route path="/Weddings" element={<Weddings/>} />
        <Route path="/SocialEvents" element={<SocialEvents/>} />
        <Route path="/Momking" element={<Momking/>} />
        <Route path="/Dietitian" element={<Dietitian/>} />    
        <Route path="/Mehandi" element={<Mehandi/>} />
        <Route path= "/FoodDistribution" element={<FoodDistribution/>} />
      </Routes>
    </HashRouter>
  );
}

export default App; 

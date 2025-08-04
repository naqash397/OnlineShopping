import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Home from './Home/Home';
import Wishlist from './Wishlist';
import Purchase from './Purchase';
import Viewall from './Viewall';
import Collection from './Collection';
import Crimson from './Crimson';
import Weilt from './Weilt';
import Moon from './Moon';
import Crista from './Crista';
import Dual from './Dual';
import Kraimson from './Kraimson';
import Accessories from './Accessories';
import Green from './Green';
import Jensiea from './Jensiea';
import Staical from './Staical';
import Printed from './Printed';
import Londan from './Londan';
import Croos from './Croos';
import Down from './Down';
import Geometric from './Geometric';
import About from './About';
import Service from './Service';
import Log from './Log';
import Faq from './Faq';
import Blog from './Blog';
import Contact from './Contact';
import Create from './Create';
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/viewall" element={<Viewall />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/crimson" element={<Crimson />} />
          <Route path="/weilt" element={<Weilt />} />
          <Route path="/moon" element={<Moon />} />
          <Route path="/crista" element={<Crista />} />
          <Route path="/dual" element={<Dual />} />
          <Route path="/kraimson" element={<Kraimson />} />
            <Route path="/Accessories" element={<Accessories />} />
              <Route path="/Green" element={<Green />} />
               <Route path="/Jensiea" element={<Jensiea />} />
                 <Route path="/Staical" element={<Staical />} />
                  <Route path="/Printed" element={<Printed />} />
                    <Route path="/Londan" element={<Londan />} />
                     <Route path="/Croos" element={<Croos />} />
                     <Route path="/Down" element={<Down />} />
                     <Route path="/Geometric" element={<Geometric />} />
                      <Route path="/About" element={<About />} />
                       <Route path="/Service" element={<Service />} />
                        <Route path="/Faq" element={<Faq />} />
                         <Route path="/Blog" element={<Blog />} />
                         <Route path="/Contact" element={<Contact />} />
                          <Route path="/Log" element={<Log />} />
                          <Route path="/Create" element={<Create />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;

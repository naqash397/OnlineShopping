import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './componet/Navber';
import bag from './assets/bag.webp';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import bage3 from './assets/bage3.webp';
import bage4 from './assets/bage4.webp';
import bage5 from './assets/bage5.webp';
import bage6 from './assets/bage6.webp';

function Collection() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarImage, setSidebarImage] = useState(null);
  const [sidebarText, setSidebarText] = useState('');
  const [sidebarPrice, setSidebarPrice] = useState(0);
  const [sidebarThumbnails, setSidebarThumbnails] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const images = [bage3, bage4, bage5, bage6];

  const handleShowDetails = (img) => {
    setSidebarImage(img);
    setSidebarText('This is a detailed description of the product.');
    setSidebarPrice(124.99);
    setSidebarThumbnails([bage3, bage4, bage5]);
    setQuantity(1);
    setShowSidebar(true);
  };

  const handleCloseSidebar = () => {
    setShowSidebar(false);
    setSidebarImage(null);
    setSidebarText('');
    setSidebarPrice(0);
    setSidebarThumbnails([]);
    setQuantity(1);
  };

  const increment = () => {
    setQuantity((prevQuantity) => {
      const newQuantity = prevQuantity + 1;
      if (sidebarThumbnails.length > 0) {
        const nextIndex = (newQuantity - 1) % sidebarThumbnails.length;
        setSidebarImage(sidebarThumbnails[nextIndex]);
      }
      return newQuantity;
    });
  };

  const decrement = () => {
    setQuantity((prevQuantity) => {
      if (prevQuantity > 1) {
        const newQuantity = prevQuantity - 1;
        if (sidebarThumbnails.length > 0) {
          const prevIndex = (newQuantity - 1) % sidebarThumbnails.length;
          setSidebarImage(sidebarThumbnails[prevIndex]);
        }
        return newQuantity;
      }
      return 1;
    });
  };

  return (
    <div>
      <Navbar />

      <div className="four text-white">
        <h1 style={{ fontSize: '40px', textAlign: 'center',paddingTop:"70px" }}>Collection</h1>
      </div>

      <div className="container mt-4">
        <div className="row">
          <div className="col-12 col-md-6">
            <h1 style={{ color: 'rgb(15, 8, 102)' }}>Exclusive Collections</h1>
          </div>
          <div className="col-12 col-md-6">
            <p>
              Bags made from the finest leather and experienced handcraftsmen of Baggo Leather Company.
            </p>
          </div>
        </div>
      </div>

      {/* Image Grid Section */}
      <div className="container mt-5">
        <div className="row">
          {images.map((img, index) => (
            <div className="col-12 col-sm-6 col-md-3 mb-4" key={index}>
              <div className="card hover-card position-relative overflow-hidden">
                <img
                  src={img}
                  alt={`Item ${index + 1}`}
                  className="card-img-top"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="overlay d-flex flex-column align-items-center justify-content-center position-absolute top-0 start-0 w-100 h-100">
                  <div className="bg-dark bg-opacity-50 w-100 h-100 position-absolute top-0 start-0"></div>
                  <div className="position-relative z-2 d-flex flex-column align-items-center">
                    <button className="btn btn-primary mb-2" onClick={() => handleShowDetails(img)}>
                      Card
                    </button>
                    <Link to="/wishlist" className="btn btn-outline-danger">
                      Wishlist
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        {showSidebar && (
          <div
            className="position-fixed top-0 end-0 h-100 bg-white shadow p-3"
            style={{ width: '300px', zIndex: 1050 }}
          >
            <button className="btn-close ms-auto mb-2" onClick={handleCloseSidebar}></button>

            {sidebarImage && (
              <img src={sidebarImage} alt="Sidebar" className="img-fluid mb-3 rounded" />
            )}

            <p>{sidebarText}</p>
            <h5 className="text-primary mb-3">${(sidebarPrice * quantity).toFixed(2)}</h5>

            {/* Thumbnails */}
            <div className="d-flex justify-content-between mb-3">
              {sidebarThumbnails.map((thumb, idx) => (
                <img
                  key={idx}
                  src={thumb}
                  alt={`Thumb ${idx}`}
                  style={{
                    width: '70px',
                    height: '70px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                  }}
                />
              ))}
            </div>

            {/* Quantity Controls */}
            <div className="d-flex align-items-center justify-content-center mb-3">
              <button className="btn btn-outline-secondary" onClick={decrement}>-</button>
              <span className="mx-3 fs-5">{quantity}</span>
              <button className="btn btn-outline-secondary" onClick={increment}>+</button>
            </div>
          </div>
        )}
      </div>

      <div className='container'>
        <div className='row'>
          <div className='col-12' style={{ textAlign: "center" }}>
            <Link to="/Viewall" className="btn btn-outline-danger">
              View all product
            </Link>
          </div>
        </div>
      </div>
        <div className="container-fluid mt-5 six" >
                    <div className="row">
                      <div className="col-md-3 mb-4">
                        <img src={bag} alt="Bag" style={{ width: '100px', marginBottom: '10px' }} />
                        <p>We bring the finest handbag collections from premium makers to ensure your satisfaction.</p>
                      </div>
                      <div className="col-md-3 mb-4">
                        <h4>We are here</h4>
                        <p>No: 58 A, East Madison Street, Baltimore, MD, USA 4508</p>
                      </div>
                      <div className="col-md-3 mb-4">
                        <h4>Contact Us</h4>
                        <p>0000 123 456789</p>
                        <p>info@example.com</p>
                      </div>
                      <div className="col-md-3">
                        <h4>Get us on Social</h4>
                        <div className="d-flex gap-3 fs-4 mt-2">
                          <FaFacebook />
                          <FaYoutube />
                          <FaInstagram />
                          <FaTwitter />
                        </div>
                      </div>
                    </div>
                  </div>
    </div>
  );
}

export default Collection;

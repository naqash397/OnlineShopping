import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import bag from './assets/bag.webp';
import Navbar from './componet/Navber';
import bage3 from './assets/bage3.webp';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import bage4 from './assets/bage4.webp'
import bage5 from './assets/bage5.webp'
import bage6 from './assets/bage6.webp'
function Purchase() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarImage, setSidebarImage] = useState(null);
  const [sidebarText, setSidebarText] = useState('Golden Buckle Handbag');
  const [sidebarPrice, setSidebarPrice] = useState(406);
  const [sidebarThumbnails, setSidebarThumbnails] = useState([bage3, bage4, bage5]);
  const [quantity, setQuantity] = useState(1);
  const [count, setCount] = useState(1);
  const [active, setActive] = useState(null);
  const [hoverDirection, setHoverDirection] = useState('');

  const images = [bage3, bage4, bage5, bage6];

  const handleClick = (index) => {
    setActive(active === index ? null : index);
  };

  const handleIncrease = () => setCount(count + 1);
  const handleDecrease = () => count > 1 && setCount(count - 1);

  const increment = () => {
    setQuantity((prev) => {
      const newQty = prev + 1;
      if (sidebarThumbnails.length) {
        setSidebarImage(sidebarThumbnails[(newQty - 1) % sidebarThumbnails.length]);
      }
      return newQty;
    });
  };

  const decrement = () => {
    setQuantity((prev) => {
      if (prev > 1) {
        setSidebarImage(sidebarThumbnails[(prev - 2) % sidebarThumbnails.length]);
        return prev - 1;
      }
      return 1;
    });
  };

  const handleShowDetails = (img) => {
    setSidebarImage(img);
    setSidebarText('Golden Buckle Handbag');
    setSidebarPrice(406);
    setSidebarThumbnails([bage3, bage4, bage5]);
    setQuantity(1);
    setShowSidebar(true);
  };

  const handleCloseSidebar = () => {
    setShowSidebar(false);
  };

  const handleMouseEnter = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const xMid = width / 2;
    const yMid = height / 2;
    setHoverDirection(Math.abs(x - xMid) > Math.abs(y - yMid) ? (x < xMid ? 'hover-left' : 'hover-right') : (y < yMid ? 'hover-top' : 'hover-bottom'));
  };

  const handleMouseLeave = () => setHoverDirection('');

  const buttonParagraphs = [
    `Button 1 content: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed suscipit nunc. Morbi egestas, velit in luctus scelerisque, turpis turpis tincidunt mi, nec vulputate magna magna id turpis. Curabitur convallis dolor nec metus eleifend, ut gravida turpis laoreet. Fusce vitae suscipit tortor, vitae imperdiet eros. Cras feugiat, ipsum sit amet bibendum tincidunt, neque risus congue turpis, eget lacinia metus eros sed nunc. In sed cursus arcu. Pellentesque pretium, orci ut posuere fermentum, neque eros congue odio, a semper risus sapien id diam. Sed efficitur ornare lacus. Aenean tincidunt id purus at tincidunt. Vestibulum non justo justo. Donec laoreet leo non velit sodales laoreet.`,
    `Button 2 content: Vivamus dapibus bibendum diam, a luctus augue ullamcorper sed. Cras eu facilisis ipsum. Aenean vel justo eget nulla consectetur malesuada at ut risus. Duis finibus a sapien et pulvinar. Nam dapibus congue vestibulum. Integer laoreet erat ac massa malesuada, eget facilisis sapien efficitur. Sed quis felis augue. Mauris dapibus tristique ipsum, ut mattis elit gravida ac. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Quisque gravida nulla vitae nisi fermentum dignissim. Curabitur et feugiat elit. Proin vestibulum metus at justo posuere, eget dapibus neque vulputate.`,
    `Button 3 content: Integer nec fermentum turpis. Duis rhoncus posuere velit, nec lobortis elit fermentum a. Sed nec libero sed orci luctus rhoncus vitae in eros. Nam faucibus, arcu ut sollicitudin dictum, nulla est tincidunt erat, a finibus libero ligula a augue. Suspendisse vestibulum, magna vel bibendum sagittis, velit justo egestas nulla, id hendrerit metus lectus nec nisi. Praesent dignissim nisi nec mi viverra malesuada. Nulla eu rhoncus sem. Integer lacinia sapien nec justo luctus, non condimentum justo scelerisque. Donec vel feugiat risus. Aliquam erat volutpat. Curabitur mattis velit ut pulvinar gravida. Aenean convallis vel justo id lacinia.`,
  ];

  return (
    <div>
      <Navbar />

      {/* Header */}
      <div className="four text-white">
        <h1 style={{ fontSize: '40px',paddingTop:"70px" }}>Product</h1>
        <p><Link to="/" className="text-white text-decoration-none">All</Link> &nbsp;/ Home</p>
      </div>

      {/* Product Info */}
      <div className="container my-5">
        <div className="row">
          {/* Image */}
          <div className={`col-md-6 image-container ${hoverDirection}`} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <img src={bage6} alt="Golden Buckle Handbag" className="img-fluid" />
          </div>

          {/* Description */}
          <div className="col-md-6">
            <h1>Golden Buckle Handbag</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
            <h6 className="mt-3">Price: <span className="ms-2">Rs. 406.00</span></h6>

            <h6 className="mt-4">Material</h6>
            <div className="d-flex gap-2 flex-wrap">
              {['Leather', 'Cotton', 'Canvas', 'Denim', 'Suede'].map((mat, i) => (
                <button key={i} className="btn btn-outline-dark">{mat}</button>
              ))}
            </div>

            <h6 className="mt-4">Color</h6>
            <div className="d-flex gap-3">
              {['red', 'green', 'blue', 'gold'].map((clr, i) => (
                <input key={i} className="form-check-input" type="radio" name="colorOptions" style={{ border: `2px solid ${clr}`, backgroundColor: clr, width: '20px', height: '20px' }} />
              ))}
            </div>

            <h6 className="mt-4">Size</h6>
            <div className="d-flex gap-2 flex-wrap">
              {['S', 'M', 'L', 'XL', 'XXL'].map((sz, i) => (
                <button key={i} className="btn btn-outline-dark">{sz}</button>
              ))}
            </div>

            <h6 className="mt-4">Vendor: <span className="fw-normal">Elene</span></h6>

            <div className="d-flex align-items-center gap-3 mt-4">
              <button className="btn btn-outline-danger" onClick={handleDecrease}>-</button>
              <span className="fw-bold">{count}</span>
              <button className="btn btn-outline-success" onClick={handleIncrease}>+</button>
            </div>

            <div className="d-flex gap-3 mt-4">
              <button className="btn btn-primary" onClick={() => handleShowDetails(bage6)}>Add to Cart</button>
              <Link to="/wishlist" className="btn btn-outline-danger">Wishlist</Link>
            </div>
          </div>
        </div>
      </div>

      {/* More Info Buttons */}
      <div className="container my-5">
        <h3 className="mb-4">More Info</h3>
        <div className="row justify-content-center mb-3">
          {[1, 2, 3].map((btn, index) => (
            <div key={index} className="col-md-2 text-center">
              <button onClick={() => handleClick(index)} className="btn btn-primary w-100">Button {btn}</button>
            </div>
          ))}
        </div>

        {active !== null && (
          <div className="row">
            <div className="col-12">
              <p className="text-dark"><strong>Details for Button {active + 1}:</strong><br /><br />{buttonParagraphs[active]}</p>
            </div>
          </div>
        )}
      </div>

      {/* Product Cards */}
      <div className="container mt-5">
        <div className="row">
          {images.map((img, index) => (
            <div className="col-12 col-sm-6 col-md-3 mb-4" key={index}>
              <div className="card hover-card position-relative overflow-hidden">
                <img src={img} alt={`Item ${index + 1}`} className="card-img-top" style={{ height: '250px', objectFit: 'cover' }} />
                <div className="overlay d-flex flex-column align-items-center justify-content-center position-absolute top-0 start-0 w-100 h-100">
                  <div className="bg-dark bg-opacity-50 w-100 h-100 position-absolute top-0 start-0"></div>
                  <div className="position-relative z-2 d-flex flex-column align-items-center">
                    <button className="btn btn-primary mb-2" onClick={() => handleShowDetails(img)}>Card</button>
                    <Link to="/wishlist" className="btn btn-outline-danger">Wishlist</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      {showSidebar && (
        <div className="position-fixed top-0 end-0 h-100 bg-white shadow p-3" style={{ width: '300px', zIndex: 1050 }}>
          <button className="btn-close ms-auto mb-2" onClick={handleCloseSidebar}></button>
          {sidebarImage && <img src={sidebarImage} alt="Sidebar" className="img-fluid mb-3 rounded" />}
          <p>{sidebarText}</p>
          <h5 className="text-primary mb-3">Rs. {(sidebarPrice * quantity).toFixed(2)}</h5>
          <div className="d-flex justify-content-between mb-3">
            {sidebarThumbnails.map((thumb, idx) => (
              <img key={idx} src={thumb} alt={`Thumb ${idx}`} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #ddd' }} />
            ))}
          </div>
          <div className="d-flex align-items-center justify-content-center mb-3">
            <button className="btn btn-outline-secondary" onClick={decrement}>-</button>
            <span className="mx-3 fs-5">{quantity}</span>
            <button className="btn btn-outline-secondary" onClick={increment}>+</button>
          </div>
        </div>
      )}
       {/* Footer */}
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

export default Purchase;

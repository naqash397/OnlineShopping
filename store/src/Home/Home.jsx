import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import bag from '../assets/bag.webp'
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import Viewall from '../Viewall';
import Navbar from '../componet/Navber';
import Wishlist from '../Wishlist';
import bage1 from '../assets/bage1.webp';
import bag2 from '../assets/bag2.webp';
import bage3 from '../assets/bage3.webp';
import bage4 from '../assets/bage4.webp';
import bage5 from '../assets/bage5.webp';
import bage6 from '../assets/bage6.webp';
import bage10 from '../assets/bage10.webp';
import bage11 from '../assets/bage11.webp';  
import bage12 from '../assets/bage12.webp';
import bage13 from '../assets/bage13.webp';
import bage14 from '../assets/bage14.webp';  
import bage15 from '../assets/bage15.avif';
import bage16 from '../assets/bage16.avif';
import bage17 from '../assets/bage17.avif';
import bage18 from '../assets/bage18.avif';
import bage19 from '../assets/bage19.avif';
import bage21 from '../assets/bage21.webp';
import bage20 from '../assets/bage20.webp';
import bage22 from '../assets/bage22.webp';
import bage23 from '../assets/bage23.avif';
import bage24 from '../assets/bage24.avif';
import bage25 from '../assets/bage25.avif';
import bage26 from '../assets/bage26.webp';
import bage27 from '../assets/bage27.webp';
import bage28 from '../assets/bage28.webp';
import bage29 from '../assets/bage29.webp';
import bage30 from '../assets/bage30.webp';
import bage31 from '../assets/bage31.webp';
import bage32 from '../assets/bage32.avif';
import bage33 from '../assets/bage33.avif';
import bage34 from '../assets/bage34.avif';
import bage35 from '../assets/bage35.avif';
function Home() {


const getImages = [
  {
    imageUrl: bage32, // Corrected: Directly reference the imported variable
    imageName: 'Image One.jpg',
  },
  {
    imageUrl: bage33, // Corrected: Directly reference the imported variable
    imageName: 'Image Two.jpg',
  },
  {
    imageUrl: bage34, // Corrected: Directly reference the imported variable
    imageName: 'Image Three.jpg',
  },
  {
    imageUrl: bage35, // Corrected: Directly reference the imported variable
    imageName: 'Image Four.jpg',
  },
];
  

  const imageo = [bage27, bage28, bage29, bage30, bage31];

  const slides = [
    {
      img: bage23,
      text: 'Experience the elegance of finely crafted handbags made from premium materials.',
    },
    {
      img: bage24,
      text: 'Designed by skilled artisans, each piece blends style, durability, and sophistication.',
    },
    {
      img: bage25,
      text: 'Whether for everyday use or special occasions, our bags reflect your personality.',
    },
  ];
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarImage, setSidebarImage] = useState(null);
  const [sidebarText, setSidebarText] = useState('');
  const [sidebarPrice, setSidebarPrice] = useState(0);
  const [sidebarThumbnails, setSidebarThumbnails] = useState([]);
  const [quantity, setQuantity] = useState(1);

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

  const images = [bage3, bage4, bage5, bage6];

  return (
    <div>
      <Navbar />

      {/* Top Section */}
      <div className="container-fluid two py-5">
  <div className="row">
    <div className="col-12 col-md-6 d-flex flex-column justify-content-center align-items-center">
      <img
        src={bag2}
        alt="Small"
        className="img-fluid"
        style={{ width: '80%', maxWidth: '300px', objectFit: 'cover' }}
      />
      <h1 className="three mt-3">Wally Slim Leather Bags</h1>
      <h2 className="three mt-3">$124.99</h2>
    </div>
    <div className="col-12 col-md-6 d-flex justify-content-center align-items-center">
      <img
        src={bage1}
        alt="Big"
        className="img-fluid"
        style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
      />
    </div>
  </div>
</div>


      {/* Exclusive Section */}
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
    {/* Close Button */}
    <button
      className="btn-close ms-auto mb-2"
      onClick={handleCloseSidebar}
      aria-label="Close Sidebar"
    ></button>

    {/* Sidebar Image */}
    {sidebarImage && (
      <img
        src={sidebarImage}
        alt="Sidebar Visual"
        className="img-fluid mb-3 rounded"
      />
    )}

    {/* Sidebar Text */}
    <p>{sidebarText}</p>

    {/* Dynamic Price */}
    <h5 className="text-primary mb-3">
      ${Number(sidebarPrice * quantity).toFixed(2)}
    </h5>

    {/* Thumbnails */}
    <div className="d-flex justify-content-between mb-3">
      {sidebarThumbnails.map((thumb, idx) => (
        <img
          key={idx}
          src={thumb}
          alt={`Thumbnail ${idx + 1}`}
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
      <button
        className="btn btn-outline-secondary"
        onClick={decrement}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="mx-3 fs-5">{quantity}</span>
      <button
        className="btn btn-outline-secondary"
        onClick={increment}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  </div>
)}

      </div>
      <div>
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

            {/* Dynamic Price */}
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
              <button className="btn btn-outline-secondary" onClick={decrement}>
                -
              </button>
              <span className="mx-3 fs-5">{quantity}</span>
              <button className="btn btn-outline-secondary" onClick={increment}>
                +
              </button>
            </div>
          </div>
        )}
      </div>
      </div>
      <div className='container'>
<div className='row'>
<div className='col-12' style={{textAlign:"center"}}>
  <Link to="/Viewall" className="btn btn-outline-danger">
  View all product
</Link>
</div>
</div>
      </div>
      <div className="container my-5">
  <div className="row align-items-center">
    {/* Left Side - Image */}
    <div className="col-12 col-md-6 mb-4 mb-md-0">
      <img
        src={bage10} // Replace with your image
        alt="Handcrafted Bag"
        className="img-fluid rounded"
      />
    </div>

    {/* Right Side - Heading + Image */}
    <div className="col-12 col-md-6 d-flex flex-column justify-content-between" style={{ height: '100%' }}>
      {/* Top Text */}
      <h1 className="mb-4 text-center text-md-start">
        Style in handcrafts, made by professionals for you
      </h1>

      {/* Bottom Image */}
      <img
        src={bage11} // Replace with your image
        alt="Crafted Detail"
        className="img-fluid rounded mt-auto"
      />
      <p>Finest leather women's stylish and imported handbag from the best Baggo Leather Company.</p>
    </div>
  </div>
</div>



<div className="container my-5">
  {/* Top Row: Heading + Paragraph */}
  <div className="row align-items-start mb-4">
    <div className="col-12 col-md-6">
      <h1 className="fw-bold">
     Choose your style
      </h1>
    </div>
    <div className="col-12 col-md-6">
      <p>
        Discover our exclusive handcrafted collection designed with precision and love.
       
      </p>
    </div>
  </div>

  {/* Bottom Row: Three Images */}
  <div className="row">
<div className="col-12 col-md-4 mb-3">
  <div className="hover-image">
    <img src={bage12} alt="Bag 1" className="img-fluid rounded" />
  </div>
</div>
<div className="col-12 col-md-4 mb-3">
  <div className="hover-image">
    <img src={bage13} alt="Bag 2" className="img-fluid rounded" />
  </div>
</div>
<div className="col-12 col-md-4 mb-3">
  <div className="hover-image">
    <img src={bage14} alt="Bag 3" className="img-fluid rounded" />
  </div>
</div>

  </div>
</div>



<div className="container my-5">
  <div className="row align-items-center">
    {/* Left Column with Heading */}
    <div className="col-12 col-md-6 mb-4 mb-md-0">
      <h2 className="fw-bold text-dark">
        A Quality Hand Bag Baggo Providers
      </h2>
    </div>

    {/* Right Column with Paragraph */}
    <div className="col-12 col-md-6">
      <p className="text-muted">
        Sit amet volutpat consequat mauris nunc congue nisi vitae suscipit. At auctor urna nunc id cursus metus. 
        Purus sit amet luctus venenatis lectus magna. Rhoncus aenean vel elit scelerisque mauris.
        <br /><br />
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
    </div>
  </div>
</div>



<div className="container my-5">
  <div className="row justify-content-center text-center">
    {[
      { img: bage15, label: "Quality Materials" },
      { img: bage16, label: "Best Design" },
      { img: bage17, label: "Finest Leather" },
      { img: bage18, label: "Long Stitchline" },
      { img: bage19, label: "Premium Finish" }
    ].map((item, index) => (
      <div className="col-6 col-sm-4 col-md-2 d-flex flex-column align-items-center mb-4 ten" key={index}>
        <div className="img-wrapper position-relative">
          <img
            src={item.img}
            alt={item.label}
            className="rounded img-fluid"
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />
          <div className="overlay"></div>
        </div>
        <small className="mt-2 text-label text-muted">{item.label}</small>
      </div>
    ))}
  </div>
</div>
 

<div className="container my-5">
  <div className="row">
    {/* Left side: col-6 with image and content */}
    <div className="col-md-6 eleven d-flex align-items-center p-3 rounded">
      <img
        src={bage22} // Replace with your actual image
        alt="Main Bag"
        className="img-fluid rounded me-3"
        style={{ width: "50%" }}
      />
      <div className="d-flex flex-column justify-content-center text-start">
        <h4 className="mb-2">A Premium Handbag</h4>
        <p className="text-muted mb-3">
          Discover our handcrafted leather bags made with precision and style.
        </p>
        <button className="btn btn-light">Explore More</button>
      </div>
    </div>

    {/* Right side cards */}
    <div className="col-md-3 eleven text-center p-3 rounded mt-3 mt-md-0">
      <img
        src={bage20}
        alt="Side Bag 1"
        className="img-fluid rounded mb-2"
      />
      <h6>Elegant Design</h6>
      <button className="btn btn-outline-light btn-sm">Shop Now</button>
    </div>

    <div className="col-md-3 eleven text-center p-3 rounded mt-3 mt-md-0">
      <img
        src={bage21}
        alt="Side Bag 2"
        className="img-fluid rounded mb-2"
      />
      <h6>Classic Finish</h6>
      <button className="btn btn-outline-light btn-sm">Shop Now</button>
    </div>
  </div>
</div>

<div className="container d-flex justify-content-center">
  <div id="bagSlider" className="carousel slide w-100" style={{ maxWidth: '60%' }} data-bs-ride="carousel">
    
    <div className="carousel-inner">
      {slides.map((slide, index) => (
        <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
          <div className="d-flex flex-column align-items-center justify-content-center text-center py-5">
            <img
              src={slide.img}
              alt={`Slide ${index + 1}`}
              className="rounded-circle mb-4"
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
            <p className="px-3 text-muted">{slide.text}</p>
          </div>
        </div>
      ))}
    </div>

    {/* Controls */}
    <button
      className="carousel-control-prev"
      type="button"
      data-bs-target="#bagSlider"
      data-bs-slide="prev"
    >
      <span className="carousel-control-prev-icon" aria-hidden="true" />
      <span className="visually-hidden">Previous</span>
    </button>
    <button
      className="carousel-control-next"
      type="button"
      data-bs-target="#bagSlider"
      data-bs-slide="next"
    >
      <span className="carousel-control-next-icon" aria-hidden="true" />
      <span className="visually-hidden">Next</span>
    </button>
  </div>
</div>



  <div className="container my-5">
      <div className="row align-items-center">
        {/* Left Column - Image */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src={bage26}
            alt="Example"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Right Column - Heading, Paragraph, and Video */}
        <div className="col-md-6">
          <h2 className="mb-3">Welcome to Our Service</h2>
          <p className="mb-4">
            Discover our platform through this short video. We provide excellent solutions to help you achieve your goals.
          </p>
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Intro Video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>



    <div>
      <h1 style={{textAlign:'center'}}>Subscribe to Newsletter</h1>
    </div>


      <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6" style={{ maxWidth: '60%' }}>
          <div className="row">
            {/* Email input */}
            <div className="col-8">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />
            </div>

            {/* Small Subscribe button */}
            <div className="col-4">
              <button className="btn btn-primary btn-sm w-100">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>


  <div className="container my-4">
  <div
    id="imageSlider"
    className="carousel slide"
    data-bs-ride="carousel"
    data-bs-interval="3000" // <-- This should not be a comment in JSX!
  >
    <div className="carousel-inner">
      {imageo
        .reduce((groups, _, i) => {
          if (i % 5 === 0) groups.push(imageo.slice(i, i + 5));
          return groups;
        }, [])
        .map((group, groupIndex) => (
          <div
            key={groupIndex}
            className={`carousel-item ${groupIndex === 0 ? 'active' : ''}`}
          >
            <div className="d-flex justify-content-between">
              {group.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Slide ${groupIndex * 5 + index + 1}`}
                  className="d-block"
                  style={{ width: '18%' }}
                />
              ))}
            </div>
          </div>
        ))}
    </div>

    {/* Optional: Carousel controls */}
    <button
      className="carousel-control-prev"
      type="button"
      data-bs-target="#imageSlider"
      data-bs-slide="prev"
    >
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Previous</span>
    </button>
    <button
      className="carousel-control-next"
      type="button"
      data-bs-target="#imageSlider"
      data-bs-slide="next"
    >
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Next</span>
    </button>
  </div>
</div>
 <div className='conatiner mt-5'>

   <div style={{ 
  display: 'flex', 
  flexWrap: 'wrap', 
  justifyContent: 'center',
  gap: '20px' 
}}>
  {getImages.map((img, index) => (
    <div 
      key={index} 
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        border: '1px solid #ccc', 
        padding: '10px', 
        borderRadius: '8px', 
        minWidth: '200px'
      }}
    >
      <img 
        src={img.imageUrl} 
        alt={`Image ${index}`} 
        style={{ width: '100px', height: 'auto', marginRight: '10px', borderRadius: '4px' }} 
      />
      <span style={{ fontSize: '14px', fontWeight: '500' }}>
        {img.imageName || `Image ${index + 1}`}
      </span>
    </div>
  ))}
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

export default Home;

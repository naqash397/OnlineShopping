import React from 'react';
import Navbar from './componet/Navber';
import Counter from './Counter';

import bage1 from '../src/assets/woman.webp';
import bage2 from '../src/assets/woman7.webp';
import bage3 from '../src/assets/woman8.webp';
import bage4 from '../src/assets/woman9.webp';
import bag from '../src/assets/bag.webp'
import woman10 from '../src/assets/woman10.webp';
import woman11 from '../src/assets/woman11.webp';
import woman12 from '../src/assets/woman12.webp';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import one from '../src/assets/one.avif';
import two from '../src/assets/two.avif';
import three from '../src/assets/three.avif';
import four from '../src/assets/four.avif';
import five from '../src/assets/five.webp';
import six from '../src/assets/six.avif';
import seven from '../src/assets/seven.jpeg';

import bage27 from '../src/assets/bage27.webp';
import bage28 from '../src/assets/bage28.webp';
import bage29 from '../src/assets/bage29.webp';
import bage30 from '../src/assets/bage30.webp';
import bage31 from '../src/assets/bage31.webp';
import bage32 from '../src/assets/bage32.avif';
import bage33 from '../src/assets/bage33.avif';
import bage34 from '../src/assets/bage34.avif';
import bage35 from '../src/assets/bage35.avif';

function Service() {
  const imageo = [bage27, bage28, bage29, bage30, bage31];

  const getImages = [
    { imageUrl: bage32, imageName: 'Image One.jpg' },
    { imageUrl: bage33, imageName: 'Image Two.jpg' },
    { imageUrl: bage34, imageName: 'Image Three.jpg' },
    { imageUrl: bage35, imageName: 'Image Four.jpg' },
  ];

  const sixImages = [
    { src: one, name: 'Hobo Bags' },
    { src: two, name: 'Crossbody' },
    { src: three, name: 'Shopper' },
    { src: four, name: 'Quilted Bags' },
    { src: five, name: 'Clutch Bags' },
    { src: six, name: 'Backpacks' },
  ];

  const bagImages = [bage1, bage2, bage3, bage4];
  const groupedImages = [];

  for (let i = 0; i < bagImages.length; i += 3) {
    groupedImages.push(bagImages.slice(i, i + 3));
  }

  return (
    <div>
      <Navbar />

      {/* Page Title */}
      <div className="text-white text-center py-5 two">
        <h1 style={{ fontSize: '40px', paddingTop: '70px' }}>Service</h1>
      </div>

      {/* Lookbook */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-12 col-md-6">
            <h1 style={{ color: 'rgb(15, 8, 102)' }}>Lookbook for you</h1>
          </div>
          <div className="col-12 col-md-6">
            <p>
              Elementum facilisis leo vel fringilla est ullamcorper eget nulla. Gravida neque convallis a cras. Curabitur gravida arcu ac tor.
            </p>
          </div>
        </div>
      </div>

      {/* Carousel 1 */}
      <div className="container my-5">
        <div id="bagCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {groupedImages.map((group, index) => (
              <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
                <div className="row">
                  {group.map((img, i) => (
                    <div className="col-12 col-md-4" key={i}>
                      <img src={img} alt={`Bag ${i + 1}`} className="img-fluid web" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#bagCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#bagCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      {/* Service Row */}
      <div className="service-row d-flex align-items-center justify-content-between px-4 py-5">
        <div className="service-image">
          <img src={woman10} alt="Left" className="img-fluid rounded shadow" />
        </div>
        <div className="service-text text-center px-3">
          <h1>Center Text Title</h1>
          <p>This is your center text content. Customize it as needed.</p>
        </div>
        <div className="service-image">
          <img src={woman11} alt="Right" className="img-fluid rounded shadow" />
        </div>
      </div>

      {/* Text + Image */}
      <div className="center-image-row d-flex align-items-center justify-content-between px-4 py-5 flex-wrap">
        <div className="center-content col-md-6">
          <h1>All type of handbags</h1>
          <p>
            The best bag with enhances your style naturally and create the best aura around you with confidence. Getting ready for an occasion or a special event.
          </p>
        </div>
        <div className="right-image col-md-6 text-center">
          <img src={woman12} alt="Right" className="img-fluid rounded shadow" />
        </div>
      </div>

      {/* Six Categories */}
      <div>
        <h1 className="text-center my-4">Wide Range of Handbags</h1>
        <div className="six-image-row d-flex flex-wrap justify-content-center gap-4 px-4 pb-5">
          {sixImages.map((item, index) => (
            <div className="image-item text-center" key={index} style={{ width: '150px' }}>
              <img src={item.src} alt={item.name} className="img-fluid rounded shadow" />
              <p className="mt-2">{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Left Title + Right Content */}
      <div className="container ninten">
        <div className="left-right-wrapper d-flex justify-content-between align-items-center">
          <div className="left-side">
            <h1>Left Title</h1>
          </div>
          <div className="right-side">
            <h2>Right Heading</h2>
            <p>This is a description paragraph explaining the content or section. You can add more lines as needed.</p>
            <button className="btn btn-outline-primary">Learn More</button>
          </div>
        </div>
      </div>

      {/* Counters + Featured Image */}
      <div className="container my-5">
        <div className="row-layout d-flex justify-content-between align-items-center flex-wrap">
          <div className="left-column">
            <Counter end={5330} label="Users Reached" />
            <Counter end={4330} label="Happy Customers" />
            <Counter end={330} label="Daily Orders" />
          </div>
          <div className="right-column text-center">
            <img src={seven} alt="Product" className="img-fluid product-image" />
            <p className="product-label">Featured Handbag</p>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="container my-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="row">
              <div className="col-8">
                <input type="email" className="form-control" placeholder="Enter your email" />
              </div>
              <div className="col-4">
                <button className="btn btn-primary btn-sm w-100">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Image Carousel */}
      <div className="container my-4">
        <div id="imageSlider" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
          <div className="carousel-inner">
            {[...Array(Math.ceil(imageo.length / 5))].map((_, groupIndex) => {
              const group = imageo.slice(groupIndex * 5, groupIndex * 5 + 5);
              return (
                <div className={`carousel-item ${groupIndex === 0 ? 'active' : ''}`} key={groupIndex}>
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
              );
            })}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#imageSlider" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#imageSlider" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      {/* Image List at Bottom */}
      <div className="container mt-5">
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
      <div>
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
    </div>
  );
}

export default Service;

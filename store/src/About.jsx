import React from 'react';
import Navbar from './componet/Navber';
import Woman1 from '../src/assets/woman1.webp';
import Woman2 from '../src/assets/woman2.webp';
import Woman3 from '../src/assets/woman3.webp';
import img1 from '../src/assets/woman4.webp';
import img2 from '../src/assets/woman5.webp';
import img3 from '../src/assets/woman6.webp';
import bage23 from '../src/assets/bage23.avif';
import bage24 from '../src/assets/bage24.avif';
import bage25 from '../src/assets/bage25.avif';
import bage27 from '../src/assets/bage27.webp';
import bage28 from '../src/assets/bage28.webp';
import bage29 from '../src/assets/bage29.webp';
import bage30 from '../src/assets/bage30.webp';
import bage31 from '../src/assets/bage31.webp';
import one from '../src/assets/one.mp3';
import bag from '../src/assets/bag.webp'
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';


function About() {
  const images = [img1, img2, img3];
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
  const imageo = [bage27, bage28, bage29, bage30, bage31];

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Page Title */}
      <div className="text-white text-center py-5 two">
        <h1 style={{ fontSize: '40px' }}>About</h1>
      </div>

      {/* Centered Paragraph Section */}
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
        <div style={{ width: '50%', textAlign: 'center' }}>
          <h1>A handbag is a Women’s secret, its personal</h1>
          <p>
            Malesuada fames ac turpis egestas integer eget. Adipiscing vitae proin sagittis nisl.
            Feugiat in ante metus dictum at. Tristique magna sit amet purus gravida quis blandit.
            Elit ullamcorper dignissim cras tincidunt lobortis feugiat. Sem integer vitae justo eget magna.
            Non tellus orci ac auctor augue. Condimentum vitae sapien pellentesque habitant morbi.
          </p>
        </div>
      </div>

      {/* Three Images Section */}
      <div className="container my-5">
        <div className="row">
          <div className="col-12 col-md-4 mb-4">
            <img src={Woman1} alt="Woman 1" className="img-fluid" />
          </div>
          <div className="col-12 col-md-4 mb-4 mt-md-5">
            <img src={Woman2} alt="Woman 2" className="img-fluid" />
          </div>
          <div className="col-12 col-md-4 mb-4" style={{ marginBottom: '70px' }}>
            <img src={Woman3} alt="Woman 3" className="img-fluid" />
          </div>
        </div>
      </div>

      {/* Bootstrap Carousel */}
      <div className="container d-flex justify-content-center mb-5">
        <div
          id="bagSlider"
          className="carousel slide w-100"
          style={{ maxWidth: '60%' }}
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {slides.map((slide, index) => (
              <div
                className={`carousel-item ${index === 0 ? 'active' : ''}`}
                key={index}
              >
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

          {/* Carousel Controls */}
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

      {/* Background Image Section with Audio */}
      <div className="container-fluid eighteen text-center text-white d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div>
          <audio controls>
            <source src={one} type="audio/mp3" />
            Your browser does not support the audio element.
          </audio>
        </div>
      </div>

      {/* Final Section with Heading and Paragraph */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-12 col-md-6">
            <h1 style={{ color: 'rgb(15, 8, 102)' }}>People behind success
</h1>
          </div>
          <div className="col-12 col-md-6">
            <p>
           Nisl rhoncus mattis rhoncus urna neque viverra justo. Eu mi bibendum neque egestas congue quisque. Diam vulputate ut pharetra sit amet aliquam id.

            </p>
          </div>
        </div>
      </div>
      <div>

         <div className="image-grid-container">
      {images.map((img, index) => (
        <div className="image-box" key={index}>
          <img src={img} alt={`img-${index}`} className="hover-image" />
          <div className="overlay">
            <div className="icons">
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-whatsapp"></i>
              <i className="fab fa-twitter"></i>
            </div>
          </div>
        </div>
      ))}
    </div>
      </div>

      <div>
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
      </div>
      <div>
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

export default About;

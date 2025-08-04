import React from 'react';
import Navbar from './componet/Navber';
import { Link } from 'react-router-dom';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import bag from '../src/assets/bag.webp'
import Woman from '../src/assets/woman.webp';
import Woman13 from '../src/assets/woman13.webp';
import Woman14 from '../src/assets/woman14.webp';
import Woman15 from '../src/assets/woman15.webp';
import Woman16 from '../src/assets/woman16.webp';
import Woman17 from '../src/assets/woman17.webp';

const sidebarItems = [
  { img: Woman, text: 'Sidebar Item 1' },
  { img: Woman14, text: 'Sidebar Item 2' },
  { img: Woman16, text: 'Sidebar Item 3' },
];

const galleryItems = [
  { img: Woman, title: 'Essential product for women', desc: 'Ratues cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa...' },
  { img: Woman13, title: 'Trendy range of handbags', desc: 'Watues cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa...' },
  { img: Woman14, title: 'Latest branded bags for women', desc: 'Catues cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa...' },
  { img: Woman15, title: 'Variety of women handbags', desc: 'Patues cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa...' },
  { img: Woman17, title: 'Leather handbags latest design', desc: 'Satues cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa...' },
  { img: Woman16, title: 'Ethnic embroidered handbags', desc: 'Aatues cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa...' },
];

function Blog() {
  return (
    <div>
      <Navbar />

      {/* Header Section */}
      <div className="four" style={{ padding: '40px' }}>
        <h1 style={{ color: 'white', padding: '70px', fontSize: '40px' }}>News</h1>
        <p style={{ color: 'white' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link> &nbsp;/ Blog
        </p>
      </div>

      {/* Main Content */}
      <div className="gallery-container" style={{ display: 'flex', padding: '20px' }}>
        {/* Sidebar */}
        <div className="sidebar" style={{ width: '25%', paddingRight: '20px' }}>
          {sidebarItems.map((item, index) => (
            <div key={index} className="sidebar-item" style={{ marginBottom: '20px' }}>
              <img src={item.img} alt={`Sidebar ${index}`} style={{ width: '100%' }} />
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        {/* Gallery Cards */}
        <div className="main-content" style={{ width: '75%', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-card" style={{ background: '#f0f0f0', padding: '10px', borderRadius: '8px' }}>
              <img src={item.img} alt={item.title} style={{ width: '100%', borderRadius: '8px' }} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button style={{ padding: '8px 12px', marginTop: '10px' }}>Learn More</button>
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

export default Blog;

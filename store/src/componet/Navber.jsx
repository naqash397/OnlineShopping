import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoManSharp } from 'react-icons/io5';
import bag from '../assets/bag.webp';
import woman from '../assets/woman.webp';

function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => {
    setOpen(prev => !prev);
  };

  const catalogueLinks = [
    { label: 'Crimson Hang Bag', link: '/Crimson' },
    { label: 'Crista leather bag', link: '/Crista' },
    { label: 'Dual Sling bag', link: '/Dual' },
    { label: 'Kraimson Hand bag', link: '/Kraimson' },
    { label: 'Accessories', link: '/Accessories' },
    { label: 'Green croses mini', link: '/Green' },
    { label: 'Jensiea Linner bag', link: '/Jensiea' },
    { label: 'Staical bag', link: '/Staical' },
    { label: 'Printed hand bag', link: '/Printed' },
    { label: 'Londan bag', link: '/Londan' },
    { label: 'Croos hand bag', link: '/Croos' },
    { label: 'Down sting bag', link: '/Down' },
    { label: 'Geometric bag', link: '/Geometric' },
    { label: 'Solid toto bag', link: '/Solid' },
    { label: 'Moon sholder bag', link: '/Moon' },
    { label: 'Weilt belt bag', link: '/Weilt' },
  ];

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-dark fixed-top">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand" href="/">
            <img src={bag} alt="Logo" style={{ height: '40px' }} />
          </a>

          {/* Hamburger */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Items */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent" style={{ marginLeft: '300px' }}>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><a className="nav-link text-white" href="/">Home</a></li>
              <li className="nav-item" style={{ marginLeft: '50px' }}>
                <a className="nav-link text-white" data-bs-toggle="offcanvas" data-bs-target="#catalogueTopbar" role="button">Catalogue</a>
              </li>
              <li className="nav-item dropdown" style={{ marginLeft: '50px' }}>
                <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown">Pages</a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="/About">About</a></li>
                  <li><a className="dropdown-item" href="/Service">Services</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="/Faq">Faq</a></li>
                </ul>
              </li>
              <li className="nav-item" style={{ marginLeft: '50px' }}>
                <a className="nav-link text-white" href="/Blog">Blog</a>
              </li>
              <li className="nav-item" style={{ marginLeft: '50px' }}>
                <a className="nav-link text-white" href="/Contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Icon User Dropdown */}
          <div className="position-relative ms-3">
            <IoManSharp size={25} className="text-white cursor-pointer" onClick={toggleDropdown} />
            {open && (
              <div className="position-absolute end-0 mt-2 bg-white shadow rounded p-2" style={{ zIndex: 999 }}>
                <Link to="/Log" className="dropdown-item">Log in</Link>
                <Link to="/Create" className="dropdown-item">Create account</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Catalogue Offcanvas */}
      <div
        className="offcanvas offcanvas-top"
        tabIndex="-1"
        id="catalogueTopbar"
        aria-labelledby="catalogueTopbarLabel"
        style={{ height: '50vh' }}
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="catalogueTopbarLabel">Catalogue</h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>

        <div className="offcanvas-body d-flex">
          {/* Image */}
          <div style={{ flex: 1 }}>
            <img src={woman} alt="Catalogue" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
          </div>

          {/* Grid of Catalogue Links */}
          <div style={{ flex: 2, paddingLeft: '30px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px',
              height: '100%'
            }}>
              {catalogueLinks.map((item, i) => (
                <a key={i} href={item.link} className="btn btn-outline-primary d-flex align-items-center justify-content-center" style={{ height: '100%' }}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

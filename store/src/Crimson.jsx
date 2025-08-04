import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // ✅ Make sure Link is imported
import Navbar from './componet/Navber';
import bage5 from './assets/bage5.webp';
import bage6 from './assets/bage6.webp';
import bag from './assets/bag.webp';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';


const initialProducts = [
  {
    id: 1,
    name: 'Product 1',
    price: 10.0,
    image: bage5,
    options: ['Size M', 'Size L'],
  },
  {
    id: 2,
    name: 'Product 2',
    price: 20.0,
    image: bage6,
    options: ['Color Red', 'Color Blue'],
  },
];

function Crimson() {
  const [products, setProducts] = useState(initialProducts);
  const navigate = useNavigate();

  const handleRemove = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const handlePurchase = (product) => {
    navigate('/purchase', { state: product }); // ✅ Navigate with selected product
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      {/* Header */}
      <div className="four" style={{textAlign:"center"}} >
        <h1 style={{ color: 'white', fontSize: '40px',paddingTop:"470px" }}>Crimsom</h1>
        <p style={{ color: 'white' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link> &nbsp;/ Wishlist
        </p>
      </div>

      {/* Products */}
      <div className="container my-4" style={{ flex: 1 }}>
        <h2 className="mb-4">Our Products</h2>

        {products.length > 0 ? (
          <div className="d-flex flex-column gap-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="d-flex flex-column flex-md-row align-items-center justify-content-between p-3 border rounded bg-light"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                />

                <div className="flex-grow-1 ms-md-3 mt-3 mt-md-0 w-100">
                  <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{product.name}</div>
                  <div style={{ color: 'green', fontWeight: 'bold', margin: '8px 0' }}>
                    ${product.price.toFixed(2)}
                  </div>

                  <div className="d-flex flex-column flex-sm-row gap-2 align-items-start align-items-sm-center">
                    <button className="btn btn-success" onClick={() => handlePurchase(product)}>
                      Purchase
                    </button>
                    <select className="form-select w-auto">
                      {product.options.map((option, idx) => (
                        <option key={idx}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => handleRemove(product.id)}
                  style={{
                    fontSize: '22px',
                    color: 'red',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  title="Remove"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center mt-5 fs-4">No products in wishlist.</p>
        )}
      </div>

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
  )
}

export default Crimson;

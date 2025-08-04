import React from 'react';
import Navbar from './componet/Navber';
import bage3 from './assets/bage3.webp';
import bage8 from './assets/bage8.webp';
import bage9 from './assets/bage9.webp';
import bag from './assets/bag.webp'
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
function Viewall() {
  const navigateTo = (url) => {
    window.location.href = url;
  };

  return (
    <div>
      <Navbar />

      {/* Heading */}
      <div className="four text-white">
        <h1 style={{ fontSize: '40px', textAlign: 'center' }}>All Collection</h1>
      </div>

      {/* Image Grid */}
      <div className="grid-container">
        <img src={bage3} alt="Image 1" className="image col-3" />
        <img src={bage8} alt="Image 2" className="image col-3" />
        <img src={bage9} alt="Image 3" className="image col-3" />
      </div>

      {/* Buttons */}
      <div className="container">
        {/* Top Buttons (white background) */}
        <div className="button-group">
        <button className="btn hover-yellow" onClick={() => navigateTo('/Collection')}>
 Best seller
</button>

<button
  className="btn hover-yellow"
  onClick={() => navigateTo('/Collection')}
  style={{ marginLeft: '20px' }}
>
  Hot Deller
</button>

<button
  className="btn hover-yellow"
  onClick={() => navigateTo('/Collection')}
  style={{ marginLeft: '20px' }}
>
Letes ariew
</button>

        </div>

        {/* Bottom Buttons (dark blue background) */}
        <div className="button-group mt-3">
         <button
  className="hover-yellow"
  style={{ backgroundColor: 'darkblue', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px' }}
  onClick={() => navigateTo('/Collection')}
>
  Shop Now
</button>

<button
  className="hover-yellow"
  style={{ backgroundColor: 'darkblue', color: 'white',marginLeft:'20px', padding: '12px 24px', border: 'none', borderRadius: '8px' }}
  onClick={() => navigateTo('/Collection')}
>
  Shop Now
</button>

<button
  className="hover-yellow"
  style={{ backgroundColor: 'darkblue', color: 'white',marginLeft:'20px', padding: '12px 24px', border: 'none', borderRadius: '8px' }}
  onClick={() => navigateTo('/Collection')}
>
  Shop Now
</button>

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

export default Viewall;

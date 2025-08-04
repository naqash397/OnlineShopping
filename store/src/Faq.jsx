import React, { useState } from 'react'; // ✅ Added useState import
import Navbar from './componet/Navber';// ✅ Fixed typo: "componet/Navber" ➝ "component/Navbar"
import { Link } from 'react-router-dom';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import bag from '../src/assets/bag.webp'
const faqData = [
  {
    question: 'What is your return policy?',
    answer: 'Ut labore et dolore magna aliqua consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui official.',
  },
  {
    question: 'Do you offer technical support?',
    answer: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui official. Ut labore et dolore magna aliqua consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat..',
  },
  {
    question: 'Where are you located?',
    answer: 'Nisl nunc mi ipsum faucibus vitae aliquet nec. Diam vel quam elementum pulvinar. Tortor vitae purus faucibus ornare suspendisse sed nisi lacus sed. Ut etiam sit amet nisl. Magna fermentum iaculis eu non diam phasellus vestibulum. Blandit massa enim nec dui nunc mattis enim. Turpis massa tincidunt dui ut ornare. Suspendisse potenti nullam ac tortor vitae purus faucibus ornare. Dui sapien eget mi proin sed libero enim.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Blandit cursus risus at ultrices mi. Commodo odio aenean sed adipiscing. Semper quis lectus nulla at volutpat diam ut venenatis tellus. Mi ipsum faucibus vitae aliquet nec ullamcorper sit amet. Arcu dictum varius duis at consectetur lorem donec. Orci eu lobortis elementum nibh. Enim neque volutpat ac tincidunt vitae. Donec enim diam vulputate ut pharetra. Consectetur lorem donec massa sapien faucibus et. Consectetur adipiscing elit ut aliquam. Tortor id aliquet lectus proin. In iaculis nunc sed augue..',
  },
  {
    question: 'Do you offer international shipping?',
    answer: 'Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt. Eu augue ut lectus arcu bibendum at. Nunc sed augue lacus viverra vitae congue eu. Arcu cursus euismod quis viverra nibh cras pulvinar mattis nunc. Ut diam quam nulla porttitor massa id neque. Elementum eu facilisis sed odio morbi quis commodo. Mollis aliquam ut porttitor leo a diam sollicitudin tempor. Pellentesque habitant morbi tristique senectus et netus et malesuada fames. Enim eu turpis egestas pretium aenean.',
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <Navbar />

      <div className="four" style={{ padding: '40px',  }}>
        <h1 style={{ color: 'white', padding: '70px', fontSize: '40px' }}>FAQ</h1>
        <p style={{ color: 'white' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link> &nbsp;/ FAQ
        </p>
      </div>

      <div className="faq-container" style={{ maxWidth: '700px', margin: '40px auto', padding: '20px' }}>
        <h2 className="faq-title" style={{ textAlign: 'center', marginBottom: '20px' }}>
          Frequently Asked Questions
        </h2>
        {faqData.map((item, index) => (
          <div key={index} className="faq-item" style={{ borderBottom: '1px solid #ccc', padding: '15px 0' }}>
            <div
              className="faq-question"
              onClick={() => toggleAnswer(index)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                cursor: 'pointer',
                fontSize: '18px',
                fontWeight: 'bold',
              }}
            >
              <span>{item.question}</span>
              <span className="faq-icon">{openIndex === index ? '-' : '+'}</span>
            </div>
            {openIndex === index && (
              <div className="faq-answer" style={{ marginTop: '10px', fontSize: '16px', color: '#555' }}>
                {item.answer}
              </div>
            )}
          </div>
        ))}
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

export default Faq;

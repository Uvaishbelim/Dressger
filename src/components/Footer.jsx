import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Input, Button } from 'antd';
import { ArrowRight } from 'lucide-react';
import { InstagramOutlined, FacebookOutlined, TwitterOutlined, YoutubeOutlined } from '@ant-design/icons';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thank you for subscribing to our newsletter!');
      setEmail('');
    } else {
      toast.warning('Please enter a valid email address.');
    }
  };

  return (
    <footer 
      style={{
        backgroundColor: '#111',
        color: '#fff',
        padding: 'var(--spacing-xxl) var(--spacing-lg) var(--spacing-lg)',
        borderTop: '1px solid var(--color-border-dark)'
      }}
    >
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          maxWidth: '1440px',
          margin: '0 auto',
          marginBottom: '60px'
        }}
      >
        {/* Column 1: Shop */}
        <div>
          <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px', color: '#888' }}>
            SHOP
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
            <li><Link to="/shop?category=Dresses" style={{ color: '#ccc' }}>Dresses</Link></li>
            <li><Link to="/shop?category=Outerwear" style={{ color: '#ccc' }}>Outerwear</Link></li>
            <li><Link to="/shop?category=Footwear" style={{ color: '#ccc' }}>Footwear</Link></li>
            <li><Link to="/shop?category=Bags" style={{ color: '#ccc' }}>Bags</Link></li>
            <li><Link to="/shop?category=Knitwear" style={{ color: '#ccc' }}>Knitwear</Link></li>
          </ul>
        </div>

        {/* Column 2: Help */}
        <div>
          <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px', color: '#888' }}>
            HELP
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
            <li><a href="#" style={{ color: '#ccc' }}>Order Tracking</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Returns & Exchanges</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Size Guide</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Customer Care</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Contact Us</a></li>
          </ul>
        </div>

        {/* Column 3: Corporate */}
        <div>
          <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px', color: '#888' }}>
            COMPANY
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
            <li><a href="#" style={{ color: '#ccc' }}>About DRESSGER</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Sustainability</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Careers</a></li>
            <li><a href="#" style={{ color: '#ccc' }}>Press</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div style={{ minWidth: '260px' }}>
          <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px', color: '#888' }}>
            JOIN OUR NEWSLETTER
          </h4>
          <p style={{ fontSize: '12px', color: '#ccc', marginBottom: '16px', lineHeight: '1.5' }}>
            Subscribe to receive updates on collections, special promotions, and private sales.
          </p>
          <form onSubmit={handleSubscribe} style={{ display: 'flex', borderBottom: '1px solid #555', paddingBottom: '4px' }}>
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '12px',
                width: '100%',
                outline: 'none',
                letterSpacing: '1px'
              }}
            />
            <button type="submit" style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Area */}
      <div 
        style={{
          borderTop: '1px solid #222',
          paddingTop: '30px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          maxWidth: '1440px',
          margin: '0 auto'
        }}
        className="footer-bottom"
      >
        {/* Social Links */}
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <a href="#" style={{ color: '#aaa', fontSize: '18px', display: 'flex' }}><InstagramOutlined /></a>
          <a href="#" style={{ color: '#aaa', fontSize: '18px', display: 'flex' }}><FacebookOutlined /></a>
          <a href="#" style={{ color: '#aaa', fontSize: '18px', display: 'flex' }}><TwitterOutlined /></a>
          <a href="#" style={{ color: '#aaa', fontSize: '18px', display: 'flex' }}><YoutubeOutlined /></a>
        </div>

        {/* Copyright */}
        <div style={{ fontSize: '11px', color: '#666', letterSpacing: '1px', textTransform: 'uppercase', textAlign: 'center' }}>
          © {new Date().getFullYear()} DRESSGER. ALL RIGHTS RESERVED.
        </div>
      </div>
      
      <style>{`
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row !important;
            justify-content: space-between !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;

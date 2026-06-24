import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Spin, Button } from 'antd';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80',
    subtitle: 'NEW ARRIVALS 2026',
    title: 'THE MINIMALIST COATS',
    description: 'Clean cuts, high-end tailoring, and structured wool silhouettes designed for the modern transition.',
    link: '/shop?category=Outerwear'
  },
  {
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1600&auto=format&fit=crop&q=80',
    subtitle: 'SUMMER SPECIAL',
    title: 'SATIN SLIP DRESSES',
    description: 'Flowing, elegant, and versatile slip midi dresses. Crafted with luxurious cowl necks and adjustable back ties.',
    link: '/shop?category=Dresses'
  }
];

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get('/products');
        // Filter products with high ratings as "Featured" or rating >= 4.7
        const highRated = response.data
          .filter(p => p.rating >= 4.7)
          .slice(0, 4);
        setFeaturedProducts(highRated);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleNextSlide = () => {
    setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="page-container" style={{ paddingTop: 'var(--navbar-height)' }}>
      {/* Hero Slider */}
      <div style={{ position: 'relative', height: '70vh', minHeight: '500px', width: '100%', overflow: 'hidden', backgroundColor: '#111' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.5) 30%, transparent), url('${HERO_SLIDES[heroIndex].image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              padding: '0 var(--spacing-lg)'
            }}
          >
            <div className="container-custom" style={{ width: '100%' }}>
              <div style={{ maxWidth: '600px', color: '#fff' }}>
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '3px', color: 'var(--color-accent)' }}
                >
                  {HERO_SLIDES[heroIndex].subtitle}
                </motion.span>
                
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '300', letterSpacing: '4px', margin: '12px 0 24px', textTransform: 'uppercase' }}
                >
                  {HERO_SLIDES[heroIndex].title}
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  style={{ fontSize: '15px', color: '#ddd', marginBottom: '32px', fontWeight: '300', lineHeight: '1.7' }}
                >
                  {HERO_SLIDES[heroIndex].description}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <Link 
                    to={HERO_SLIDES[heroIndex].link}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '12px',
                      backgroundColor: '#fff',
                      color: '#111',
                      padding: '16px 32px',
                      fontSize: '11px',
                      fontWeight: '600',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      transition: 'background var(--transition-fast)'
                    }}
                    className="hero-cta"
                  >
                    <span>Discover Collection</span>
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide controls */}
        <button 
          onClick={handlePrevSlide}
          style={{ position: 'absolute', left: '24px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={handleNextSlide}
          style={{ position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Categories Grid */}
      <section style={{ padding: 'var(--spacing-xxl) 0' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase' }}>SHOP BY CATEGORY</h2>
            <div style={{ height: '1px', width: '60px', backgroundColor: 'var(--color-primary)', margin: '16px auto 0' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {/* Dresses Category */}
            <div 
              onClick={() => navigate('/shop?category=Dresses')}
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', cursor: 'pointer' }}
              className="category-card"
            >
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  backgroundImage: `url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.8s ease'
                }}
                className="category-img"
              />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '32px' }}>
                <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>DRESSES</h3>
              </div>
            </div>

            {/* Outerwear Category */}
            <div 
              onClick={() => navigate('/shop?category=Outerwear')}
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', cursor: 'pointer' }}
              className="category-card"
            >
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  backgroundImage: `url('https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.8s ease'
                }}
                className="category-img"
              />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '32px' }}>
                <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>OUTERWEAR</h3>
              </div>
            </div>

            {/* Footwear Category */}
            <div 
              onClick={() => navigate('/shop?category=Footwear')}
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', cursor: 'pointer' }}
              className="category-card"
            >
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  backgroundImage: `url('https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&auto=format&fit=crop&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.8s ease'
                }}
                className="category-img"
              />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '32px' }}>
                <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>FOOTWEAR</h3>
              </div>
            </div>

            {/* Bags Category */}
            <div 
              onClick={() => navigate('/shop?category=Bags')}
              style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', cursor: 'pointer' }}
              className="category-card"
            >
              <div 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  backgroundImage: `url('https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.8s ease'
                }}
                className="category-img"
              />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '32px' }}>
                <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>BAGS</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section style={{ padding: 'var(--spacing-xxl) 0', backgroundColor: 'var(--color-bg-alt)' }}>
        <div className="container-custom">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--color-accent)', letterSpacing: '2px', textTransform: 'uppercase' }}>TRENDING NOW</span>
              <h2 style={{ fontSize: '24px', fontWeight: '300', letterSpacing: '3px', textTransform: 'uppercase', marginTop: '6px' }}>EDITORIAL FAVORITES</h2>
            </div>
            <Link to="/shop" style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #111', paddingBottom: '4px' }}>
              <span>Shop All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><Spin size="large" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '30px' }}>
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full-width editorial quote/promotion banner */}
      <section 
        style={{ 
          height: '60vh', 
          minHeight: '400px', 
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=1600&auto=format&fit=crop&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          textAlign: 'center',
          padding: '0 var(--spacing-lg)'
        }}
      >
        <div style={{ maxWidth: '800px' }}>
          <span style={{ fontSize: '11px', letterSpacing: '3px', fontWeight: '600', color: 'var(--color-accent)', textTransform: 'uppercase' }}>OUR ESSENCE</span>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: '300', letterSpacing: '3px', margin: '16px 0 24px', textTransform: 'uppercase', lineHeight: '1.4' }}>
            "CRAFTED TO LAST. SUSTAINABLE FABRICS, MINIMALIST CUTS, MODERN SILHOUETTES."
          </h2>
          <p style={{ fontSize: '14px', color: '#ccc', fontWeight: '300', marginBottom: '32px', letterSpacing: '0.5px' }}>
            We believe in premium slow fashion. Every garment in our collection is curated with organic and recycled materials, ensuring high quality wear season after season.
          </p>
          <Button type="primary" onClick={() => navigate('/shop')} style={{ height: '48px', padding: '0 32px', color: '#fff', border: '1px solid #fff', background: 'none' }}>
            READ OUR STATEMENT
          </Button>
        </div>
      </section>

      <style>{`
        .hero-cta:hover {
          background-color: var(--color-primary-hover) !important;
          color: #fff !important;
        }
        .category-card:hover .category-img {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default Home;

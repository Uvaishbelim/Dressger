import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { formatPrice, calculateDiscountPercentage } from '../utils/helpers';
import { Button } from 'antd';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const isFavorite = isInWishlist(product.id);
  const discount = calculateDiscountPercentage(product.price, product.discountPrice);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickAddClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Quick Add defaults to first size and first color available
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors ? product.colors[0] : 'Black';
    addToCart(product, defaultSize, defaultColor, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
      className="premium-card"
    >
      <Link to={`/product/${product.id}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Image Frame */}
        <div className="img-container">
          <img src={product.images[0]} alt={product.title} />
          
          {/* Wishlist toggle overlay */}
          <button
            onClick={handleWishlistClick}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: '#fff',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              zIndex: 10
            }}
          >
            <Heart 
              size={18} 
              fill={isFavorite ? 'var(--color-accent)' : 'none'} 
              color={isFavorite ? 'var(--color-accent)' : 'var(--color-text)'} 
            />
          </button>

          {/* Discount Tag */}
          {discount > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                backgroundColor: 'var(--color-primary)',
                color: '#fff',
                fontSize: '10px',
                fontWeight: '600',
                padding: '4px 8px',
                letterSpacing: '1px',
                zIndex: 10
              }}
            >
              -{discount}% OFF
            </div>
          )}

          {/* Quick Add Overlay on Hover */}
          <div
            className="quick-add-overlay"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
              display: 'flex',
              justifyContent: 'center',
              zIndex: 10
            }}
          >
            <Button 
              type="primary" 
              onClick={handleQuickAddClick}
              disabled={product.stock <= 0}
              style={{ width: '100%', height: '40px', backgroundColor: '#fff', color: '#111', borderColor: '#fff' }}
              className="quick-add-btn"
            >
              {product.stock <= 0 ? 'OUT OF STOCK' : 'QUICK ADD'}
            </Button>
          </div>
        </div>

        {/* Content Details */}
        <div style={{ paddingTop: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {product.brand} | {product.category}
            </span>
            <h3 style={{ fontSize: '14px', fontWeight: '400', color: 'var(--color-text)', marginTop: '4px', letterSpacing: '0.5px' }}>
              {product.title}
            </h3>
          </div>
          
          <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {product.discountPrice ? (
              <>
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-error)' }}>
                  {formatPrice(product.discountPrice)}
                </span>
                <span style={{ fontSize: '12px', textDecoration: 'line-through', color: 'var(--color-text-muted)' }}>
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span style={{ fontSize: '14px', fontWeight: '600' }}>
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>

      <style>{`
        .premium-card:hover .quick-add-overlay {
          opacity: 1 !important;
        }
        .quick-add-btn:hover {
          background-color: #111 !important;
          color: #fff !important;
          border-color: #111 !important;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductCard;

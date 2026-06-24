import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Row, Col, Button } from 'antd';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleMoveToCart = (product) => {
    // Moves product to cart with default options
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors ? product.colors[0] : 'Black';
    addToCart(product, defaultSize, defaultColor, 1);
    removeFromWishlist(product.id);
  };

  return (
    <div className="page-container" style={{ paddingBottom: 'var(--spacing-xxl)' }}>
      {/* Page Header */}
      <div 
        style={{ 
          padding: '60px var(--spacing-lg) 40px',
          borderBottom: '1px solid var(--color-border)', 
          textAlign: 'center',
          backgroundColor: 'var(--color-bg-alt)'
        }}
      >
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: 'var(--color-accent)', fontWeight: '600' }}>FAVORITES</span>
        <h1 style={{ fontSize: '32px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '8px' }}>
          YOUR WISHLIST
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '8px', fontWeight: '300' }}>
          Saved pieces for your wardrobe
        </p>
      </div>

      <div className="container-custom" style={{ marginTop: '40px' }}>
        {wishlistItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', border: '1px dashed var(--color-border)' }}>
            <Heart size={48} strokeWidth={1} style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '16px', letterSpacing: '1px', fontWeight: '500' }}>YOUR WISHLIST IS EMPTY</h3>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '8px', marginBottom: '24px' }}>Save items while browsing to view them here later.</p>
            <Button type="primary" size="large" onClick={() => navigate('/shop')}>SHOP COLLECTION</Button>
          </div>
        ) : (
          <Row gutter={[24, 40]}>
            {wishlistItems.map((product) => (
              <Col xs={12} sm={8} md={6} key={product.id}>
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', border: '1px solid var(--color-border)', padding: '12px', position: 'relative' }}>
                  {/* Image */}
                  <div style={{ aspectRatio: '3/4', overflow: 'hidden', backgroundColor: '#f5f5f5', cursor: 'pointer' }} onClick={() => navigate(`/product/${product.id}`)}>
                    <img src={product.images[0]} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  
                  {/* Details */}
                  <div style={{ paddingTop: '12px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{product.brand}</span>
                      <h4 style={{ fontSize: '13px', fontWeight: '400', marginTop: '4px', letterSpacing: '0.5px', cursor: 'pointer' }} onClick={() => navigate(`/product/${product.id}`)}>
                        {product.title}
                      </h4>
                    </div>
                    
                    <div style={{ marginTop: '6px', fontSize: '13px', fontWeight: '600' }}>
                      {product.discountPrice ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <span style={{ color: 'var(--color-error)' }}>{formatPrice(product.discountPrice)}</span>
                          <span style={{ textDecoration: 'line-through', color: 'var(--color-text-muted)', fontSize: '11px' }}>{formatPrice(product.price)}</span>
                        </div>
                      ) : (
                        <span>{formatPrice(product.price)}</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                    <Button 
                      type="primary" 
                      onClick={() => handleMoveToCart(product)}
                      disabled={product.stock <= 0}
                      icon={<ShoppingBag size={14} style={{ marginRight: '6px' }} />}
                      block
                      style={{ fontSize: '11px', height: '36px' }}
                    >
                      {product.stock <= 0 ? 'OUT OF STOCK' : 'MOVE TO BAG'}
                    </Button>
                    
                    <Button 
                      danger 
                      onClick={() => removeFromWishlist(product.id)}
                      icon={<Trash2 size={14} style={{ marginRight: '6px' }} />}
                      block
                      style={{ fontSize: '11px', height: '36px' }}
                    >
                      REMOVE
                    </Button>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
};

export default Wishlist;

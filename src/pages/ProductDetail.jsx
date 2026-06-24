import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { Row, Col, Button, Spin, Rate, Divider } from 'antd';
import { Heart, ShoppingBag, ArrowLeft, Plus, Minus, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Configurables
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Fetch product data
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
        setActiveImage(response.data.images[0]);
        
        // Auto-select first size and color if available
        if (response.data.sizes && response.data.sizes.length > 0) {
          setSelectedSize(response.data.sizes[0]);
        }
        if (response.data.colors && response.data.colors.length > 0) {
          setSelectedColor(response.data.colors[0]);
        }

        // Fetch related products (same category, excluding current product)
        const relatedRes = await api.get('/products', {
          params: { category: response.data.category }
        });
        setRelatedProducts(relatedRes.data.filter(p => p.id !== id).slice(0, 4));
      } catch (error) {
        console.error('Error fetching product details:', error);
        toast.error('Could not load product details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
    setQuantity(1); // Reset quantity on ID change
  }, [id]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-custom" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '16px' }}>
          <ArrowLeft size={16} /> Back to Shop
        </Link>
      </div>
    );
  }

  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="page-container" style={{ paddingBottom: 'var(--spacing-xxl)' }}>
      <div className="container-custom" style={{ marginTop: '24px' }}>
        {/* Back Link */}
        <Link 
          to="/shop" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            fontSize: '12px', 
            fontWeight: '600', 
            letterSpacing: '1px', 
            textTransform: 'uppercase', 
            color: 'var(--color-text-muted)',
            marginBottom: '32px'
          }}
        >
          <ArrowLeft size={14} /> Back to Collection
        </Link>

        <Row gutter={[48, 32]}>
          {/* Left: Images Column */}
          <Col xs={24} md={12}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Main Image View */}
              <div 
                style={{ 
                  aspectRatio: '3/4', 
                  width: '100%', 
                  overflow: 'hidden', 
                  backgroundColor: '#f5f5f5', 
                  position: 'relative' 
                }}
              >
                <img 
                  src={activeImage} 
                  alt={product.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>

              {/* Thumbnails Gallery */}
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    style={{
                      width: '80px',
                      height: '106px',
                      border: activeImage === img ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                      padding: 0,
                      backgroundColor: '#f5f5f5',
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                  >
                    <img src={img} alt={`view-${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>
          </Col>

          {/* Right: Configurator Column */}
          <Col xs={24} md={12}>
            <div>
              {/* Brand and category */}
              <span style={{ fontSize: '11px', color: 'var(--color-accent)', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>
                {product.brand}
              </span>
              
              {/* Title */}
              <h1 style={{ fontSize: '28px', fontWeight: '300', letterSpacing: '1px', margin: '8px 0 16px', textTransform: 'uppercase' }}>
                {product.title}
              </h1>

              {/* Rating */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                <Rate disabled defaultValue={Math.floor(product.rating)} style={{ fontSize: '14px' }} />
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '500' }}>
                  ({product.rating} / 5.0 Rating)
                </span>
              </div>

              {/* Price Details */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                {product.discountPrice ? (
                  <>
                    <span style={{ fontSize: '24px', fontWeight: '700', color: 'var(--color-error)' }}>
                      {formatPrice(product.discountPrice)}
                    </span>
                    <span style={{ fontSize: '18px', textDecoration: 'line-through', color: 'var(--color-text-muted)' }}>
                      {formatPrice(product.price)}
                    </span>
                  </>
                ) : (
                  <span style={{ fontSize: '24px', fontWeight: '700' }}>
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              <Divider style={{ margin: '24px 0' }} />

              {/* Sizes Configurator */}
              {product.sizes && product.sizes.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                    SELECT SIZE: {selectedSize}
                  </h4>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        style={{
                          minWidth: '48px',
                          height: '40px',
                          border: selectedSize === size ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                          backgroundColor: selectedSize === size ? 'var(--color-primary)' : '#fff',
                          color: selectedSize === size ? '#fff' : 'var(--color-text)',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all var(--transition-fast)'
                        }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors Configurator */}
              {product.colors && product.colors.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                    SELECT COLOR: {selectedColor}
                  </h4>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        style={{
                          padding: '6px 16px',
                          border: selectedColor === color ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                          backgroundColor: selectedColor === color ? 'var(--color-primary)' : 'var(--color-bg-alt)',
                          color: selectedColor === color ? '#fff' : 'var(--color-text)',
                          fontSize: '11px',
                          fontWeight: '500',
                          letterSpacing: '0.5px',
                          cursor: 'pointer',
                          transition: 'all var(--transition-fast)'
                        }}
                      >
                        {color.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Counter */}
              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                  QUANTITY
                </h4>
                <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--color-border)' }}>
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    style={{ background: 'none', border: 'none', padding: '10px 16px', cursor: 'pointer' }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ fontSize: '14px', width: '40px', textAlign: 'center', fontWeight: '500' }}>
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    style={{ background: 'none', border: 'none', padding: '10px 16px', cursor: 'pointer' }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                {product.stock <= 5 && product.stock > 0 && (
                  <span style={{ marginLeft: '16px', color: 'var(--color-warning)', fontSize: '12px', fontWeight: '500' }}>
                    Only {product.stock} items left in stock!
                  </span>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
                <Button 
                  type="primary" 
                  size="large"
                  icon={<ShoppingBag size={16} style={{ marginRight: '8px' }} />}
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  style={{ flex: 1, height: '54px', fontSize: '13px' }}
                >
                  {product.stock <= 0 ? 'OUT OF STOCK' : 'ADD TO BAG'}
                </Button>
                
                <Button 
                  size="large"
                  onClick={() => toggleWishlist(product)}
                  style={{ 
                    width: '54px', 
                    height: '54px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    borderColor: 'var(--color-border)'
                  }}
                >
                  <Heart size={20} fill={isFavorite ? 'var(--color-accent)' : 'none'} color={isFavorite ? 'var(--color-accent)' : 'var(--color-text)'} />
                </Button>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '40px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>
                  DESCRIPTION & DETAILS
                </h4>
                <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.7', fontWeight: '300' }}>
                  {product.description}
                </p>
              </div>

              {/* Shipping/Returns Assurances */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  <Truck size={18} />
                  <span>Free shipping on all orders over $150.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  <RefreshCw size={18} />
                  <span>Easy 30-day returns and exchanges.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  <ShieldCheck size={18} />
                  <span>100% authentic and ethically crafted garments.</span>
                </div>
              </div>

            </div>
          </Col>
        </Row>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: '80px', borderTop: '1px solid var(--color-border)', paddingTop: '60px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '300', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '32px', textAlign: 'center' }}>
              YOU MIGHT ALSO LIKE
            </h2>
            <Row gutter={[24, 32]}>
              {relatedProducts.map((p) => (
                <Col xs={12} sm={6} key={p.id}>
                  <ProductCard product={p} />
                </Col>
              ))}
            </Row>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;

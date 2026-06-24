import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Row, Col, Button, Divider, Table } from 'antd';
import { ShoppingBag, Trash2, ArrowLeft, Plus, Minus, CreditCard } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  const shippingCost = cartTotal > 150 ? 0 : 15;
  const estimatedTax = cartTotal * 0.08;
  const grandTotal = cartTotal + shippingCost + estimatedTax;

  return (
    <div className="page-container" style={{ paddingBottom: 'var(--spacing-xxl)' }}>
      {/* Title Header */}
      <div 
        style={{ 
          padding: '60px var(--spacing-lg) 40px',
          borderBottom: '1px solid var(--color-border)', 
          textAlign: 'center',
          backgroundColor: 'var(--color-bg-alt)'
        }}
      >
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: 'var(--color-accent)', fontWeight: '600' }}>SHOPPING BAG</span>
        <h1 style={{ fontSize: '32px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '8px' }}>
          YOUR SELECTIONS
        </h1>
      </div>

      <div className="container-custom" style={{ marginTop: '40px' }}>
        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', border: '1px dashed var(--color-border)' }}>
            <ShoppingBag size={48} strokeWidth={1} style={{ color: 'var(--color-text-muted)', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '16px', letterSpacing: '1px', fontWeight: '500' }}>YOUR BAG IS CURRENTLY EMPTY</h3>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '8px', marginBottom: '24px' }}>Add pieces from our latest collection to get started.</p>
            <Button type="primary" size="large" onClick={() => navigate('/shop')}>SHOP COLLECTION</Button>
          </div>
        ) : (
          <Row gutter={[40, 32]}>
            {/* Left Column: Items List */}
            <Col xs={24} lg={16}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {cartItems.map((item) => (
                  <div 
                    key={`${item.id}-${item.size}-${item.color}`} 
                    style={{ 
                      display: 'flex', 
                      gap: '20px', 
                      borderBottom: '1px solid var(--color-border)', 
                      paddingBottom: '24px' 
                    }}
                  >
                    {/* Item Image */}
                    <div style={{ width: '110px', height: '146px', overflow: 'hidden', backgroundColor: '#f5f5f5', flexShrink: 0 }}>
                      <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    {/* Item Info & Actions */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h3 style={{ fontSize: '15px', fontWeight: '500', letterSpacing: '0.5px' }}>{item.title}</h3>
                            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '6px', letterSpacing: '0.5px' }}>
                              SIZE: {item.size} | COLOR: {item.color}
                            </p>
                          </div>
                          <span style={{ fontSize: '15px', fontWeight: '600' }}>{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)' }}>
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                            style={{ background: 'none', border: 'none', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ fontSize: '13px', padding: '0 12px', minWidth: '32px', textAlign: 'center', fontWeight: '500' }}>{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                            style={{ background: 'none', border: 'none', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.id, item.size, item.color)}
                          style={{ 
                            background: 'none', 
                            border: 'none', 
                            cursor: 'pointer', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '6px', 
                            fontSize: '12px',
                            color: 'var(--color-text-muted)' 
                          }}
                        >
                          <Trash2 size={15} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Continue Shopping button */}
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
                    marginTop: '16px'
                  }}
                >
                  <ArrowLeft size={14} /> Continue Shopping
                </Link>
              </div>
            </Col>

            {/* Right Column: Order Summary Card */}
            <Col xs={24} lg={8}>
              <div 
                style={{ 
                  backgroundColor: 'var(--color-bg-alt)', 
                  border: '1px solid var(--color-border)', 
                  padding: '30px',
                  position: 'sticky',
                  top: '100px'
                }}
              >
                <h2 style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '24px' }}>
                  ORDER SUMMARY
                </h2>
                
                {/* Details list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Bag Subtotal</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>Estimated Tax (8%)</span>
                    <span>{formatPrice(estimatedTax)}</span>
                  </div>
                  
                  <Divider style={{ margin: '12px 0' }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: '700' }}>
                    <span>ESTIMATED TOTAL</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                {/* Promo Code Notification */}
                {shippingCost > 0 && (
                  <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#fff', border: '1px solid var(--color-border)', fontSize: '12px', color: 'var(--color-accent)', textAlign: 'center' }}>
                    Add <strong>{formatPrice(150 - cartTotal)}</strong> more for <strong>FREE SHIPPING</strong>!
                  </div>
                )}

                {/* Checkout Button */}
                <Button 
                  type="primary" 
                  size="large" 
                  block 
                  icon={<CreditCard size={16} style={{ marginRight: '8px' }} />}
                  onClick={() => navigate('/checkout')}
                  style={{ height: '54px', fontSize: '13px', marginTop: '30px' }}
                >
                  PROCEED TO CHECKOUT
                </Button>
              </div>
            </Col>
          </Row>
        )}
      </div>
    </div>
  );
};

export default Cart;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Drawer, Button, InputNumber } from 'antd';
import { Trash2, ShoppingBag, Plus, Minus } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  const handleViewCartClick = () => {
    onClose();
    navigate('/cart');
  };

  return (
    <Drawer
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
          <ShoppingBag size={18} />
          <span>SHOPPING BAG ({cartItems.length})</span>
        </div>
      }
      placement="right"
      onClose={onClose}
      open={isOpen}
      style={{ width: window.innerWidth > 576 ? 420 : '100%' }}
      styles={{ body: { display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' } }}
      footer={
        cartItems.length > 0 ? (
          <div style={{ padding: '16px 8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '15px' }}>
              <span style={{ fontWeight: '500', letterSpacing: '1px' }}>TOTAL:</span>
              <span style={{ fontWeight: '700' }}>{formatPrice(cartTotal)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Button type="primary" size="large" block onClick={handleCheckoutClick} style={{ height: '48px', fontSize: '13px' }}>
                PROCEED TO CHECKOUT
              </Button>
              <Button size="large" block onClick={handleViewCartClick} style={{ height: '48px', fontSize: '13px', borderColor: 'var(--color-primary)' }}>
                VIEW BAG & EDIT
              </Button>
            </div>
          </div>
        ) : null
      }
    >
      {cartItems.length === 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: '16px', color: 'var(--color-text-muted)' }}>
          <ShoppingBag size={48} strokeWidth={1} />
          <p style={{ letterSpacing: '1px', fontSize: '13px' }}>YOUR SHOPPING BAG IS EMPTY</p>
          <Button type="primary" onClick={() => { onClose(); navigate('/shop'); }}>SHOP COLLECTION</Button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, overflowY: 'auto' }} className="no-scrollbar">
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: 'flex', gap: '16px', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px' }}>
              {/* Product Image */}
              <div style={{ width: '80px', height: '106px', overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
                <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              {/* Product Info */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ fontSize: '13px', fontWeight: '500', letterSpacing: '0.5px', margin: 0, maxWidth: '180px' }}>{item.title}</h4>
                    <span style={{ fontSize: '13px', fontWeight: '600' }}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                  <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px', letterSpacing: '0.5px' }}>
                    SIZE: {item.size} | COLOR: {item.color}
                  </p>
                </div>
                
                {/* Quantity Control & Remove */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)' }}>
                    <button 
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                      style={{ background: 'none', border: 'none', padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: '12px', padding: '0 8px', minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      style={{ background: 'none', border: 'none', padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;

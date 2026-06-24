import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Badge, Input, Drawer, Button } from 'antd';
import { 
  ShoppingBag, 
  Heart, 
  User, 
  Search, 
  Menu, 
  X, 
  ChevronRight,
  LogOut,
  Sliders
} from 'lucide-react';

const Navbar = ({ onCartClick }) => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 'var(--navbar-height)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 var(--spacing-lg)',
          borderBottom: '1px solid var(--color-border)'
        }}
        className="glass"
      >
        {/* Left Side: Mobile Menu Button & Brand Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={() => setMobileMenuOpen(true)}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
            className="mobile-toggle"
          >
            <Menu size={22} />
          </button>
          
          <nav className="desktop-links" style={{ display: 'flex', gap: '30px' }}>
            <Link to="/" style={{ fontSize: '13px', fontWeight: '500', letterSpacing: '2px', textTransform: 'uppercase' }}>Home</Link>
            <Link to="/shop" style={{ fontSize: '13px', fontWeight: '500', letterSpacing: '2px', textTransform: 'uppercase' }}>Shop</Link>
          </nav>
        </div>

        {/* Center: Brand Logo */}
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <Link 
            to="/" 
            style={{ 
              fontSize: '1.8rem', 
              fontWeight: '700', 
              letterSpacing: '5px', 
              textTransform: 'uppercase',
              color: 'var(--color-primary)'
            }}
          >
            Dressger
          </Link>
        </div>

        {/* Right Side: Search, Profile, Wishlist, Cart Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {/* Search trigger */}
          <button 
            onClick={() => setSearchOpen(!searchOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Search size={20} />
          </button>

          {/* Profile controls */}
          <div className="nav-profile-group" style={{ position: 'relative' }}>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <User size={20} />
                  <span className="profile-name" style={{ fontSize: '12px', letterSpacing: '1px' }}>{user.name.split(' ')[0]}</span>
                </Link>
                {isAdmin && (
                  <Link to="/admin" style={{ color: 'var(--color-accent)', display: 'flex', alignItems: 'center' }} title="Admin Panel">
                    <Sliders size={18} />
                  </Link>
                )}
                <button 
                  onClick={handleLogout} 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={20} />
                <span className="profile-name" style={{ fontSize: '12px', letterSpacing: '1px' }}>LOGIN</span>
              </Link>
            )}
          </div>

          {/* Wishlist Icon */}
          <Link to="/wishlist" style={{ display: 'flex', alignItems: 'center' }}>
            <Badge count={wishlistItems.length} size="small" color="var(--color-accent)">
              <Heart size={20} />
            </Badge>
          </Link>

          {/* Cart Icon */}
          <button 
            onClick={onCartClick} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Badge count={cartCount} size="small" color="var(--color-primary)">
              <ShoppingBag size={20} />
            </Badge>
          </button>
        </div>
      </header>

      {/* Floating Search Bar Overlay */}
      {searchOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 'var(--navbar-height)',
            left: 0,
            right: 0,
            background: '#fff',
            zIndex: 999,
            padding: '16px 24px',
            borderBottom: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            justifyContent: 'center'
          }}
        >
          <form onSubmit={handleSearchSubmit} style={{ width: '100%', maxWidth: '800px', display: 'flex', gap: '12px' }}>
            <Input
              placeholder="Search Zara, H&M, coats, dresses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<Search size={18} color="var(--color-text-muted)" />}
              allowClear
              autoFocus
              style={{ fontSize: '14px', height: '40px' }}
            />
            <Button type="primary" htmlType="submit" style={{ height: '40px' }}>Search</Button>
            <Button onClick={() => setSearchOpen(false)} style={{ height: '40px' }}>Cancel</Button>
          </form>
        </div>
      )}

      <Drawer
        title="DRESSGER"
        placement="left"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        styles={{ body: { padding: '24px 0' } }}
        style={{ width: 280 }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)} 
              style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span style={{ fontWeight: '500', letterSpacing: '1px' }}>HOME</span>
              <ChevronRight size={16} />
            </Link>
            <Link 
              to="/shop" 
              onClick={() => setMobileMenuOpen(false)}
              style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span style={{ fontWeight: '500', letterSpacing: '1px' }}>SHOP ALL</span>
              <ChevronRight size={16} />
            </Link>
            <Link 
              to="/wishlist" 
              onClick={() => setMobileMenuOpen(false)}
              style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span style={{ fontWeight: '500', letterSpacing: '1px' }}>WISHLIST ({wishlistItems.length})</span>
              <ChevronRight size={16} />
            </Link>
            {isAdmin && (
              <Link 
                to="/admin" 
                onClick={() => setMobileMenuOpen(false)}
                style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', color: 'var(--color-accent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <span style={{ fontWeight: '500', letterSpacing: '1px' }}>ADMIN DASHBOARD</span>
                <ChevronRight size={16} />
              </Link>
            )}
          </div>
          
          <div style={{ marginTop: 'auto', padding: '24px' }}>
            {user ? (
              <div>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '12px' }}>Signed in as <strong>{user.name}</strong></p>
                <Button block onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>LOG OUT</Button>
              </div>
            ) : (
              <Button type="primary" block onClick={() => { navigate('/login'); setMobileMenuOpen(false); }}>LOG IN</Button>
            )}
          </div>
        </div>
      </Drawer>

      <style>{`
        /* Responsive CSS */
        .mobile-toggle {
          display: flex;
        }
        .desktop-links {
          display: none;
        }
        .profile-name {
          display: none;
        }

        @media (min-width: 768px) {
          .mobile-toggle {
            display: none !important;
          }
          .desktop-links {
            display: flex !important;
          }
          .profile-name {
            display: inline !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;

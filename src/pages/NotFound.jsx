import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { ShieldAlert } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh',
        textAlign: 'center',
        padding: '0 24px',
        backgroundColor: 'var(--color-bg)'
      }}
    >
      <ShieldAlert size={60} strokeWidth={1} style={{ color: 'var(--color-accent)', marginBottom: '24px' }} />
      <h1 style={{ fontSize: '32px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '12px' }}>
        404 - PAGE NOT FOUND
      </h1>
      <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', maxWidth: '460px', marginBottom: '32px', fontWeight: '300', lineHeight: '1.6' }}>
        The clothing collections or link you are searching for is unavailable. It may have been moved, deleted, or entered incorrectly.
      </p>
      <Button type="primary" size="large" onClick={() => navigate('/')} style={{ height: '48px', padding: '0 32px' }}>
        RETURN TO HOME
      </Button>
    </div>
  );
};

export default NotFound;

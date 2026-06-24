import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Row, Col, Card, Avatar, Table, Tag, Spin, Divider, Button } from 'antd';
import { User, Mail, ShieldAlert, ShoppingBag, Calendar, Truck, DollarSign } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, isAdmin } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        setLoading(true);
        // Query orders matching user id
        const response = await api.get('/orders', {
          params: { userId: user.id }
        });
        // Sort orders newest first
        setOrders(response.data.reverse());
      } catch (error) {
        console.error('Error fetching user orders:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchUserOrders();
    }
  }, [user]);

  // Table Columns for Order History
  const orderColumns = [
    {
      title: 'ORDER ID',
      dataIndex: 'id',
      key: 'id',
      render: (text) => <span style={{ fontWeight: '600' }}>#{text}</span>,
    },
    {
      title: 'DATE',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'ITEMS',
      dataIndex: 'items',
      key: 'items',
      render: (items) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {items.map((item, i) => (
            <span key={i} style={{ fontSize: '12px' }}>
              • {item.title} ({item.size}/{item.color}) x{item.quantity}
            </span>
          ))}
        </div>
      ),
    },
    {
      title: 'TOTAL',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount) => <span style={{ fontWeight: '600' }}>{formatPrice(amount)}</span>,
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === 'processing') color = 'blue';
        if (status === 'shipped') color = 'orange';
        if (status === 'delivered') color = 'green';
        return <Tag color={color}>{status.toUpperCase()}</Tag>;
      },
    },
  ];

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
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: 'var(--color-accent)', fontWeight: '600' }}>CUSTOMER AREA</span>
        <h1 style={{ fontSize: '32px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '8px' }}>
          MY DASHBOARD
        </h1>
      </div>

      <div className="container-custom" style={{ marginTop: '40px' }}>
        <Row gutter={[32, 32]}>
          {/* Left Column: Profile Card */}
          <Col xs={24} md={8}>
            <Card 
              style={{ 
                borderRadius: 'var(--radius-sm)', 
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-bg-alt)',
                textAlign: 'center',
                padding: '16px 0'
              }}
            >
              <Avatar 
                size={80} 
                style={{ backgroundColor: 'var(--color-primary)', fontSize: '32px', marginBottom: '16px' }}
              >
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </Avatar>
              
              <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '6px' }}>{user?.name}</h3>
              <Tag color={isAdmin ? 'red' : 'blue'} style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {user?.role} ACCOUNT
              </Tag>
              
              <Divider style={{ margin: '20px 0' }} />
              
              <div style={{ textAlign: 'left', padding: '0 12px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                  <User size={16} color="var(--color-text-muted)" />
                  <span><strong>ID:</strong> #{user?.id}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                  <Mail size={16} color="var(--color-text-muted)" />
                  <span style={{ wordBreak: 'break-all' }}><strong>Email:</strong> {user?.email}</span>
                </div>
                
                {isAdmin && (
                  <div style={{ marginTop: '12px' }}>
                    <Link to="/admin">
                      <Button type="primary" block icon={<ShieldAlert size={14} style={{ marginRight: '6px' }} />}>
                        ADMIN PANEL
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </Card>
          </Col>

          {/* Right Column: Order History */}
          <Col xs={24} md={16}>
            <div style={{ border: '1px solid var(--color-border)', padding: '24px', borderRadius: 'var(--radius-sm)' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={18} /> ORDER HISTORY
              </h2>

              {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}><Spin size="large" /></div>
              ) : orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 12px', color: 'var(--color-text-muted)' }}>
                  <p>You haven't placed any orders yet.</p>
                  <Link to="/shop">
                    <Button type="primary" style={{ marginTop: '16px' }}>SHOP THE LATEST</Button>
                  </Link>
                </div>
              ) : (
                <Table 
                  dataSource={orders} 
                  columns={orderColumns} 
                  rowKey="id"
                  pagination={{ pageSize: 5 }}
                  scroll={{ x: true }}
                />
              )}
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Profile;

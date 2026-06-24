import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Row, Col, Card, Statistic, Spin, Divider, Table } from 'antd';
import { DollarSign, ShoppingBag, FolderHeart, Users, LineChart } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalSales: 0,
    ordersCount: 0,
    productsCount: 0,
    usersCount: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatsData = async () => {
      try {
        setLoading(true);
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          api.get('/products'),
          api.get('/orders'),
          api.get('/users')
        ]);

        const products = productsRes.data;
        const orders = ordersRes.data;
        const users = usersRes.data;

        const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);

        setStats({
          totalSales,
          ordersCount: orders.length,
          productsCount: products.length,
          usersCount: users.length
        });

        // Set recent 5 orders
        setRecentOrders(orders.reverse().slice(0, 5));
      } catch (error) {
        console.error('Error fetching statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatsData();
  }, []);

  const orderColumns = [
    {
      title: 'ORDER ID',
      dataIndex: 'id',
      key: 'id',
      render: (id) => <strong>#{id}</strong>
    },
    {
      title: 'CUSTOMER',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: 'DATE',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString()
    },
    {
      title: 'AMOUNT',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount) => <strong>{formatPrice(amount)}</strong>
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <span style={{ 
          textTransform: 'uppercase', 
          fontSize: '11px', 
          fontWeight: 'bold', 
          color: status === 'delivered' ? 'green' : status === 'shipped' ? 'orange' : 'blue' 
        }}>
          {status}
        </span>
      )
    }
  ];

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><Spin size="large" /></div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase' }}>
          DASHBOARD OVERVIEW
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Real-time summaries of store activities.</p>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ boxShadow: 'var(--shadow-sm)' }}>
            <Statistic
              title={<span style={{ textTransform: 'uppercase', fontSize: '11px', letterSpacing: '1px' }}>TOTAL SALES</span>}
              value={stats.totalSales}
              precision={0}
              formatter={(val) => formatPrice(val)}
              prefix={<DollarSign size={20} color="var(--color-accent)" style={{ marginRight: '8px' }} />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ boxShadow: 'var(--shadow-sm)' }}>
            <Statistic
              title={<span style={{ textTransform: 'uppercase', fontSize: '11px', letterSpacing: '1px' }}>TOTAL ORDERS</span>}
              value={stats.ordersCount}
              prefix={<ShoppingBag size={20} color="var(--color-accent)" style={{ marginRight: '8px' }} />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ boxShadow: 'var(--shadow-sm)' }}>
            <Statistic
              title={<span style={{ textTransform: 'uppercase', fontSize: '11px', letterSpacing: '1px' }}>ACTIVE CATALOG</span>}
              value={stats.productsCount}
              prefix={<FolderHeart size={20} color="var(--color-accent)" style={{ marginRight: '8px' }} />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} style={{ boxShadow: 'var(--shadow-sm)' }}>
            <Statistic
              title={<span style={{ textTransform: 'uppercase', fontSize: '11px', letterSpacing: '1px' }}>REGISTERED USERS</span>}
              value={stats.usersCount}
              prefix={<Users size={20} color="var(--color-accent)" style={{ marginRight: '8px' }} />}
            />
          </Card>
        </Col>
      </Row>

      <Divider style={{ margin: '40px 0 24px' }} />

      {/* Recent Orders table */}
      <div>
        <h2 style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LineChart size={18} /> RECENT TRANSACTIONS
        </h2>
        
        <Table
          dataSource={recentOrders}
          columns={orderColumns}
          rowKey="id"
          pagination={false}
          scroll={{ x: true }}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;

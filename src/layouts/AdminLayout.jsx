import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Layout, Menu, Button, Space, Avatar, Typography } from 'antd';
import {
  DashboardOutlined,
  ShoppingOutlined,
  SolutionOutlined,
  UserOutlined,
  LogoutOutlined,
  ShopOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined
} from '@ant-design/icons';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick = ({ key }) => {
    if (key === 'logout') {
      logout();
      navigate('/login');
    } else if (key === 'shop') {
      navigate('/');
    } else {
      navigate(`/admin${key}`);
    }
  };

  // Determine active menu key based on pathname
  const getSelectedKey = () => {
    const path = location.pathname;
    if (path === '/admin' || path === '/admin/') return '/dashboard';
    if (path.startsWith('/admin/products')) return '/products';
    if (path.startsWith('/admin/orders')) return '/orders';
    if (path.startsWith('/admin/users')) return '/users';
    return '/dashboard';
  };

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Statistics',
    },
    {
      key: '/products',
      icon: <ShoppingOutlined />,
      label: 'Products CRUD',
    },
    {
      key: '/orders',
      icon: <SolutionOutlined />,
      label: 'Orders',
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: 'Users',
    },
    {
      type: 'divider',
    },
    {
      key: 'shop',
      icon: <ShopOutlined />,
      label: 'Back to Storefront',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <ToastContainer position="bottom-right" autoClose={3000} theme="light" />
      
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        theme="dark"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'sticky',
          top: 0,
          left: 0,
          backgroundColor: '#111'
        }}
      >
        <div style={{ 
          height: '64px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '16px',
          borderBottom: '1px solid #222'
        }}>
          <Title level={4} style={{ color: '#fff', margin: 0, letterSpacing: '2px', fontSize: collapsed ? '1rem' : '1.2rem' }}>
            {collapsed ? 'D' : 'DRESSGER ADM'}
          </Title>
        </div>
        
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ backgroundColor: '#111' }}
        />
      </Sider>

      <Layout>
        <Header style={{ 
          padding: '0 24px', 
          background: '#fff', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--color-border)'
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', width: 64, height: 64 }}
          />

          <Space size={16}>
            <Avatar style={{ backgroundColor: 'var(--color-accent)' }}>
              {user?.name ? user.name[0].toUpperCase() : 'A'}
            </Avatar>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 'normal' }}>
              <Text strong>{user?.name || 'Administrator'}</Text>
              <Text type="secondary" style={{ fontSize: '11px' }}>System Administrator</Text>
            </div>
          </Space>
        </Header>

        <Content style={{ 
          margin: '24px', 
          padding: '24px', 
          background: '#fff', 
          minHeight: 280,
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;

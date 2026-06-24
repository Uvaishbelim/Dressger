import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Table, Spin, Tag } from 'antd';
import { toast } from 'react-toastify';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await api.get('/users');
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
        toast.error('Could not load user list.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const columns = [
    {
      title: 'USER ID',
      dataIndex: 'id',
      key: 'id',
      render: (id) => <strong>#{id}</strong>,
      width: 100
    },
    {
      title: 'NAME',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name)
    },
    {
      title: 'EMAIL ADDRESS',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'ROLE',
      dataIndex: 'role',
      key: 'role',
      width: 120,
      render: (role) => {
        const color = role === 'admin' ? 'red' : 'blue';
        return <Tag color={color}>{role.toUpperCase()}</Tag>;
      }
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase' }}>
          USER MANAGEMENT
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>View register records and permissions.</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><Spin size="large" /></div>
      ) : (
        <Table
          dataSource={users}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: true }}
        />
      )}
    </div>
  );
};

export default AdminUsers;

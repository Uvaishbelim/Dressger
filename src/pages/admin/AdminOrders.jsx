import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Table, Select, Button, Modal, Spin, Tag } from 'antd';
import { ClipboardList } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';
import { toast } from 'react-toastify';

const { Option } = Select;

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/orders');
      setOrders(response.data.reverse()); // Show newest first
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Could not load orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Handle order status update
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/orders/${orderId}`, { status: newStatus });
      toast.success(`Order #${orderId} status updated to ${newStatus.toUpperCase()}`);
      fetchOrders(); // Reload list
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status.');
    }
  };

  // Open modal with order details
  const handleOpenDetails = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const columns = [
    {
      title: 'ORDER ID',
      dataIndex: 'id',
      key: 'id',
      render: (id) => <strong>#{id}</strong>,
      width: 100
    },
    {
      title: 'CUSTOMER',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: 'EMAIL',
      dataIndex: 'userEmail',
      key: 'userEmail',
    },
    {
      title: 'TOTAL AMOUNT',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount) => <strong>{formatPrice(amount)}</strong>,
      width: 130
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (status, record) => (
        <Select
          value={status}
          onChange={(val) => handleStatusChange(record.id, val)}
          style={{ width: '130px' }}
        >
          <Option value="processing">Processing</Option>
          <Option value="shipped">Shipped</Option>
          <Option value="delivered">Delivered</Option>
        </Select>
      )
    },
    {
      title: 'DATE',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString(),
      width: 120
    },
    {
      title: 'DETAILS',
      key: 'details',
      width: 90,
      render: (_, record) => (
        <Button 
          type="text" 
          icon={<ClipboardList size={16} />} 
          onClick={() => handleOpenDetails(record)}
          title="View Details"
        />
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase' }}>
          ORDERS MANAGEMENT
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Monitor customer transactions, track shipments, and modify status.</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><Spin size="large" /></div>
      ) : (
        <Table
          dataSource={orders}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 8 }}
          scroll={{ x: true }}
        />
      )}

      {/* Details Modal */}
      <Modal
        title={selectedOrder ? `ORDER DETAILS FOR #${selectedOrder.id}` : ''}
        open={isModalOpen}
        onOk={() => setIsModalOpen(false)}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="close" type="primary" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>
        ]}
        width={640}
      >
        {selectedOrder && (
          <div style={{ marginTop: '20px' }}>
            {/* Status tag */}
            <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 'bold' }}>ORDER STATUS:</span>
              <Tag color={selectedOrder.status === 'delivered' ? 'green' : selectedOrder.status === 'shipped' ? 'orange' : 'blue'}>
                {selectedOrder.status.toUpperCase()}
              </Tag>
            </div>

            {/* Shipping details */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1px', color: '#888', marginBottom: '8px' }}>
                SHIPPING DETAILS
              </h4>
              <p style={{ fontSize: '13px', lineHeight: '1.6', background: 'var(--color-bg-alt)', padding: '12px', border: '1px solid var(--color-border)' }}>
                <strong>Recipient Name:</strong> {selectedOrder.shippingDetails.name}
                <br /><strong>Phone Number:</strong> {selectedOrder.shippingDetails.phone}
                <br /><strong>Street Address:</strong> {selectedOrder.shippingDetails.address}
                <br /><strong>City/Zip/Country:</strong> {selectedOrder.shippingDetails.city}, {selectedOrder.shippingDetails.postalCode}, {selectedOrder.shippingDetails.country}
              </p>
            </div>

            {/* Order Items */}
            <div>
              <h4 style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1px', color: '#888', marginBottom: '12px' }}>
                ITEMS INCLUDED
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <img src={item.image} alt={item.title} style={{ width: '36px', height: '48px', objectFit: 'cover' }} />
                      <div style={{ fontSize: '12px' }}>
                        <h5 style={{ fontWeight: '500', margin: 0 }}>{item.title}</h5>
                        <span style={{ color: '#888' }}>Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '600' }}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Financial Breakdowns */}
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end', fontSize: '12px' }}>
                <div><span>Subtotal:</span> <span style={{ marginLeft: '12px' }}>{formatPrice(selectedOrder.subtotal)}</span></div>
                <div><span>Shipping:</span> <span style={{ marginLeft: '12px' }}>{selectedOrder.shippingCost === 0 ? 'FREE' : formatPrice(selectedOrder.shippingCost)}</span></div>
                <div><span>Tax (8%):</span> <span style={{ marginLeft: '12px' }}>{formatPrice(selectedOrder.tax)}</span></div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '6px' }}>
                  <span>Total Amount Paid:</span> <span style={{ marginLeft: '12px', color: 'var(--color-primary)' }}>{formatPrice(selectedOrder.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminOrders;

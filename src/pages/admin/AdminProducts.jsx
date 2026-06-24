import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Checkbox, Popconfirm, Spin, Space } from 'antd';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';
import { toast } from 'react-toastify';

const { Option } = Select;
const { TextArea } = Input;

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  // Load products list
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Could not retrieve product list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product handler
  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted successfully.');
      fetchProducts(); // reload list
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Could not delete product.');
    }
  };

  // Open modal for adding a new product
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Open modal for editing an existing product
  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    form.setFieldsValue({
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice,
      category: product.category,
      brand: product.brand,
      stock: product.stock,
      description: product.description,
      // Convert arrays back to comma-separated strings or specific representations
      images: product.images ? product.images.join(', ') : '',
      colors: product.colors ? product.colors.join(', ') : '',
      sizes: product.sizes
    });
    setIsModalOpen(true);
  };

  // Form submission handler
  const handleModalSubmit = async () => {
    try {
      const values = await form.validateFields();
      
      // Parse images and colors from comma-separated inputs
      const imagesArray = values.images 
        ? values.images.split(',').map(s => s.trim()).filter(Boolean)
        : ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop']; // Fallback image
      
      const colorsArray = values.colors
        ? values.colors.split(',').map(s => s.trim()).filter(Boolean)
        : ['Black'];

      const payload = {
        title: values.title,
        price: values.price,
        discountPrice: values.discountPrice || null,
        category: values.category,
        brand: values.brand,
        stock: values.stock,
        description: values.description,
        images: imagesArray,
        colors: colorsArray,
        sizes: values.sizes || ['M'],
        rating: editingProduct ? editingProduct.rating : 4.5 // Keep rating or default
      };

      if (editingProduct) {
        // PUT request for update
        await api.put(`/products/${editingProduct.id}`, payload);
        toast.success('Product updated successfully.');
      } else {
        // POST request for creation
        // Generate a random ID
        const newProduct = {
          ...payload,
          id: String(Date.now())
        };
        await api.post('/products', newProduct);
        toast.success('Product created successfully.');
      }

      setIsModalOpen(false);
      fetchProducts(); // Reload list
    } catch (error) {
      console.error('Validation/Submission error:', error);
      toast.error('Failed to submit product details. Check inputs.');
    }
  };

  // Table Columns config
  const columns = [
    {
      title: 'IMAGE',
      dataIndex: 'images',
      key: 'images',
      width: 80,
      render: (images) => (
        <img src={images[0]} alt="thumbnail" style={{ width: '40px', height: '52px', objectFit: 'cover' }} />
      )
    },
    {
      title: 'TITLE',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title)
    },
    {
      title: 'BRAND',
      dataIndex: 'brand',
      key: 'brand',
      width: 120
    },
    {
      title: 'CATEGORY',
      dataIndex: 'category',
      key: 'category',
      width: 120
    },
    {
      title: 'PRICE',
      dataIndex: 'price',
      key: 'price',
      width: 100,
      render: (price, record) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {record.discountPrice ? (
            <>
              <span style={{ color: 'red', fontWeight: 'bold' }}>{formatPrice(record.discountPrice)}</span>
              <span style={{ textDecoration: 'line-through', fontSize: '11px', color: '#888' }}>{formatPrice(price)}</span>
            </>
          ) : (
            <span>{formatPrice(price)}</span>
          )}
        </div>
      )
    },
    {
      title: 'STOCK',
      dataIndex: 'stock',
      key: 'stock',
      width: 90,
      render: (stock) => (
        <span style={{ color: stock <= 5 ? 'red' : 'inherit', fontWeight: stock <= 5 ? 'bold' : 'normal' }}>
          {stock} pcs
        </span>
      )
    },
    {
      title: 'ACTIONS',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space size={12}>
          <Button 
            type="text" 
            icon={<Edit size={16} />} 
            onClick={() => handleOpenEditModal(record)} 
            title="Edit"
          />
          <Popconfirm
            title="Delete product?"
            description="Are you sure you want to delete this product?"
            onConfirm={() => handleDelete(record.id)}
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
          >
            <Button 
              type="text" 
              danger 
              icon={<Trash2 size={16} />} 
              title="Delete"
            />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase' }}>
            PRODUCT CATALOG
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Create, read, update, and delete e-commerce pieces.</p>
        </div>
        
        <Button 
          type="primary" 
          icon={<Plus size={16} style={{ marginRight: '8px' }} />} 
          onClick={handleOpenAddModal}
          style={{ height: '40px' }}
        >
          ADD PRODUCT
        </Button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><Spin size="large" /></div>
      ) : (
        <Table
          dataSource={products}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 8 }}
          scroll={{ x: true }}
        />
      )}

      {/* Edit/Create Modal */}
      <Modal
        title={editingProduct ? 'EDIT PRODUCT DETAILS' : 'CREATE NEW PRODUCT'}
        open={isModalOpen}
        onOk={handleModalSubmit}
        onCancel={() => setIsModalOpen(false)}
        width={720}
        okText={editingProduct ? 'Save Changes' : 'Create Product'}
        cancelText="Cancel"
      >
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: '20px' }}
        >
          <Form.Item name="title" label="PRODUCT TITLE" rules={[{ required: true, message: 'Please input product title!' }]}>
            <Input />
          </Form.Item>
          
          <Row gutter={16}>
            <Col xs={24} sm={8}>
              <Form.Item name="price" label="BASE PRICE ($)" rules={[{ required: true, message: 'Required' }]}>
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item name="discountPrice" label="DISCOUNTED PRICE ($)">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item name="stock" label="STOCK COUNT" rules={[{ required: true, message: 'Required' }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item name="category" label="CATEGORY" rules={[{ required: true, message: 'Required' }]}>
                <Select placeholder="Select category">
                  <Option value="Dresses">Dresses</Option>
                  <Option value="Outerwear">Outerwear</Option>
                  <Option value="Footwear">Footwear</Option>
                  <Option value="Bags">Bags</Option>
                  <Option value="Knitwear">Knitwear</Option>
                  <Option value="Accessories">Accessories</Option>
                  <Option value="Tops">Tops</Option>
                  <Option value="Trousers">Trousers</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="brand" label="BRAND" rules={[{ required: true, message: 'Required' }]}>
                <Select placeholder="Select brand">
                  <Option value="Zara">Zara</Option>
                  <Option value="H&M">H&M</Option>
                  <Option value="Mango">Mango</Option>
                  <Option value="Pull&Bear">Pull&Bear</Option>
                  <Option value="Bershka">Bershka</Option>
                  <Option value="Massimo Dutti">Massimo Dutti</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="description" label="DESCRIPTION" rules={[{ required: true, message: 'Required' }]}>
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item name="images" label="IMAGE URL(S)" help="Comma-separated image URLs (e.g. url1, url2)">
            <Input placeholder="https://images.unsplash.com/... , https://images.unsplash.com/..." />
          </Form.Item>

          <Form.Item name="colors" label="COLOR BUBBLES" help="Comma-separated color names (e.g. Black, White, Sage)">
            <Input placeholder="Black, White, Cream" />
          </Form.Item>

          <Form.Item name="sizes" label="AVAILABLE SIZES" rules={[{ required: true, message: 'Select at least one size!' }]}>
            <Checkbox.Group>
              <Checkbox value="XS">XS</Checkbox>
              <Checkbox value="S">S</Checkbox>
              <Checkbox value="M">M</Checkbox>
              <Checkbox value="L">L</Checkbox>
              <Checkbox value="XL">XL</Checkbox>
              <Checkbox value="One Size">One Size</Checkbox>
              <Checkbox value="36">36</Checkbox>
              <Checkbox value="37">37</Checkbox>
              <Checkbox value="38">38</Checkbox>
              <Checkbox value="39">39</Checkbox>
              <Checkbox value="40">40</Checkbox>
              <Checkbox value="41">41</Checkbox>
            </Checkbox.Group>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminProducts;

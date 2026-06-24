import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Steps, Form, Input, Button, Divider, Result, Row, Col } from 'antd';
import { CreditCard, Truck, ClipboardList, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [shippingDetails, setShippingDetails] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  const [shippingForm] = Form.useForm();
  const [paymentForm] = Form.useForm();

  // Pricing calculations
  const shippingCost = cartTotal > 150 ? 0 : 15;
  const estimatedTax = cartTotal * 0.08;
  const grandTotal = cartTotal + shippingCost + estimatedTax;

  const handleShippingSubmit = (values) => {
    setShippingDetails(values);
    setCurrentStep(1);
  };

  const handlePaymentSubmit = (values) => {
    // Redact CVV for storage
    const { cvv, ...safePayment } = values;
    setPaymentDetails(safePayment);
    setCurrentStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // Structure order model
      const orderPayload = {
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        items: cartItems,
        subtotal: cartTotal,
        shippingCost,
        tax: estimatedTax,
        totalAmount: grandTotal,
        shippingDetails,
        status: 'processing',
        createdAt: new Date().toISOString()
      };

      const response = await api.post('/orders', orderPayload);
      if (response.data) {
        setOrderId(response.data.id);
        clearCart(); // Reset cart state
        setCurrentStep(3); // Success Screen
        toast.success('Order placed successfully!');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stepsItems = [
    { title: 'SHIPPING', icon: <Truck size={16} /> },
    { title: 'PAYMENT', icon: <CreditCard size={16} /> },
    { title: 'CONFIRM', icon: <ClipboardList size={16} /> },
    { title: 'SUCCESS', icon: <CheckCircle2 size={16} /> }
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
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: 'var(--color-accent)', fontWeight: '600' }}>SECURE CHECKOUT</span>
        <h1 style={{ fontSize: '32px', fontWeight: '300', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '8px' }}>
          COMPLETE ORDER
        </h1>
      </div>

      <div className="container-custom" style={{ marginTop: '40px' }}>
        {/* Cart Validation prior to completion */}
        {cartItems.length === 0 && currentStep !== 3 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <h3 style={{ marginBottom: '16px' }}>Your shopping bag is empty</h3>
            <Button type="primary" onClick={() => navigate('/shop')}>Shop New Releases</Button>
          </div>
        ) : (
          <div>
            {/* Steps Progress bar */}
            <div style={{ maxWidth: '800px', margin: '0 auto 40px' }}>
              <Steps 
                current={currentStep} 
                items={stepsItems}
                className="checkout-steps"
              />
            </div>

            <Row gutter={[40, 32]}>
              {/* Form Content */}
              <Col xs={24} lg={currentStep === 3 ? 24 : 15}>
                
                {/* Step 0: Shipping Info */}
                {currentStep === 0 && (
                  <div style={{ border: '1px solid var(--color-border)', padding: '30px', borderRadius: 'var(--radius-sm)' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px' }}>
                      SHIPPING ADDRESS
                    </h3>
                    <Form
                      form={shippingForm}
                      layout="vertical"
                      onFinish={handleShippingSubmit}
                      initialValues={shippingDetails || { name: user?.name }}
                      requiredMark={false}
                    >
                      <Row gutter={16}>
                        <Col xs={24} md={12}>
                          <Form.Item name="name" label="RECIPIENT NAME" rules={[{ required: true, message: 'Required' }]}>
                            <Input style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Item name="phone" label="PHONE NUMBER" rules={[{ required: true, message: 'Required' }]}>
                            <Input style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                      </Row>
                      <Form.Item name="address" label="STREET ADDRESS" rules={[{ required: true, message: 'Required' }]}>
                        <Input style={{ height: '40px' }} />
                      </Form.Item>
                      <Row gutter={16}>
                        <Col xs={24} md={8}>
                          <Form.Item name="city" label="CITY" rules={[{ required: true, message: 'Required' }]}>
                            <Input style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item name="postalCode" label="POSTAL / ZIP CODE" rules={[{ required: true, message: 'Required' }]}>
                            <Input style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Item name="country" label="COUNTRY" rules={[{ required: true, message: 'Required' }]}>
                            <Input style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                      </Row>
                      <Form.Item style={{ marginTop: '24px' }}>
                        <Button type="primary" htmlType="submit" size="large" block style={{ height: '48px' }}>
                          PROCEED TO PAYMENT <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                        </Button>
                      </Form.Item>
                    </Form>
                  </div>
                )}

                {/* Step 1: Payment Details */}
                {currentStep === 1 && (
                  <div style={{ border: '1px solid var(--color-border)', padding: '30px', borderRadius: 'var(--radius-sm)' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px' }}>
                      PAYMENT CARD DETAILS
                    </h3>
                    <Form
                      form={paymentForm}
                      layout="vertical"
                      onFinish={handlePaymentSubmit}
                      initialValues={paymentDetails}
                      requiredMark={false}
                    >
                      <Form.Item name="cardholder" label="CARDHOLDER NAME" rules={[{ required: true, message: 'Required' }]}>
                        <Input placeholder="e.g. JANE DOE" style={{ height: '40px' }} />
                      </Form.Item>
                      <Form.Item 
                        name="cardNumber" 
                        label="CARD NUMBER" 
                        rules={[
                          { required: true, message: 'Required' },
                          { len: 16, message: 'Must be exactly 16 digits' }
                        ]}
                      >
                        <Input placeholder="1234567890123456" maxLength={16} style={{ height: '40px' }} />
                      </Form.Item>
                      <Row gutter={16}>
                        <Col xs={12}>
                          <Form.Item name="expiry" label="EXPIRY DATE" rules={[{ required: true, message: 'Required' }]}>
                            <Input placeholder="MM/YY" maxLength={5} style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                        <Col xs={12}>
                          <Form.Item 
                            name="cvv" 
                            label="CVV" 
                            rules={[
                              { required: true, message: 'Required' },
                              { len: 3, message: '3 digits' }
                            ]}
                          >
                            <Input.Password placeholder="123" maxLength={3} style={{ height: '40px' }} />
                          </Form.Item>
                        </Col>
                      </Row>
                      
                      <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                        <Button size="large" onClick={() => setCurrentStep(0)} style={{ height: '48px', flex: 1 }}>
                          <ArrowLeft size={14} style={{ marginRight: '8px' }} /> BACK
                        </Button>
                        <Button type="primary" htmlType="submit" size="large" style={{ height: '48px', flex: 2 }}>
                          REVIEW DETAILS <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                        </Button>
                      </div>
                    </Form>
                  </div>
                )}

                {/* Step 2: Confirm Order */}
                {currentStep === 2 && (
                  <div style={{ border: '1px solid var(--color-border)', padding: '30px', borderRadius: 'var(--radius-sm)' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px' }}>
                      REVIEW YOUR SELECTIONS
                    </h3>

                    {/* Summary Columns */}
                    <Row gutter={[24, 24]}>
                      <Col xs={24} md={12}>
                        <h4 style={{ fontSize: '11px', color: 'var(--color-text-muted)', letterSpacing: '1px', marginBottom: '8px' }}>DELIVER TO</h4>
                        <p style={{ fontSize: '13px', lineHeight: '1.6' }}>
                          <strong>{shippingDetails?.name}</strong>
                          <br />{shippingDetails?.address}
                          <br />{shippingDetails?.city}, {shippingDetails?.postalCode}
                          <br />{shippingDetails?.country}
                          <br />Phone: {shippingDetails?.phone}
                        </p>
                      </Col>
                      <Col xs={24} md={12}>
                        <h4 style={{ fontSize: '11px', color: 'var(--color-text-muted)', letterSpacing: '1px', marginBottom: '8px' }}>BILLING METHOD</h4>
                        <p style={{ fontSize: '13px', lineHeight: '1.6' }}>
                          <strong>Credit Card</strong>
                          <br />Holder: {paymentDetails?.cardholder}
                          <br />Card: **** **** **** {paymentDetails?.cardNumber?.slice(-4)}
                          <br />Expires: {paymentDetails?.expiry}
                        </p>
                      </Col>
                    </Row>

                    <Divider style={{ margin: '24px 0' }} />

                    <div style={{ display: 'flex', gap: '16px' }}>
                      <Button size="large" onClick={() => setCurrentStep(1)} style={{ height: '48px', flex: 1 }}>
                        <ArrowLeft size={14} style={{ marginRight: '8px' }} /> EDIT
                      </Button>
                      <Button 
                        type="primary" 
                        size="large" 
                        loading={loading}
                        onClick={handlePlaceOrder}
                        style={{ height: '48px', flex: 2 }}
                      >
                        SUBMIT ORDER & PAY
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Success Screen */}
                {currentStep === 3 && (
                  <Result
                    status="success"
                    title="THANK YOU FOR YOUR ORDER!"
                    subTitle={`Order #${orderId} has been successfully generated. We will notify you when your items are shipped.`}
                    extra={[
                      <Button type="primary" size="large" key="shop" onClick={() => navigate('/shop')} style={{ height: '44px' }}>
                        CONTINUE SHOPPING
                      </Button>,
                      <Button size="large" key="profile" onClick={() => navigate('/profile')} style={{ height: '44px' }}>
                        VIEW ORDER HISTORY
                      </Button>
                    ]}
                    style={{ border: '1px solid var(--color-border)', padding: '50px 30px', backgroundColor: 'var(--color-bg-alt)' }}
                  />
                )}
              </Col>

              {/* Right Side Order Items Summary (Hidden on Success step) */}
              {currentStep !== 3 && (
                <Col xs={24} lg={9}>
                  <div style={{ backgroundColor: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', padding: '24px' }}>
                    <h3 style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
                      YOUR SELECTIONS ({cartItems.length})
                    </h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '240px', overflowY: 'auto', marginBottom: '20px' }} className="no-scrollbar">
                      {cartItems.map((item) => (
                        <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <img src={item.image} alt={item.title} style={{ width: '45px', height: '60px', objectFit: 'cover' }} />
                          <div style={{ flex: 1, fontSize: '12px' }}>
                            <h4 style={{ fontWeight: '500', margin: 0 }}>{item.title}</h4>
                            <span style={{ color: 'var(--color-text-muted)' }}>{item.size} / {item.color} x{item.quantity}</span>
                          </div>
                          <span style={{ fontSize: '12px', fontWeight: '600' }}>{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    <Divider style={{ margin: '12px 0' }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
                        <span>Subtotal</span>
                        <span>{formatPrice(cartTotal)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
                        <span>Shipping</span>
                        <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
                        <span>Estimated Tax</span>
                        <span>{formatPrice(estimatedTax)}</span>
                      </div>
                      <Divider style={{ margin: '6px 0' }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: '700' }}>
                        <span>TOTAL DUE</span>
                        <span>{formatPrice(grandTotal)}</span>
                      </div>
                    </div>
                  </div>
                </Col>
              )}
            </Row>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;

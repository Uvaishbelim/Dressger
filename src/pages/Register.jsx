import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Form, Input, Button } from 'antd';
import { User, Mail, Lock } from 'lucide-react';
import { toast } from 'react-toastify';

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    const { name, email, password } = values;
    const result = await register(name, email, password);

    if (result.success) {
      toast.success('Registration successful! Welcome to Dressger.');
      navigate('/');
    } else {
      toast.error(result.message || 'Registration failed.');
    }
  };

  return (
    <div style={{ backgroundColor: '#fff', padding: '10px 0' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '400', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Create Account
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '300' }}>
          Register to complete orders and track shipping
        </p>
      </div>

      <Form
        name="register_form"
        onFinish={onFinish}
        layout="vertical"
        requiredMark={false}
      >
        <Form.Item
          name="name"
          label={<span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1px' }}>FULL NAME</span>}
          rules={[{ required: true, message: 'Please input your full name!' }]}
        >
          <Input 
            prefix={<User size={16} color="var(--color-text-muted)" style={{ marginRight: '6px' }} />} 
            placeholder="e.g. Jane Doe"
            style={{ height: '42px' }}
          />
        </Form.Item>

        <Form.Item
          name="email"
          label={<span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1px' }}>EMAIL ADDRESS</span>}
          rules={[
            { required: true, message: 'Please input your email!' },
            { type: 'email', message: 'Please enter a valid email!' }
          ]}
        >
          <Input 
            prefix={<Mail size={16} color="var(--color-text-muted)" style={{ marginRight: '6px' }} />} 
            placeholder="e.g. jane@example.com"
            style={{ height: '42px' }}
          />
        </Form.Item>

        <Form.Item
          name="password"
          label={<span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1px' }}>PASSWORD</span>}
          rules={[
            { required: true, message: 'Please input your password!' },
            { min: 6, message: 'Password must be at least 6 characters long!' }
          ]}
        >
          <Input.Password 
            prefix={<Lock size={16} color="var(--color-text-muted)" style={{ marginRight: '6px' }} />} 
            placeholder="••••••••"
            style={{ height: '42px' }}
          />
        </Form.Item>

        <Form.Item style={{ marginTop: '30px' }}>
          <Button 
            type="primary" 
            htmlType="submit" 
            loading={loading}
            block
            style={{ height: '46px', fontSize: '12px', letterSpacing: '1.5px' }}
          >
            CREATE ACCOUNT
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--color-text-muted)' }}>
        Already have an account?{' '}
        <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'underline' }}>
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Register;

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Form, Input, Button, Checkbox } from 'antd';
import { Mail, Lock } from 'lucide-react';
import { toast } from 'react-toastify';

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form] = Form.FormInstance ? Form.useForm() : [null]; // AntD Form hook

  // Determine redirection path (redirect back to protected route if one was requested)
  const from = location.state?.from?.pathname || '/';

  const onFinish = async (values) => {
    const { email, password } = values;
    const result = await login(email, password);

    if (result.success) {
      toast.success('Welcome back to Dressger!');
      navigate(from, { replace: true });
    } else {
      toast.error(result.message || 'Login failed. Please verify credentials.');
    }
  };

  return (
    <div style={{ backgroundColor: '#fff', padding: '10px 0' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '400', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Sign In
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '300' }}>
          Access your e-commerce profile dashboard
        </p>
      </div>

      <Form
        name="login_form"
        onFinish={onFinish}
        layout="vertical"
        requiredMark={false}
      >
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
            placeholder="e.g. customer@dressger.com"
            style={{ height: '42px' }}
          />
        </Form.Item>

        <Form.Item
          name="password"
          label={<span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '1px' }}>PASSWORD</span>}
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password 
            prefix={<Lock size={16} color="var(--color-text-muted)" style={{ marginRight: '6px' }} />} 
            placeholder="••••••••"
            style={{ height: '42px' }}
          />
        </Form.Item>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox style={{ fontSize: '12px' }}>Remember me</Checkbox>
          </Form.Item>
          <a href="#" style={{ fontSize: '12px', color: 'var(--color-accent)' }}>Forgot password?</a>
        </div>

        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            loading={loading}
            block
            style={{ height: '46px', fontSize: '12px', letterSpacing: '1.5px' }}
          >
            SIGN IN
          </Button>
        </Form.Item>
      </Form>

      {/* Info helper box to test */}
      <div style={{ padding: '12px', backgroundColor: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '24px', lineHeight: '1.5' }}>
        <strong>Mock Accounts for Testing:</strong>
        <br />• Customer: <code>customer@dressger.com</code> / <code>customerpassword</code>
        <br />• Admin: <code>admin@dressger.com</code> / <code>adminpassword</code>
      </div>

      <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--color-text-muted)' }}>
        Don't have an account?{' '}
        <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'underline' }}>
          Register now
        </Link>
      </div>
    </div>
  );
};

export default Login;

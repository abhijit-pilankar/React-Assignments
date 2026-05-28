import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { Alert, Button, Card, Form, Input, Layout, Typography } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { login } from '../services/api';
import { loginSuccess } from '../store/authSlice';
import { getLoginErrorMessage } from '../utils/loginErrors';

const { Content } = Layout;
const { Title } = Typography;

function LoginPage() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/dashboard';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (values) => {
    setLoading(true);
    setError('');
    try {
      const data = await login(values.username, values.password);
      const token = data.access_token || data.token || data.accessToken;
      if (!token) {
        setError('Invalid Login');
        return;
      }
      dispatch(loginSuccess(token));
    } catch (err) {
      setError(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout className="login-layout">
      <Content className="login-content">
        <Card className="login-card">
          <Title level={3} className="text-center">
            Sign In
          </Title>
          {error && (
            <Alert title={error} type="error" showIcon className="mb-3" data-testid="login-error" />
          )}
          <Form layout="vertical" onFinish={handleSubmit} data-testid="login-form">
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: 'Please enter username' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Username" />
            </Form.Item>
            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Password" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading}>
                Login
              </Button>
            </Form.Item>
          </Form>
          {process.env.VITE_MOCK_AUTH === 'true' && (
            <Alert
              type="info"
              title="Mock auth enabled: use username user / password password"
              showIcon
            />
          )}
        </Card>
      </Content>
    </Layout>
  );
}

export default LoginPage;

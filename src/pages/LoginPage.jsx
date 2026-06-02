import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { Alert, Button, Card, Form, Input, Layout, Typography } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { clearAuthError, loginUser } from '../store/authSlice';

const { Content } = Layout;
const { Title } = Typography;

function LoginPage() {
  const dispatch = useDispatch();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const location = useLocation();
  const [form] = Form.useForm();

  const from = location.state?.from?.pathname || '/dashboard';
  const errorId = 'login-error-message';

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (values) => {
    dispatch(loginUser(values));
  };

  return (
    <Layout className="login-layout">
      <Content className="login-content">
        <Card className="login-card">
          <Title level={3} className="text-center">
            Sign In
          </Title>
          {error && (
            <Alert
              id={errorId}
              title={error}
              type="error"
              showIcon
              className="mb-3"
              data-testid="login-error"
              role="alert"
            />
          )}
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            data-testid="login-form"
            aria-describedby={error ? errorId : undefined}
          >
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: 'Please enter username' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Username" autoComplete="username" />
            </Form.Item>
            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Password"
                autoComplete="current-password"
              />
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

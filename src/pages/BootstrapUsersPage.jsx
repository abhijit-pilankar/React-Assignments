import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Button, Layout, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Container, Row } from 'react-bootstrap';
import LoadingSpinner from '../components/LoadingSpinner';
import UserCardBootstrap from '../components/UserCardBootstrap';
import { loadUsers } from '../store/usersSlice';

const { Header, Content } = Layout;
const { Title } = Typography;

/** Assignment 1 — Bootstrap card grid (separate route; no duplicate Ant list). */
function BootstrapUsersPage() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(loadUsers());
  }, [dispatch]);

  if (loading && users.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Link to="/dashboard">
          <Button type="link" icon={<ArrowLeftOutlined />} className="back-link-btn">
            Back to Dashboard
          </Button>
        </Link>
      </Header>
      <Content className="dashboard-content">
        <Title level={4}>User Profiles (Bootstrap — Assignment 1)</Title>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <Container>
          <Row xs={1} className="g-4 bootstrap-grid">
            {users.map((user) => (
              <UserCardBootstrap key={user.id} user={user} />
            ))}
          </Row>
        </Container>
      </Content>
    </Layout>
  );
}

export default BootstrapUsersPage;

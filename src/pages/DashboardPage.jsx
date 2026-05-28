import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Button, Col, Layout, Row, Space, Typography } from 'antd';
import { LogoutOutlined, TeamOutlined } from '@ant-design/icons';
import { Container, Row as BootstrapRow } from 'react-bootstrap';
import LoadingSpinner from '../components/LoadingSpinner';
import UserTile from '../components/UserTile';
import UserCardBootstrap from '../components/UserCardBootstrap';
import EditUserModal from '../components/EditUserModal';
import { logout } from '../store/authSlice';
import { loadUsers, updateUser, deleteUser, clearUsers } from '../store/usersSlice';
import { useNavigate } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title } = Typography;

function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: users, loading, error } = useSelector((state) => state.users);
  const [editingUser, setEditingUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    dispatch(loadUsers());
    return () => {
      dispatch(clearUsers());
    };
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearUsers());
    navigate('/login');
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleSave = (updatedUser) => {
    dispatch(updateUser(updatedUser));
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleDelete = (userId) => {
    dispatch(deleteUser(userId));
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Space className="header-inner" align="center">
          <TeamOutlined className="header-icon" />
          <Title level={4} className="header-title">
            User Profiles Dashboard
          </Title>
          <Button
            type="primary"
            danger
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            data-testid="logout-button"
          >
            Logout
          </Button>
        </Space>
      </Header>
      <Content className="dashboard-content">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="assignment-section d-none d-lg-block">
          <Title level={5}>Assignment 1 view (Bootstrap cards)</Title>
          <Container>
            <BootstrapRow xs={1} className="g-4 bootstrap-grid">
              {users.map((user) => (
                <UserCardBootstrap key={`bootstrap-${user.id}`} user={user} />
              ))}
            </BootstrapRow>
          </Container>
        </div>
        <Title level={5} className="section-title">
          User Profiles (Assignment 2 - Ant Design)
        </Title>
        <Row gutter={[16, 16]} className="user-tiles-grid">
          {users.map((user) => (
            <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
              <UserTile user={user} onEdit={handleEdit} onDelete={handleDelete} />
            </Col>
          ))}
        </Row>
        {users.length === 0 && !error && (
          <p className="text-center text-muted">No users to display.</p>
        )}
        <p className="hint-text">
          Click a card to view full profile. Assignment 1 demo:{' '}
          <Link to={users[0] ? `/users/${users[0].id}` : '#'}>open first profile</Link>
        </p>
      </Content>
      <EditUserModal
        open={modalOpen}
        user={editingUser}
        onCancel={() => {
          setModalOpen(false);
          setEditingUser(null);
        }}
        onSave={handleSave}
      />
    </Layout>
  );
}

export default DashboardPage;

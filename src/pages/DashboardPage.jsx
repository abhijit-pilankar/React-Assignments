import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Col, Layout, Row, Space, Typography } from 'antd';
import { LogoutOutlined, TeamOutlined } from '@ant-design/icons';
import LoadingSpinner from '../components/LoadingSpinner';
import UserTile from '../components/UserTile';
import EditUserModal from '../components/EditUserModal';
import { logout } from '../store/authSlice';
import { loadUsers, updateUser, deleteUser, clearUsers } from '../store/usersSlice';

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

  if (loading && users.length === 0) {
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
          <Space>
            <Link to="/dashboard/bootstrap">
              <Button type="default">Assignment 1 (Bootstrap)</Button>
            </Link>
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
        </Space>
      </Header>
      <Content className="dashboard-content">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <Title level={5} className="section-title">
          User Profiles (Ant Design)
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

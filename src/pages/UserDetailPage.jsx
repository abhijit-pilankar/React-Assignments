import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button, Card, Descriptions, Layout, Typography } from 'antd';
import LoadingSpinner from '../components/LoadingSpinner';
import UserProfileHeader from '../components/UserProfileHeader';
import { loadUserById } from '../store/usersSlice';
import { formatAddress } from '../utils/avatar';

const { Header, Content } = Layout;
const { Title } = Typography;

function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.list);
  const { detailLoading, detailError } = useSelector((state) => state.users);

  const user = users.find((item) => String(item.id) === String(id));

  useEffect(() => {
    dispatch(loadUserById(id));
  }, [dispatch, id]);

  if ((detailLoading && !user) || (!user && !detailError)) {
    return <LoadingSpinner label="Loading profile..." />;
  }

  if (!user) {
    return (
      <Layout className="app-layout">
        <Content className="detail-content">
          <Card>
            <Title level={4}>User not found</Title>
            {detailError && <Typography.Text type="danger">{detailError}</Typography.Text>}
            <Button type="link" onClick={() => navigate('/dashboard')}>
              Back to dashboard
            </Button>
          </Card>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Button type="link" icon={<ArrowLeftOutlined />} onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </Header>
      <Content className="detail-content">
        <Card className="profile-card" data-testid="user-profile">
          <UserProfileHeader user={user} />
          <Descriptions bordered column={1} size="middle">
            <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
            <Descriptions.Item label="Phone">{user.phone}</Descriptions.Item>
            <Descriptions.Item label="Website">
              <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                {user.website}
              </a>
            </Descriptions.Item>
            <Descriptions.Item label="Address">{formatAddress(user.address)}</Descriptions.Item>
            <Descriptions.Item label="Company">{user.company?.name}</Descriptions.Item>
          </Descriptions>
          <Link to="/dashboard" className="mt-3 d-inline-block">
            Return to all users
          </Link>
        </Card>
      </Content>
    </Layout>
  );
}

export default UserDetailPage;

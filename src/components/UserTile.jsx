import { DeleteOutlined, EditOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Card, Popconfirm, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { getAvatarUrl, formatAddress } from '../utils/avatar';

const { Text, Paragraph } = Typography;

function UserTile({ user, onEdit, onDelete }) {
  const navigate = useNavigate();

  return (
    <Card
      hoverable
      className="user-tile"
      onClick={() => navigate(`/users/${user.id}`)}
      cover={
        <div className="tile-avatar-wrapper">
          <Avatar size={96} src={getAvatarUrl(user.username)} icon={<UserOutlined />} />
        </div>
      }
      actions={[
        <Button
          key="edit"
          type="text"
          icon={<EditOutlined />}
          onClick={(e) => {
            e.stopPropagation();
            onEdit(user);
          }}
        >
          Edit
        </Button>,
        <Popconfirm
          key="delete"
          title="Delete this user?"
          onConfirm={(e) => {
            e?.stopPropagation();
            onDelete(user.id);
          }}
          onCancel={(e) => e?.stopPropagation()}
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={(e) => e.stopPropagation()}
          >
            Delete
          </Button>
        </Popconfirm>,
      ]}
    >
      <Card.Meta title={user.name} description={`@${user.username}`} />
      <Paragraph className="tile-details" ellipsis={{ rows: 4 }}>
        <Text type="secondary">Email: {user.email}</Text>
        <br />
        <Text type="secondary">Phone: {user.phone}</Text>
        <br />
        <Text type="secondary">Address: {formatAddress(user.address)}</Text>
        <br />
        <Text type="secondary">Website: {user.website}</Text>
        <br />
        <Text type="secondary">Company: {user.company?.name}</Text>
      </Paragraph>
    </Card>
  );
}

export default UserTile;

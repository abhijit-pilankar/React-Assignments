import PropTypes from 'prop-types';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Card, Popconfirm, Typography } from 'antd';
import { Link } from 'react-router-dom';
import { formatAddress, getAvatarUrl } from '../utils/avatar';
import { UserHandlersShape, UserShape } from '../types/userPropTypes';

const { Text, Paragraph } = Typography;

function UserTile({ user, onEdit, onDelete }) {
  const profileUrl = `/users/${user.id}`;

  return (
    <Card
      hoverable
      className="user-tile"
      actions={[
        <Button
          key="edit"
          type="text"
          icon={<EditOutlined />}
          onClick={() => onEdit(user)}
          aria-label={`Edit ${user.name}`}
        >
          Edit
        </Button>,
        <Popconfirm
          key="delete"
          title="Delete this user?"
          onConfirm={() => onDelete(user.id)}
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            aria-label={`Delete ${user.name}`}
          >
            Delete
          </Button>
        </Popconfirm>,
      ]}
    >
      <Link to={profileUrl} className="user-tile-link" aria-label={`View profile for ${user.name}`}>
        <div className="tile-avatar-wrapper">
          <img
            src={getAvatarUrl(user.username)}
            alt={`${user.name} avatar`}
            className="tile-avatar-image"
            width={96}
            height={96}
          />
        </div>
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
      </Link>
    </Card>
  );
}

UserTile.propTypes = {
  user: UserShape.isRequired,
  ...UserHandlersShape,
};

export default UserTile;

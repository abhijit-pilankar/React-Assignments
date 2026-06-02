import PropTypes from 'prop-types';
import { Typography } from 'antd';
import { getAvatarUrl } from '../utils/avatar';
import { UserShape } from '../types/userPropTypes';

const { Title } = Typography;

function UserProfileHeader({ user }) {
  return (
    <div className="profile-header">
      <img
        src={getAvatarUrl(user.username)}
        alt={`${user.name} avatar`}
        className="profile-avatar-image"
        width={120}
        height={120}
      />
      <div>
        <Title level={2}>{user.name}</Title>
        <Typography.Text type="secondary">@{user.username}</Typography.Text>
      </div>
    </div>
  );
}

UserProfileHeader.propTypes = {
  user: UserShape.isRequired,
};

export default UserProfileHeader;

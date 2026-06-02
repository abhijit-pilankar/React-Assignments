import PropTypes from 'prop-types';
import { Card, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatAddress, getAvatarUrl } from '../utils/avatar';
import { UserShape } from '../types/userPropTypes';

function UserCardBootstrap({ user }) {
  return (
    <Col xs={12} sm={6} lg={4} className="mb-4">
      <Link
        to={`/users/${user.id}`}
        className="user-card-link"
        aria-label={`View profile for ${user.name}`}
      >
        <Card className="h-100 shadow-sm user-card">
          <Card.Body className="text-center">
            <img
              src={getAvatarUrl(user.username)}
              alt={`${user.name} avatar`}
              className="user-avatar mb-3"
            />
            <Card.Title>{user.name}</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">@{user.username}</Card.Subtitle>
            <Card.Text className="small text-start">
              <strong>Email:</strong> {user.email}
              <br />
              <strong>Phone:</strong> {user.phone}
              <br />
              <strong>Address:</strong> {formatAddress(user.address)}
              <br />
              <strong>Website:</strong> {user.website}
              <br />
              <strong>Company:</strong> {user.company?.name}
            </Card.Text>
          </Card.Body>
        </Card>
      </Link>
    </Col>
  );
}

UserCardBootstrap.propTypes = {
  user: UserShape.isRequired,
};

export default UserCardBootstrap;

import PropTypes from 'prop-types';

export const AddressShape = PropTypes.shape({
  street: PropTypes.string,
  suite: PropTypes.string,
  city: PropTypes.string,
  zipcode: PropTypes.string,
});

export const CompanyShape = PropTypes.shape({
  name: PropTypes.string,
});

export const UserShape = PropTypes.shape({
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  username: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string,
  website: PropTypes.string,
  address: AddressShape,
  company: CompanyShape,
});

export const UserHandlersShape = {
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

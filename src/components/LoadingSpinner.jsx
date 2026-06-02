import PropTypes from 'prop-types';
import './LoadingSpinner.css';

function LoadingSpinner({ label = 'Loading users...' }) {
  return (
    <div
      className="loading-container"
      data-testid="loading-spinner"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="spinner" aria-hidden="true">
        <div className="bounce1" />
        <div className="bounce2" />
        <div className="bounce3" />
      </div>
      <p className="loading-label">{label}</p>
      <span className="visually-hidden">{label}</span>
    </div>
  );
}

LoadingSpinner.propTypes = {
  label: PropTypes.string,
};

export default LoadingSpinner;

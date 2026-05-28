import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container" data-testid="loading-spinner">
      <div className="spinner">
        <div className="bounce1" />
        <div className="bounce2" />
        <div className="bounce3" />
      </div>
      <p>Loading users...</p>
    </div>
  );
}

export default LoadingSpinner;

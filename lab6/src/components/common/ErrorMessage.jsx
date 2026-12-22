import Button from '../../ui/atoms/Button.jsx';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="empty-state" role="alert">
      <p>{message}</p>
      <Button variant="primary" onClick={onRetry}>
        Спробувати ще раз
      </Button>
    </div>
  );
}

export default ErrorMessage;

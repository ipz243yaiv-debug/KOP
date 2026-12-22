import '../atoms/ui.css';

function Table({ children, variant = 'default', className = '', ...props }) {
  return <div className="table-scroll"><table className={`ui-table ui-table--${variant} ${className}`} {...props}>{children}</table></div>;
}
export default Table;

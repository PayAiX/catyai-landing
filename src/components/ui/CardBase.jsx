export default function CardBase({ children, className = '', as = 'div', ...rest }) {
  const Tag = as
  return (
    <Tag className={`ds-card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

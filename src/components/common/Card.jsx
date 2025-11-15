/**
 * Card - iOS-style card component
 */

import PropTypes from 'prop-types';

const Card = ({ 
  children, 
  className = '',
  onClick,
  hoverable = false,
  ...props 
}) => {
  const hoverClass = hoverable ? 'cursor-pointer hover:shadow-lg transition-shadow' : '';
  const cardClass = `card-ios ${hoverClass} ${className}`.trim();

  return (
    <div
      className={cardClass}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  onClick: PropTypes.func,
  hoverable: PropTypes.bool,
};

export default Card;

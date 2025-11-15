/**
 * Select - iOS-style select/dropdown component
 */

import PropTypes from 'prop-types';
import { forwardRef } from 'react';

const Select = forwardRef(({ 
  label,
  error,
  options = [],
  placeholder,
  required = false,
  disabled = false,
  className = '',
  containerClassName = '',
  ...props 
}, ref) => {
  const selectClass = `input-ios ${error ? 'border-red-500' : ''} ${disabled ? 'bg-gray-100' : ''} ${className}`.trim();
  
  return (
    <div className={`input-container ${containerClassName}`.trim()}>
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="text-red-500 ms-1">*</span>}
        </label>
      )}
      <select
        ref={ref}
        disabled={disabled}
        className={selectClass}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option, index) => (
          <option 
            key={option.value || index} 
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <span className="input-error">{error}</span>
      )}
    </div>
  );
});

Select.displayName = 'Select';

Select.propTypes = {
  label: PropTypes.string,
  error: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  containerClassName: PropTypes.string,
};

export default Select;

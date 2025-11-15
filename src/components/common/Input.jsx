/**
 * Input - iOS-style input component with label and error handling
 */

import PropTypes from 'prop-types';
import { forwardRef } from 'react';

const Input = forwardRef(({ 
  label,
  error,
  type = 'text',
  required = false,
  disabled = false,
  className = '',
  containerClassName = '',
  ...props 
}, ref) => {
  const inputClass = `input-ios ${error ? 'border-red-500' : ''} ${disabled ? 'bg-gray-100' : ''} ${className}`.trim();
  
  return (
    <div className={`input-container ${containerClassName}`.trim()}>
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="text-red-500 ms-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        disabled={disabled}
        className={inputClass}
        {...props}
      />
      {error && (
        <span className="input-error">{error}</span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

Input.propTypes = {
  label: PropTypes.string,
  error: PropTypes.string,
  type: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  containerClassName: PropTypes.string,
};

export default Input;

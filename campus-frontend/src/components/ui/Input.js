import React, { useState } from 'react';

const Input = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span style={{ color: 'var(--color-error)' }}> *</span>}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`form-input ${error ? 'error' : ''} ${className}`}
          required={required}
          {...props}
        />
        {type === 'password' && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
          >
            {showPassword ? '👁️‍🗨️' : '👁️'}
          </button>
        )}
      </div>
      {error && <p style={{ color: 'var(--color-error)', fontSize: '0.85rem', marginTop: '4px' }}>{error}</p>}
    </div>
  );
};

export default Input;

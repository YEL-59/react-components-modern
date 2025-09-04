import React, { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(({
    type = 'text',
    label,
    error,
    helperText,
    placeholder,
    disabled = false,
    required = false,
    fullWidth = false,
    size = 'medium',
    variant = 'outlined',
    startIcon,
    endIcon,
    className = '',
    ...props
}, ref) => {
    const baseClass = 'input';
    const sizeClass = `input--${size}`;
    const variantClass = `input--${variant}`;
    const fullWidthClass = fullWidth ? 'input--full-width' : '';
    const errorClass = error ? 'input--error' : '';
    const disabledClass = disabled ? 'input--disabled' : '';

    const inputClasses = [
        baseClass,
        sizeClass,
        variantClass,
        fullWidthClass,
        errorClass,
        disabledClass,
        className
    ].filter(Boolean).join(' ');

    const inputId = props.id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className="input-wrapper">
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}

            <div className="input-container">
                {startIcon && (
                    <span className="input-icon input-icon--start">{startIcon}</span>
                )}

                <input
                    ref={ref}
                    id={inputId}
                    type={type}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    className={inputClasses}
                    {...props}
                />

                {endIcon && (
                    <span className="input-icon input-icon--end">{endIcon}</span>
                )}
            </div>

            {error && (
                <span className="input-error-text">{error}</span>
            )}

            {helperText && !error && (
                <span className="input-helper-text">{helperText}</span>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;

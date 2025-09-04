import React from 'react';
import { Spinner } from '../Spinner';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    fullWidth = false,
    icon,
    iconPosition = 'left',
    onClick,
    type = 'button',
    className = '',
    ...props
}) => {
    const baseClass = 'btn';
    const variantClass = `btn--${variant}`;
    const sizeClass = `btn--${size}`;
    const fullWidthClass = fullWidth ? 'btn--full-width' : '';
    const loadingClass = loading ? 'btn--loading' : '';
    const disabledClass = (disabled || loading) ? 'btn--disabled' : '';

    const classes = [
        baseClass,
        variantClass,
        sizeClass,
        fullWidthClass,
        loadingClass,
        disabledClass,
        className
    ].filter(Boolean).join(' ');

    const handleClick = (e) => {
        if (disabled || loading) {
            e.preventDefault();
            return;
        }
        onClick?.(e);
    };

    return (
        <button
            type={type}
            className={classes}
            onClick={handleClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <Spinner size="small" className="btn__spinner" />}

            {!loading && icon && iconPosition === 'left' && (
                <span className="btn__icon btn__icon--left">{icon}</span>
            )}

            <span className="btn__content">{children}</span>

            {!loading && icon && iconPosition === 'right' && (
                <span className="btn__icon btn__icon--right">{icon}</span>
            )}
        </button>
    );
};

export default Button;

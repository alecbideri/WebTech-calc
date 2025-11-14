// src/components/Button.jsx
import React from 'react';

const Button = ({ value, onClick, className = '', span = 1 }) => (
    <button
        onClick={onClick}
        className={`h-16 text-xl font-medium rounded-lg transition-all active:scale-95 ${
            span === 2 ? 'col-span-2' : ''
        } ${className}`}
    >
        {value}
    </button>
);

export default Button;

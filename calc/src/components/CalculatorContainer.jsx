// src/components/CalculatorContainer.jsx
import React from 'react';

const CalculatorContainer = ({ children }) => (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="w-full max-w-sm bg-gray-950 rounded-3xl shadow-2xl p-6">
            {children}
        </div>
    </div>
);

export default CalculatorContainer;

// src/components/Display.jsx
import React from 'react';

const Display = ({ value }) => (
    <div className="bg-gray-900 rounded-2xl p-6 mb-6">
        <div className="text-right text-5xl font-light text-white overflow-hidden">
            {value}
        </div>
    </div>
);

export default Display;

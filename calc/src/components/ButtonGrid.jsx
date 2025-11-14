// src/components/ButtonGrid.jsx
import React from 'react';
import Button from './Button';

const ButtonGrid = ({ onNumber, onOperation, onEquals, onClear, onDecimal, onToggleSign, onPercent }) => {
    const numberBtnClass = "bg-gray-700 hover:bg-gray-600 text-white";
    const operatorBtnClass = "bg-orange-500 hover:bg-orange-400 text-white";
    const functionBtnClass = "bg-gray-600 hover:bg-gray-500 text-white";

    return (
        <div className="grid grid-cols-4 gap-3">
            <Button value="AC" onClick={onClear} className={functionBtnClass} />
            <Button value="±" onClick={onToggleSign} className={functionBtnClass} />
            <Button value="%" onClick={onPercent} className={functionBtnClass} />
            <Button value="÷" onClick={() => onOperation('÷')} className={operatorBtnClass} />

            <Button value="7" onClick={() => onNumber(7)} className={numberBtnClass} />
            <Button value="8" onClick={() => onNumber(8)} className={numberBtnClass} />
            <Button value="9" onClick={() => onNumber(9)} className={numberBtnClass} />
            <Button value="×" onClick={() => onOperation('×')} className={operatorBtnClass} />

            <Button value="4" onClick={() => onNumber(4)} className={numberBtnClass} />
            <Button value="5" onClick={() => onNumber(5)} className={numberBtnClass} />
            <Button value="6" onClick={() => onNumber(6)} className={numberBtnClass} />
            <Button value="-" onClick={() => onOperation('-')} className={operatorBtnClass} />

            <Button value="1" onClick={() => onNumber(1)} className={numberBtnClass} />
            <Button value="2" onClick={() => onNumber(2)} className={numberBtnClass} />
            <Button value="3" onClick={() => onNumber(3)} className={numberBtnClass} />
            <Button value="+" onClick={() => onOperation('+')} className={operatorBtnClass} />

            <Button value="0" onClick={() => onNumber(0)} className={numberBtnClass} span={2} />
            <Button value="." onClick={onDecimal} className={numberBtnClass} />
            <Button value="=" onClick={onEquals} className={operatorBtnClass} />
        </div>
    );
};

export default ButtonGrid;

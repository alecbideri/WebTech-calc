// src/components/Calculator.jsx
import React from 'react';
import CalculatorContainer from './components/CalculatorContainer.jsx';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';
import { useCalculator } from './components/useCalculator';

const Calculator = () => {
    const {
        display,
        handleNumber,
        handleDecimal,
        handleOperation,
        handleEquals,
        handleClear,
        handleToggleSign,
        handlePercent
    } = useCalculator();

    return (
        <CalculatorContainer>
            <Display value={display} />
            <ButtonGrid
                onNumber={handleNumber}
                onOperation={handleOperation}
                onEquals={handleEquals}
                onClear={handleClear}
                onDecimal={handleDecimal}
                onToggleSign={handleToggleSign}
                onPercent={handlePercent}
            />
        </CalculatorContainer>
    );
};

export default Calculator;

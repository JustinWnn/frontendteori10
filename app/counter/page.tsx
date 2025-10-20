'use client'

import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState<number>(0);

    const handleIncrement = (): void => {
        setCount(currentCount => currentCount + 1);
    };

    const handleDecrement = (): void => {
        setCount(currentCount => currentCount - 1);
    };

    const handleReset = (): void => {
        setCount(0);
    };

    return (
        <div>
            <p>You clicked {count} times</p>
            <button onClick={handleIncrement}>Tambah (+)</button>
            <button onClick={handleDecrement}>Kurang (-)</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    )
}

export default function CounterPage() {
    return (
        <div>
            <h1>Independent Counters</h1>
            <Counter />
            <Counter />
            <Counter />
            <Counter />
        </div>
    )
}


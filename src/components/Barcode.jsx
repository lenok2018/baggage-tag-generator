import React, { useMemo } from 'react';
import './Barcode.css';

function Barcode() {
    const bars = useMemo(() => {
        const result = [];
        for (let i = 0; i < 30; i++) {
            const width = [1, 2, 3][Math.floor(Math.random() * 3)];
            const gap = [1, 2][Math.floor(Math.random() * 2)];
            result.push({ width, gap });
        }
        return result;
    }, []);

    return (
        <div className="barcode" data-testid="tag-barcode">
            {bars.map((bar, index) => (
                <div
                    key={index}
                    className="barcode-bar"
                    style={{
                        width: `${bar.width}px`,
                        marginRight: `${bar.gap}px`,
                    }}
                />
            ))}
        </div>
    );
}

export default Barcode;

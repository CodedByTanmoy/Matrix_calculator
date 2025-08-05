import React from 'react';
import type { MatrixInputProps } from '../interfaces/MatrixTypes';

const MatrixInput: React.FC<MatrixInputProps> = ({ rows, cols, matrix, onChange }) => {
  return (
    <table style={{ borderCollapse: 'collapse' }}>
      <tbody>
        {Array.from({ length: rows }, (_, rowIndex) => (
          <tr key={rowIndex}>
            {Array.from({ length: cols }, (_, colIndex) => (
              <td key={colIndex}>
                <input
                  type="number"
                  value={matrix[rowIndex][colIndex]}
                  onChange={(e) =>
                    onChange(rowIndex, colIndex, Number(e.target.value))
                  }
                  style={{
                    width: '50px',
                    height: '30px',
                    margin: '2px',
                    textAlign: 'center',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                  }}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MatrixInput;
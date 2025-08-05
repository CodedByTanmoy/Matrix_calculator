import React from 'react';
import type { MatrixResultProps } from '../interfaces/MatrixTypes';

const MatrixResult: React.FC<MatrixResultProps> = ({ matrix }) => {
  return (
    <table style={{ borderCollapse: 'collapse' }}>
      <tbody>
        {matrix.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((val, colIndex) => (
              <td
                key={colIndex}
                style={{
                  border: '1px solid #333',
                  padding: '10px',
                  width: '50px',
                  textAlign: 'center',
                  backgroundColor: '#f9f9f9',
                }}
              >
                {val}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MatrixResult;
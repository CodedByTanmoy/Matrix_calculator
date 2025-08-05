import React, { useState } from 'react';
import MatrixInput from './MatrixInput';
import MatrixResult from './MatrixResult';

const MatrixGenerator: React.FC = () => {
  const [rows, setRows] = useState<number>(0);
  const [cols, setCols] = useState<number>(0);
  const [matrixA, setMatrixA] = useState<number[][]>([]);
  const [matrixB, setMatrixB] = useState<number[][]>([]);
  const [result, setResult] = useState<number[][]>([]);
  const [generated, setGenerated] = useState<boolean>(false);

  const createEmptyMatrix = (rows: number, cols: number) =>
    Array.from({ length: rows }, () => Array(cols).fill(0));

  const handleGenerate = () => {
    setMatrixA(createEmptyMatrix(rows, cols));
    setMatrixB(createEmptyMatrix(rows, cols));
    setResult([]);
    setGenerated(true);
  };

  const handleMatrixChange = (
    matrixSetter: React.Dispatch<React.SetStateAction<number[][]>>,
    matrix: number[][],
    row: number,
    col: number,
    value: number
  ) => {
    const updated = matrix.map((r, i) =>
      r.map((c, j) => (i === row && j === col ? value : c))
    );
    matrixSetter(updated);
  };

  const handleCalculate = () => {
    const added = matrixA.map((row, i) =>
      row.map((val, j) => val + matrixB[i][j])
    );
    setResult(added);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2 style={{ marginBottom: '20px' }}>🧮 Matrix Calculator</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <label>
          Rows:
          <input
            type="number"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            style={{
              marginLeft: '5px',
              padding: '5px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />
        </label>

        <label>
          Columns:
          <input
            type="number"
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            style={{
              marginLeft: '5px',
              padding: '5px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />
        </label>

        <button
          onClick={handleGenerate}
          style={{
            padding: '6px 12px',
            border: '1px solid #007bff',
            backgroundColor: '#007bff',
            color: '#fff',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Generate
        </button>
      </div>

      {generated && (
        <div>
          <div style={{ display: 'flex', gap: '50px', marginBottom: '20px' }}>
            <div>
              <h4>Matrix A</h4>
              <div style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
                <MatrixInput
                  rows={rows}
                  cols={cols}
                  matrix={matrixA}
                  onChange={(r, c, v) => handleMatrixChange(setMatrixA, matrixA, r, c, v)}
                />
              </div>
            </div>

            <div>
              <h4>Matrix B</h4>
              <div style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
                <MatrixInput
                  rows={rows}
                  cols={cols}
                  matrix={matrixB}
                  onChange={(r, c, v) => handleMatrixChange(setMatrixB, matrixB, r, c, v)}
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleCalculate}
            style={{
              padding: '8px 16px',
              border: '1px solid green',
              backgroundColor: 'green',
              color: 'white',
              borderRadius: '4px',
              cursor: 'pointer',
              marginBottom: '20px',
            }}
          >
            ➕ Calculate A + B
          </button>

          {result.length > 0 && (
            <div>
              <h4>Result Matrix</h4>
              <div style={{ border: '1px solid #999', padding: '10px', borderRadius: '5px' }}>
                <MatrixResult matrix={result} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MatrixGenerator;
export interface MatrixInputProps {
    rows : number;
    cols : number;
    matrix : number[][];
    onChange : (row :  number, col : number, value : number) => void;
}

export interface MatrixResultProps {
    matrix : number[][];
}
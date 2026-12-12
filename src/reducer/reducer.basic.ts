import { log } from "../utils/logger";

const numbers = [2, 4, 6, 8, 10];
const initialState = 0;

function reducer(state: number, value: number) {
  return state + value;
}

const total = numbers.reduce(reducer, initialState);

log(
  "Reducer simple",
  "Ejemplo basico de function reducer en un arreglo de numeros con valor inicial.",
  `Total of ${numbers} = ${total}`,
);

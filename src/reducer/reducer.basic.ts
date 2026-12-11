const numbers = [2, 4, 6, 8, 10];
const initialState = 0;

function reducer(state: number, value: number) {
  return state + value;
}

const total = numbers.reduce(reducer, initialState);

console.log(`Sum of ${numbers} = ${total}`);

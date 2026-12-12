import { log } from "../utils/logger";

const fruits = [
  "manzana",
  "pera",
  "sandia",
  "pera",
  "manzana",
  "mango",
  "pera",
];

const mostFrequentFruit = fruits.reduce<Record<string, number>>(
  (acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
  },
);

log(
  "Reducer item mas frecuente",
  "Buscar al fruta que mas se repite\nen un arreglo de frutas.",
  `Frutas: ${fruits} - Hay mas: ${mostFrequentFruit}`,
);

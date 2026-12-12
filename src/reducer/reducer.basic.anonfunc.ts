import { log } from "../utils/logger";

const prices = [100, 234, 583, 23, 3, 501];

const maxPrice = prices.reduce((max, current) =>
  current > max ? current : max,
);

log(
  "Reducer mayor precio",
  "Reducer con funcion anonima y sin valor inicial \npara calcular el mayor precio.",
  `Prices: ${prices} - Max price: ${maxPrice}`,
);

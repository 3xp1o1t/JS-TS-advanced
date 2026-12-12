const colores = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  amarillo: "\x1b[33m",
  gris: "\x1b[90m",
  verde: "\x1b[32m",
  negrita: "\x1b[1m",
};

export function log(
  titulo: string,
  descripcion: string,
  resultado?: unknown,
): void {
  const linea = "─".repeat(55);

  console.log(`\n${colores.cyan}┌${linea}┐${colores.reset}`);
  console.log(
    `${colores.cyan}│${colores.reset} ${colores.negrita}${colores.amarillo}📌 ${titulo.toUpperCase()}${colores.reset}`,
  );
  console.log(`${colores.cyan}├${linea}┤${colores.reset}`);
  console.log(
    `${colores.cyan}│${colores.reset} ${colores.gris}${descripcion}${colores.reset}`,
  );
  console.log(`${colores.cyan}└${linea}┘${colores.reset}`);

  if (resultado !== undefined) {
    console.log(`${colores.verde}▶ Resultado:${colores.reset}`);
    console.dir(resultado, { depth: null, colors: true });
  }
}

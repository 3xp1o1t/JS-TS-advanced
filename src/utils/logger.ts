const colors = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  gray: "\x1b[90m",
  green: "\x1b[32m",
  black: "\x1b[1m",
};

export function log(
  title: string,
  description: string,
  result?: unknown,
): void {
  const line = "─".repeat(55);

  console.log(`\n${colors.cyan}┌${line}┐${colors.reset}`);
  console.log(
    `${colors.cyan}│${colors.reset} ${colors.black}${colors.yellow}${title.toUpperCase()}${colors.reset}`,
  );
  console.log(`${colors.cyan}├${line}┤${colors.reset}`);
  console.log(
    `${colors.cyan}│${colors.reset} ${colors.gray}${description}${colors.reset}`,
  );
  console.log(`${colors.cyan}└${line}┘${colors.reset}`);

  if (result !== undefined) {
    console.log(`${colors.green}▶ Result:${colors.reset}`);
    console.dir(result, { depth: null, colors: true });
  }
}

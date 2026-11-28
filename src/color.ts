export function lower(hex: string): string {
  return hex.toLowerCase();
}

export function doubleBytes(hex: string): string {
  const digits = hex.slice(1);
  const red = digits.slice(0, 2);
  const green = digits.slice(2, 4);
  const blue = digits.slice(4, 6);
  return `#${red}${red}${green}${green}${blue}${blue}`.toLowerCase();
}

export function stripHash(hex: string): string {
  return hex.substring(1).toLowerCase();
}

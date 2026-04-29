type ClassValue = string | number | null | false | undefined | ClassValue[];

/**
 * Tiny utility to merge conditional class names. Accepts strings, falsy values,
 * and nested arrays. Use this anywhere you'd otherwise template-string classes.
 */
export const cn = (...inputs: ClassValue[]): string => {
  const out: string[] = [];
  inputs.forEach((input) => {
    if (!input) return;
    if (Array.isArray(input)) {
      const merged = cn(...input);
      if (merged) out.push(merged);
      return;
    }
    out.push(String(input));
  });
  return out.join(' ');
};

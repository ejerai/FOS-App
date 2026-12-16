/** Nilai yang boleh disisipkan ke template. `false`, `null`, dan `undefined` diabaikan; array digabung. */
export type Part = string | number | false | null | undefined | Part[];

const flatten = (part: Part): string => {
  if (Array.isArray(part)) return part.map(flatten).join('');
  return part === false || part === null || part === undefined ? '' : String(part);
};

/** Template tag ringan: menggabungkan string dan nilai menjadi satu string HTML. */
export const html = (strings: TemplateStringsArray, ...values: Part[]): string =>
  strings.reduce((out, chunk, i) => out + chunk + (i < values.length ? flatten(values[i]) : ''), '');

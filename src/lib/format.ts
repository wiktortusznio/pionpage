// Formatowanie liczb i cen po polsku: 12 500 zł
export const num = (n: number) => new Intl.NumberFormat('pl-PL').format(n);
export const pln = (n: number) => `${num(n)} zł`;

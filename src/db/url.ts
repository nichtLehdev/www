// Neon's strings say sslmode=require, which pg currently treats as verify-full
// and warns about. Saying verify-full keeps that behaviour without the warning.
export const strictSsl = (url: string | undefined) =>
  url?.replace(/sslmode=(require|prefer|verify-ca)/, 'sslmode=verify-full')

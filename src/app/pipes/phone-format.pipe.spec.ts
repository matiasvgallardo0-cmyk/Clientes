
import { PhoneFormatPipe } from './phone-format.pipe';

describe('PhoneFormatPipe', () => {
  let pipe: PhoneFormatPipe;

  beforeEach(() => {
    pipe = new PhoneFormatPipe();
  });

  it('debe crear el pipe', () => {
    expect(pipe).toBeTruthy();
  });

  it('formatea cada 4 caracteres: +56912345678 -> +569 1234 5678', () => {
    const result = pipe.transform('+56912345678');
    expect(result).toBe('+569 1234 5678');
  });

  it('mantiene 4 caracteres sin espacios extra', () => {
    const result = pipe.transform('1234');
    expect(result).toBe('1234');
  });

  it('elimina espacios existentes y vuelve a formatear por grupos de 4', () => {
    const result = pipe.transform('+569 1234 5678');
    expect(result).toBe('+569 1234 5678');
  });

  it('retorna cadena vacía cuando el valor es null/undefined/""', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null as any)).toBe('');
    expect(pipe.transform(undefined as any)).toBe('');
  });
});

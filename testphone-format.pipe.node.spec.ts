import { strict as assert } from 'assert';
import { PhoneFormatPipe } from '../src/app/pipes/phone-format.pipe';

// Caso de prueba: debe insertar un espacio cada 4 caracteres
const pipe = new PhoneFormatPipe();
const entrada = '+56912345678';
const esperado = '+569 1234 5678';
const obtenido = pipe.transform(entrada);

assert.equal(obtenido, esperado, `Esperado "${esperado}" pero fue "${obtenido}"`);
console.log('OK: PhoneFormatPipe formatea "+56912345678" como "+569 1234 5678".');
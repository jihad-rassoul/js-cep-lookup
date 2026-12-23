'use strict';
// Testa só a validação/formatação. Nada de rede aqui de propósito:
// teste que depende de API externa quebra por motivo que não é seu.
const assert = require('assert');
const { limparCep, formatarCep, cepValido } = require('./app.js');

assert.strictEqual(limparCep('01310-100'), '01310100');
assert.strictEqual(limparCep('abc01310xyz10099'), '01310100'); // corta no 8º dígito
assert.strictEqual(formatarCep('01310100'), '01310-100');
assert.strictEqual(formatarCep('0131'), '0131');
assert.strictEqual(formatarCep(''), '');
assert.strictEqual(cepValido('01310-100'), true);
assert.strictEqual(cepValido('0131010'), false);
assert.strictEqual(cepValido(''), false);
assert.strictEqual(cepValido(null), false);
console.log('test.js: todos os testes passaram');

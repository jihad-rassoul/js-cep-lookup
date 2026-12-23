'use strict';

// Só dígitos, no máximo 8. A máscara entra conforme a pessoa digita.
function limparCep(valor) {
  return String(valor || '').replace(/\D/g, '').slice(0, 8);
}

function formatarCep(valor) {
  const digitos = limparCep(valor);
  if (digitos.length <= 5) return digitos;
  return digitos.slice(0, 5) + '-' + digitos.slice(5);
}

function cepValido(valor) {
  return limparCep(valor).length === 8;
}

if (typeof module !== 'undefined') module.exports = { limparCep, formatarCep, cepValido };

if (typeof document !== 'undefined') {
  const form = document.getElementById('form-cep');
  const input = document.getElementById('cep');
  const botao = document.getElementById('botao');
  const erro = document.getElementById('erro');
  const resultado = document.getElementById('resultado');

  input.addEventListener('input', function () { input.value = formatarCep(input.value); });

  function mostrarErro(msg) {
    erro.textContent = msg; erro.hidden = false; resultado.hidden = true;
  }

  form.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    erro.hidden = true;

    if (!cepValido(input.value)) {
      mostrarErro('CEP inválido: digite os 8 números, por exemplo 01310-100.');
      input.focus();
      return;
    }

    botao.disabled = true;
    botao.textContent = 'Buscando...';
    try {
      const resp = await fetch('https://viacep.com.br/ws/' + limparCep(input.value) + '/json/');
      if (!resp.ok) throw new Error('http ' + resp.status);
      const dados = await resp.json();

      // O ViaCEP responde 200 com { erro: true } quando o CEP não existe.
      // Se não tratar isso, a tela mostra um monte de "undefined".
      if (dados.erro) {
        mostrarErro('CEP não encontrado. Confira os números e tente de novo.');
        return;
      }

      document.getElementById('r-logradouro').textContent = dados.logradouro || '(sem logradouro)';
      document.getElementById('r-bairro').textContent = dados.bairro || '(sem bairro)';
      document.getElementById('r-cidade').textContent = dados.localidade + ' / ' + dados.uf;
      document.getElementById('r-cep').textContent = dados.cep;
      resultado.hidden = false;
    } catch (e) {
      mostrarErro('Não consegui buscar agora. Verifique sua conexão e tente novamente.');
    } finally {
      botao.disabled = false;
      botao.textContent = 'Buscar';
    }
  });
}

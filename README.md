# Consulta de CEP (ViaCEP)

Página única que consulta um CEP na API pública do [ViaCEP](https://viacep.com.br) e mostra logradouro, bairro, cidade/UF. Pra usar, abre o `index.html` — precisa de internet, porque a consulta é de verdade (a API é pública e gratuita, sem chave).

O foco aqui não foi a tela, foi tratar os caminhos chatos:

- máscara enquanto digita (`01310-100`), aceitando colar com ou sem hífen;
- CEP com menos de 8 dígitos nem sai do navegador, mostra erro na hora;
- CEP que não existe: o ViaCEP responde HTTP 200 com `{ "erro": true }`, então tratar só o status não basta — esse foi o detalhe que mais me pegou;
- falha de rede ou resposta estranha cai numa mensagem genérica pedindo pra tentar de novo, sem travar o botão (o `finally` reabilita).

Enquanto busca, o botão fica desabilitado com o texto "Buscando...", pra não disparar duas consultas clicando duas vezes.

Os testes (`node test.js`) cobrem só a validação e a formatação, sem rede. Não quis teste dependendo de API de terceiro pra passar.

Limitação conhecida: alguns CEPs são da cidade inteira e voltam sem logradouro/bairro. Nesses casos mostro "(sem logradouro)" em vez de deixar em branco, pra pessoa saber que a consulta funcionou.

JavaScript puro com `fetch` e `async/await`. Nenhuma dependência.

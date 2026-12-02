const form = document.querySelector('#form-agenda'), servico = document.querySelector('#servico');
const preco = document.querySelector('#preco'), mensagem = document.querySelector('#mensagem');

servico.addEventListener('change', () => {
  const valor = servico.selectedOptions[0].dataset.preco;
  preco.textContent = valor ? 'Valor: R$ ' + valor + ',00' : '';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  if (nome.length < 3 || !servico.value || !form.data.value) {
    mensagem.textContent = 'Preencha todos os campos corretamente.';
    mensagem.className = 'erro';
    return;
  }
  mensagem.textContent = 'Agendado! ' + nome + ', te esperamos dia ' + form.data.value.split('-').reverse().join('/') + '.';
  mensagem.className = 'ok'; form.reset(); preco.textContent = '';
});

# ✂️ Barbearia Navalha de Ouro

Site institucional de uma barbearia local desenvolvido com **HTML5, CSS3 e JavaScript puro**, com navegação em página única (*one page*), layout responsivo e simulação de agendamento com validação de formulário.

🔗 **Demo / GitHub Pages:** `https://Pedrozk7.github.io/trabalho-do-Alan/`

---

## ✨ Funcionalidades

- **Página única** com navegação por seções (início, serviços, sobre e agendamento)
- **Layout responsivo** adaptado para desktop e mobile
- **Exibição dinâmica do preço** ao selecionar um serviço no formulário
- **Validação de formulário** com feedback visual de erro ou confirmação (data em `dd/mm/aaaa`)

---

## 🛠️ Tecnologias

- **HTML5** (estrutura semântica com `header`, `nav`, `main`, `section`, `article` e `footer`)
- **CSS3** (variáveis CSS `:root`, Flexbox, Grid, Google Fonts e media queries)
- **JavaScript** (manipulação do DOM, eventos `change` e `submit`, e validação)
- **Git & GitHub Pages** (versionamento e hospedagem gratuita)

---

## 📁 Estrutura do projeto

```text
barbearia/
├── index.html   # Estrutura da página
├── style.css    # Estilos e responsividade
├── script.js    # Validação do formulário e exibição do valor
└── README.md    # Documentação do projeto
```

---

## ▶️ Como rodar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/Pedrozk7/Trabalho-do-Alan.git](https://github.com/Pedrozk7/Trabalho-do-Alan.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd Trabalho-do-Alan
   ```
3. Abra o arquivo `index.html` no seu navegador.

---

## 🚀 Publicar no GitHub Pages

1. Crie um repositório **público** no GitHub.
2. Envie os arquivos do projeto:
   ```bash
   git init
   git add .
   git commit -m "feat: adiciona site da Barbearia Navalha de Ouro"
   git branch -M main
   git remote add origin [https://github.com/Pedrozk7/Trabalho-do-Alan.git](https://github.com/Pedrozk7/Trabalho-do-Alan.git)
   git push -u origin main
   ```
3. Vá em **Settings → Pages**.
4. Em **Source**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`.
5. Salve e aguarde alguns instantes para o link ficar ativo.

---

## 🔮 Próximos passos

- [ ] Adicionar fotos reais da barbearia e dos serviços
- [ ] Salvar agendamentos com `localStorage` ou integrar com um back-end
- [ ] Incluir botão de WhatsApp e mapa de localização

---

## 👨‍💻 Autor

Desenvolvido por **Pedro Lucas Souza Miranda 04221654** — [GitHub](https://github.com/Pedrozk7)
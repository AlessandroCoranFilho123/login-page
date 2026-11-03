# 📱 Login Page Moderna

**Página de login moderna, responsiva e intuitiva** – Interface de autenticação construída com HTML5 e CSS3 puro, com efeito glassmorphism e um pequeno script de demonstração para o envio do formulário.

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Responsive-4EC0D7?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM0RUMwRDciLz48L3N2Zz4=" alt="Responsive" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

## 🔗 Acessar o site

Hospedado gratuitamente na Vercel:

<div align="center">

**[login-lovat-iota.vercel.app](https://login-lovat-iota.vercel.app/)**

</div>

## 📸 Captura de tela

<div align="center">
  <img src="/imagens/captura_de_tela.webp" alt="Formulário de login com efeito glassmorphism em fundo escuro" width="100%" />
</div>

## ✨ Funcionalidades

- **Design responsivo** – funciona em desktop, tablet e celulares, sem cortar o formulário em telas baixas
- **Glassmorphism** – transparência, blur e bordas suaves
- **Acessibilidade** – rótulos associados aos campos, indicador de foco visível e autocomplete adequado
- **Feedback de interação** – estados de hover e active no botão, mensagem de confirmação simulada ao enviar
- **Validação nativa** – campos obrigatórios com validação do próprio navegador

## 🛠️ Tecnologias

- HTML5
- CSS3 (backdrop-filter, flexbox, `rem` com base escalável)
- JavaScript (apenas para a demonstração do envio, sem back-end)

## ▶️ Como executar localmente

O site é estático e não depende de build. Basta abrir o `index.html` no navegador ou servir a pasta raiz do projeto (recomendado, pois os caminhos são absolutos):

```bash
# na raiz do projeto
python -m http.server 8080
# depois acesse http://localhost:8080
```

## ℹ️ Informações adicionais

- Não há back-end: o formulário não autentica nada e os dados digitados não saem do navegador.
- O link "Esqueceu a senha?" é demonstrativo e explica isso ao ser clicado.

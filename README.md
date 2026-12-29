# Mendes & Nogueira Advocacia — Landing Page Institucional

Landing page institucional desenvolvida para portfólio do escritório fictício **Mendes & Nogueira Advocacia** (`OAB/SP 000.000`), com atendimento presencial em **Mogi das Cruzes – SP** e atuação digital para todo o Brasil.

O projeto foi construído com foco em sobriedade, credibilidade, responsividade mobile-first e conformidade com as diretrizes éticas da OAB (linguagem informativa, clara e sem promessas de resultado).

---

## Tecnologias Utilizadas

- **React 19**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (ícones)
- **Google Fonts** (`Playfair Display` para títulos e `Plus Jakarta Sans` para textos e interface)

---

## Estrutura do Projeto

```text
├── public/
│   ├── favicon.svg              # Favicon institucional (monograma M&N)
│   └── fotos/
│       ├── advocacia-hero.jpg   # Imagem principal da Hero Section
│       └── detalhe-juridico.jpg # Imagem da seção O Escritório
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Barra fixa com navegação suave e menu mobile
│   │   ├── Hero.jsx             # Dobra principal editorial
│   │   ├── PracticeAreas.jsx    # 6 áreas de atuação
│   │   ├── AboutOffice.jsx      # Apresentação institucional e pilares
│   │   ├── HowWeWork.jsx        # 3 etapas de atendimento
│   │   ├── FaqSection.jsx       # Acordeão interativo de dúvidas frequentes
│   │   ├── ContactFooter.jsx    # Contato, mapa responsivo e aviso ético OAB
│   │   └── WhatsAppFloat.jsx    # Botão flutuante de WhatsApp
│   ├── data/
│   │   └── content.js           # Textos, links, áreas, etapas e FAQ
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json                  # Configuração de rewrites para SPA na Vercel
└── vite.config.js
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js** (recomendado v18 ou superior)
- **npm**

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone https://github.com/Debora-Albuquerque/mendes-advocacia.git
   cd mendes-advocacia
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   A aplicação ficará disponível em `http://localhost:5173`.

### Scripts Disponíveis

- `npm run dev` — Inicia o ambiente de desenvolvimento com hot reload.
- `npm run build` — Gera a versão otimizada de produção na pasta `dist/`.
- `npm run preview` — Visualiza localmente o build gerado em `dist/`.

---

## Personalização e Deploy

- **Conteúdo e links:** Todos os textos institucionais, áreas de atuação, etapas, perguntas frequentes e link do WhatsApp (`WHATSAPP_URL`) estão centralizados em [`src/data/content.js`](src/data/content.js).
- **Imagens:** Substitua os arquivos em `public/fotos/` mantendo os mesmos nomes ou atualize os caminhos nos componentes correspondentes.
- **Deploy na Vercel:** O arquivo `vercel.json` já está configurado com rewrite para `index.html`. Basta importar o repositório na Vercel com o preset **Vite** (comando de build `npm run build` e diretório de saída `dist`).

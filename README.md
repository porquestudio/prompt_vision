# 🎨 PromptVision

> **SaaS para geração de prompts profissionais para IAs de imagem** — Midjourney, DALL-E 3, Stable Diffusion e Gemini.

PromptVision é uma aplicação web que guia o usuário por um **wizard de 8 etapas** para criar prompts detalhados e otimizados para ferramentas de geração de imagem com IA. Pensado para fotógrafos, designers, criadores de conteúdo e entusiastas de IA.

---

## ✨ Funcionalidades

- 🧙‍♂️ **Wizard de 8 Passos** — Fluxo guiado e intuitivo para construir o prompt perfeito
- 🎭 **Personagem** — Gênero, idade, etnia, cabelo, olhos e tipo físico
- 💃 **Direção de Modelo** — Postura, expressão facial e direção do olhar
- 💡 **Iluminação** — Estilo e intensidade (cinematográfico, estúdio, natural, etc.)
- 📷 **Direção Fotográfica** — Tipo de lente e ângulo da câmera
- 🌆 **Cenário / Fundo** — Locação e condição climática
- 🎨 **Estilo Visual** — Fotorrealista, pintura a óleo, aquarela, cyberpunk e mais
- 📸 **Câmera e Técnica** — Modelo de câmera profissional (Sony, Canon, Nikon...)
- 📤 **Exportar Prompt** — Copia o prompt formatado para a ferramenta de IA escolhida
- 🔐 **Autenticação** — Login e cadastro via Supabase Auth
- 📦 **Histórico de Prompts** — Salva gerações por usuário (planos Free / Pro / Enterprise)

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Estilização | Tailwind CSS |
| Roteamento | React Router DOM |
| Backend / Auth | Supabase (PostgreSQL + RLS) |
| Edge Functions | Supabase Functions (Deno) |
| IA (futuro) | Google Gemini API |
| Ícones | Lucide React |

---

## 📁 Estrutura do Projeto

```
promptvision/
├── app/                        # Aplicação React
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Header
│   │   │   └── wizard/         # WizardStep1 ~ WizardStep8
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── WizardPage.tsx
│   │   │   └── AuthPage.tsx
│   │   └── lib/
│   │       └── supabase.ts     # Cliente Supabase
│   ├── index.html
│   └── vite.config.ts
├── supabase/
│   └── functions/              # Edge Functions (Deno)
├── schema.sql                  # Schema completo do banco de dados
├── .gitignore
└── README.md
```

---

## 🗄️ Banco de Dados (Supabase)

O schema SQL está em [`schema.sql`](./schema.sql) e possui 3 tabelas principais:

| Tabela | Descrição |
|---|---|
| `profiles` | Dados do usuário (nome, avatar, plano de assinatura) |
| `prompts` | Histórico de prompts gerados (parâmetros JSONB + texto final) |
| `prompt_options` | (Futuro) Opções do wizard carregadas dinamicamente do banco |

Todas as tabelas possuem **Row Level Security (RLS)** ativado — cada usuário acessa apenas seus próprios dados.

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js 18+
- Conta no [Supabase](https://supabase.com)

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/promptvision.git
cd promptvision
```

### 2. Configure as variáveis de ambiente

Crie o arquivo `app/.env.local`:

```env
VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_aqui
```

### 3. Configure o banco de dados

Execute o arquivo [`schema.sql`](./schema.sql) no **SQL Editor** do Supabase.

### 4. Instale as dependências e rode

```bash
cd app
npm install
npm run dev
```

Acesse: **http://localhost:5173**

---

## 🗺️ Roadmap

- [ ] Integração com Gemini API para geração de prompts com IA
- [ ] Dashboard do usuário com histórico e favoritos
- [ ] Sistema de planos (Free / Pro / Enterprise) via Stripe
- [ ] Exportar prompt como imagem para compartilhar
- [ ] Suporte a imagem de referência no wizard
- [ ] Opções do wizard carregadas dinamicamente do banco

---

## 📄 Licença

Este projeto é proprietário. Todos os direitos reservados © 2026 PromptVision.

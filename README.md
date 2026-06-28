# Projeto Modelo Next

Projeto desenvolvido como uma base inicial para aplicações **Next.js**.

> **Observação:** Alguns recursos e configurações podem ser alterados conforme os requisitos específicos de cada projeto.

---

# Bibliotecas Utilizadas

### Estilos

- Material UI
- Tailwind CSS

### Formulários

- React Hook Form
- Yup

### Requisições HTTP

- Axios
- React Query

### Gerenciamento de Estado

- Zustand

> **Observação:** Outras bibliotecas já estão instaladas no projeto, porém sua utilização pode variar conforme a necessidade de cada aplicação.

---

# Estrutura do diretório `src`

```text
src/
├── app/
├── hooks/
├── providers/
├── services/
├── shared/
└── store/
```

## `app`

Diretório principal das páginas da aplicação.

Está dividido em dois grupos de rotas:

- `(authorized)` → Rotas autenticadas.
- `(public)` → Rotas públicas.

---

## `hooks`

Contém os hooks customizados da aplicação.

O projeto disponibiliza principalmente hooks para:

- Requisições HTTP utilizando Axios;
- Gerenciamento de cache e estados de requisição com React Query.

---

## `providers`

Responsável por armazenar os componentes _Provider_ utilizados por bibliotecas que necessitam de um contexto global.

Exemplo:

- React Query Provider

Esses providers podem ser aplicados no `layout.tsx`, permitindo que toda a aplicação tenha acesso às funcionalidades disponibilizadas.

---

## `services`

Contém configurações e funções auxiliares relacionadas a serviços da aplicação, como:

- Controle de Cookies;
- Gerenciamento de Tokens;
- Configurações de autenticação;
- Outras funções de suporte.

---

## `shared`

Diretório destinado aos recursos reutilizáveis da aplicação.

Exemplos:

- Componentes compartilhados (Inputs, Botões, Modais, etc.);
- Constantes;
- Schemas de validação;
- Interfaces;
- Tipos;
- Funções utilitárias;
- Arquivo de rotas.

---

## `store`

Responsável pelo gerenciamento de estados globais utilizando **Zustand**.

---

# Variáveis de Ambiente

Configure os arquivos de ambiente conforme os parâmetros da aplicação.

## `.env.develop`

```env
NEXT_PUBLIC_AUTH_TOKEN_KEY="app_token_key"
NEXT_PUBLIC_API_URL="http://localhost:8080/api/"
NEXT_PUBLIC_ENCRYPT_KEY="DAu8Jk8xAA^PD3KrmRF@EwRRe@T9Kc"
```

## `.env`

```env
NEXT_PUBLIC_AUTH_TOKEN_KEY="app_token_key"
NEXT_PUBLIC_API_URL="http://localhost:8080/api/"
NEXT_PUBLIC_ENCRYPT_KEY="DAu8Jk8xAA^PD3KrmRF@EwRRe@T9Kc"
```

---

# Informações Adicionais

- O projeto possui configuração para **ESLint**.
- O projeto possui configuração para **Prettier**.
- Existem configurações de segurança no arquivo `next.config.ts`, que podem ser ajustadas conforme as necessidades da aplicação.
- O projeto foi estruturado para facilitar a reutilização de componentes, escalabilidade e manutenção do código.

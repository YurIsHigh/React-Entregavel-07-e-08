```markdown
# DevHub Explorer

Aplicação SPA desenvolvida com **React**, **Vite**, **Tailwind CSS** e **React Router DOM**, estruturada em arquitetura modular (`components`, `pages`, `services`, `contexts` e `hooks`), com consumo da API pública do GitHub e alternância global de tema claro/escuro persistida no `localStorage`.

---

## 📁 Estrutura de Pastas

```text
src/
├── components/   # Componentes visuais reutilizáveis (Button, Card, Header, Footer, Layout)
├── contexts/     # Estados globais via Context API (ThemeContext)
├── hooks/        # Hooks customizados (useTheme)
├── pages/        # Páginas associadas às rotas (Home, Explorar, Sobre)
└── services/     # Comunicação com APIs externas (api.js)

```

## FUNCIONALIDADES

- **Navegação SPA Multi-página:** Roteamento fluido sem recarregamento de página utilizando `BrowserRouter`, `Routes`, `NavLink` e layout compartilhado com `<Outlet />`.
- **Consumo de API Pública:** Integração assíncrona (`async/await` + `fetch`) com a API do GitHub isolada na camada `services/api.js`, com tratamento de estados de *Loading*, *Error* e busca dinâmica.
- **Tema Claro e Escuro (Dark Mode):** Gerenciamento de estado global via **Context API** (`ThemeContext` + hook customizado `useTheme`) com persistência automática no `localStorage`.
- **Design Responsivo:** Interface adaptável para dispositivos móveis, tablets e desktops utilizando classes utilitárias do Tailwind CSS.

## TECNOLOGIAS UTILIZADAS

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router DOM](https://reactrouter.com/)
- [GitHub REST API](https://docs.github.com/pt/rest)
- [Vercel](https://vercel.com/) (Hospedagem e CI/CD)

## REFLEXÃO 1

Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?

À medida que uma aplicação cresce, concentrar JSX de página, estilização de botões e chamadas `fetch` dentro dos mesmos arquivos gera acoplamento alto e dificulta qualquer alteração. A separação por responsabilidades resolve esse problema em três frentes:

1. **Reutilização e Consistência (`components`):**
Componentes como `Button` e `Card` ficam agnósticos ao contexto de onde são usados. Se o design de um botão mudar, basta atualizar um único arquivo em `components/` para refletir em toda a aplicação, sem duplicar código.
2. **Composição e Clareza de Fluxo (`pages`):**
As páginas funcionam como orquestradoras: elas organizam o layout da rota, conectam os estados da tela e combinam os componentes menores, tornando fácil visualizar o que cada URL entrega ao usuário.
3. **Manutenibilidade e Isolamento de Dados (`services`):**
Isolar as chamadas HTTP em `services/api.js` desacopla a interface da fonte de dados. Se o endpoint da API mudar, se for necessário adicionar cabeçalhos de autenticação ou trocar `fetch` por `axios`, a alteração ocorre exclusivamente na camada de serviço, sem precisar mexer no JSX das páginas ou dos componentes.

---

## DEMONSTRAÇÃO

## VERSÃO DESKTOP:
<img width="1917" height="1025" alt="Captura de tela 2026-12-08 154735" src="https://github.com/user-attachments/assets/bb528cb3-5ba3-4706-a446-773e5773380a" />

## VERSÃO MOBILE:
<img width="592" height="962" alt="Captura de tela 2026-12-08 154853" src="https://github.com/user-attachments/assets/4c0f573a-2903-4452-9431-a91f738e5470" />

## COMO RODAR LOCALMENTE

Acesse: http://localhost:5173/

## REFLEXÃO 2

Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?

Prova prática de execução ponta a ponta:

Manter um projeto publicado online transforma código local em um produto real acessível por qualquer pessoa em um clique. Isso demonstra que o desenvolvedor domina não apenas a escrita de componentes, mas todo o ciclo de entrega: estruturação de arquitetura, tratamento de erros de rede, responsividade, build de produção e configuração de deploy.

Por que o README.md é a porta de entrada para recrutadores e líderes técnicos:

Recrutadores e avaliadores técnicos analisam dezenas de repositórios em pouco tempo e raramente clonam um projeto para instalar dependências antes de avaliá-lo. O README.md funciona como o cartão de visitas e resumo executivo do repositório: em poucos segundos, ele comunica qual problema a aplicação resolve, quais tecnologias foram aplicadas, como a arquitetura foi organizada e fornece o link direto para testar o resultado funcionando. Um README claro também evidencia capacidade de comunicação técnica e cuidado com a manutenção do software — habilidades essenciais para trabalho em equipe.

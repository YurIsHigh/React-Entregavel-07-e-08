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

## REFLEXÃO

Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?

À medida que uma aplicação cresce, concentrar JSX de página, estilização de botões e chamadas `fetch` dentro dos mesmos arquivos gera acoplamento alto e dificulta qualquer alteração. A separação por responsabilidades resolve esse problema em três frentes:

1. **Reutilização e Consistência (`components`):**
Componentes como `Button` e `Card` ficam agnósticos ao contexto de onde são usados. Se o design de um botão mudar, basta atualizar um único arquivo em `components/` para refletir em toda a aplicação, sem duplicar código.
2. **Composição e Clareza de Fluxo (`pages`):**
As páginas funcionam como orquestradoras: elas organizam o layout da rota, conectam os estados da tela e combinam os componentes menores, tornando fácil visualizar o que cada URL entrega ao usuário.
3. **Manutenibilidade e Isolamento de Dados (`services`):**
Isolar as chamadas HTTP em `services/api.js` desacopla a interface da fonte de dados. Se o endpoint da API mudar, se for necessário adicionar cabeçalhos de autenticação ou trocar `fetch` por `axios`, a alteração ocorre exclusivamente na camada de serviço, sem precisar mexer no JSX das páginas ou dos componentes.

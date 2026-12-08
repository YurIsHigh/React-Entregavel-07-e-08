import { Card } from '../components/Card';

export function Sobre() {
  const pastas = [
    { nome: 'src/components', desc: 'Componentes de UI reutilizáveis e agnósticos a regras de negócio (Button, Card, Header, Footer, Layout).' },
    { nome: 'src/pages', desc: 'Telas completas vinculadas às rotas do React Router (Home, Explorar, Sobre).' },
    { nome: 'src/services', desc: 'Camada de comunicação externa (api.js) isolando requisições fetch e tratamento HTTP.' },
    { nome: 'src/contexts', desc: 'Provedores de estado global com Context API (ThemeContext).' },
    { nome: 'src/hooks', desc: 'Hooks customizados para consumo limpo de contextos e lógicas compartilhadas (useTheme).' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Arquitetura & Escopo do Projeto</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Organização modular preparada para escalabilidade e deploy.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {pastas.map((pasta) => (
          <Card key={pasta.nome} subtitle="Diretório" title={pasta.nome} description={pasta.desc} />
        ))}
      </div>
    </div>
  );
}
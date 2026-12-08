import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-semibold">
          MVP • Arquitetura Modular
        </span>
        <h1 className="text-3xl font-extrabold">
          Bem-vindo ao DevHub Explorer
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          Base estrutural do projeto final reunindo roteamento multi-página, camada de serviços conectada à API do GitHub, componentes reutilizáveis e tema global persistente.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link to="/explorar">
            <Button variant="primary">Testar Rota da API →</Button>
          </Link>
          <Link to="/sobre">
            <Button variant="outline">Ver Escopo e Pastas</Button>
          </Link>
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-4">
        <Card
          subtitle="Camada UI"
          title="Componentes Base"
          description="Botões, cards e layout padronizados com suporte nativo a modo claro e escuro via Tailwind."
        />
        <Card
          subtitle="Roteamento"
          title="React Router + Outlet"
          description="Navegação SPA sem recarregamento com estrutura de layout compartilhado."
        />
        <Card
          subtitle="Estado Global"
          title="Context API + Storage"
          description="Preferência de tema sincronizada globalmente e salva no localStorage do navegador."
        />
      </section>
    </div>
  );
}
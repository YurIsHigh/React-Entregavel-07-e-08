import { useState, useEffect } from 'react';
import { buscarRepositorios } from '../services/api';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Explorar() {
  const [termo, setTermo] = useState('react');
  const [repositorios, setRepositorios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarDados(busca) {
    setLoading(true);
    setErro(null);
    try {
      const lista = await buscarRepositorios(busca);
      setRepositorios(lista);
    } catch (err) {
      setErro(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDados('react');
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!termo.trim()) return;
    carregarDados(termo.trim());
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Repositórios em Destaque</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Dados consumidos em tempo real via `src/services/api.js`
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Ex: tailwind, vite..."
            className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:border-blue-500"
          />
          <Button type="submit" disabled={loading}>
            {loading ? 'Buscando...' : 'Filtrar'}
          </Button>
        </form>
      </div>

      {loading && (
        <p className="text-center py-10 text-sm text-slate-500">Carregando repositórios...</p>
      )}

      {erro && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm">
          {erro}
        </div>
      )}

      {!loading && !erro && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repositorios.map((repo) => (
            <Card
              key={repo.id}
              subtitle={repo.language || 'Código'}
              title={repo.name}
              description={repo.description || 'Sem descrição cadastrada.'}
              footer={
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Ver no GitHub ↗
                  </a>
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
const BASE_URL = 'https://api.github.com';

export async function buscarRepositorios(query = 'react', limite = 6) {
  const response = await fetch(
    `${BASE_URL}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&per_page=${limite}`
  );

  if (!response.ok) {
    throw new Error(`Erro HTTP ${response.status} ao consultar a API do GitHub.`);
  }

  const data = await response.json();
  return data.items || [];
}
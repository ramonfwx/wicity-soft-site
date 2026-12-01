// Caminho de um arquivo de /public já com o prefixo da publicação (ex.: GitHub Pages em /wicity-soft-site/)
export const useAsset = () => {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
  return (path: string) => `${base}${path}`
}

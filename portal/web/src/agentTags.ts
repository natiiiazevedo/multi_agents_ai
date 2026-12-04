/** Two-letter process tags, read like `ps`/`htop` short names — not decoration, an identifier. */
export const AGENT_TAGS: Record<string, string> = {
  "comercial-sdr": "SD",
  "analista-comercial": "AC",
  "marketing-criador-de-conteudo": "CC",
  "customer-success": "CX",
  "analista-de-desempenho": "AD",
  "analista-de-concorrencia": "CO",
  orquestrador: "OR",
};

export function tagFor(slug: string): string {
  if (AGENT_TAGS[slug]) return AGENT_TAGS[slug];
  const parts = slug.split("-");
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? parts[0]?.[1] ?? "")).toUpperCase();
}

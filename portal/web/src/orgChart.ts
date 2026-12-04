export interface Department {
  name: string;
  agentSlugs: string[];
}

export const DEPARTMENTS: Department[] = [
  { name: "Comercial", agentSlugs: ["comercial-sdr", "analista-comercial"] },
  {
    name: "Marketing",
    agentSlugs: ["marketing-criador-de-conteudo"],
  },
  {
    name: "Operações",
    agentSlugs: ["customer-success", "analista-de-desempenho"],
  },
  {
    name: "Inteligência de Mercado",
    agentSlugs: ["analista-de-concorrencia"],
  },
];

export function departmentFor(slug: string): string {
  const dept = DEPARTMENTS.find((d) => d.agentSlugs.includes(slug));
  return dept?.name ?? "Outros";
}

/** Stable color per department, reused anywhere agents are grouped visually (donut chart, filters). */
export const DEPARTMENT_COLORS: Record<string, string> = {
  Comercial: "#2457e6",
  Marketing: "#12a150",
  Operações: "#d98a00",
  "Inteligência de Mercado": "#0b1b33",
  Outros: "#9aa8c7",
};

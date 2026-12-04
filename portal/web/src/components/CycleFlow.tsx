const STEPS = [
  { title: "Entrada", text: "Você escreve um pedido no chat direto com um agente, ou abre um pedido geral." },
  { title: "Roteamento", text: "Num pedido geral, a sessão principal lê a descrição de cada agente e decide quem chamar." },
  { title: "Execução", text: "O(s) agente(s) acionado(s) usam suas ferramentas (Read, Write, WebSearch...) e as skills conectadas." },
  { title: "Memória", text: "Preferências confirmadas explicitamente ficam em .claude/agents/memory/ e voltam a ser lidas depois." },
  { title: "Registro", text: "Resposta, custo e agentes acionados ficam salvos na conversa e aparecem na Auditoria e nos Custos." },
];

/** Explains how this portal's orchestration actually works — not simulated data, just the real flow. */
export function CycleFlow() {
  return (
    <div className="cycle-flow">
      {STEPS.map((step, i) => (
        <div key={step.title} className="cycle-step">
          <span className="cycle-step-num">{i + 1}</span>
          <b>{step.title}</b>
          <span>{step.text}</span>
        </div>
      ))}
    </div>
  );
}

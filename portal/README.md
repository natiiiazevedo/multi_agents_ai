# Opensquad Portal

Um app local para gerenciar e conversar com o time nativo de agentes em `.claude/agents/` — fora do framework Opensquad. Roda em `localhost`, pensado para uso pessoal/dev, não para produção. Visual inspirado numa referência de plataforma de gestão de agentes de IA (paleta clara, Space Grotesk + IBM Plex Mono, grid pontilhado).

## Áreas

- **Visão geral** — KPIs reais (agentes, conversas, mensagens, custo acumulado, tarefas abertas) + mapa de orquestração (grafo com o orquestrador no centro, clique num agente pra ver detalhe e abrir conversa) + gráfico de mensagens por agente (donut) e atividade dos últimos 7 dias (barras), ambos com dado real — mais um card estático explicando o fluxo real de um pedido
- **Agentes** — catálogo com filtro por departamento (Comercial/Marketing/Operações/Inteligência de Mercado), descrição, ferramentas e atividade real (mensagens, custo) de cada um; clique no card abre a conversa
- **Organograma** — hierarquia real da equipe como diagrama SVG (Natália → Orquestrador → departamentos → agentes), caixas clicáveis
- **Projetos** — kanban real (Aberto/Em andamento/Concluído): criar, atribuir a um agente, mover, excluir
- **Memória** — conteúdo real de `.claude/agents/memory/*.md` por agente (só o que foi confirmado explicitamente numa conversa, nunca inferência)
- **Auditoria** — linha do tempo real de tudo que foi dito/feito, puxada do histórico de conversas (sem aprovações/regras simuladas)
- **Custos** — custo agregado por agente (pedidos gerais dividem o custo entre os agentes acionados — aproximação, não medição exata)
- **Configurações** — formulário por skill com as variáveis que ela precisa (lidas do `env:` de cada `SKILL.md`), gravadas direto em `.env`. Nunca exibe valor salvo de volta, só se já está configurado ou não
- **Chat direto / Pedido geral** — clique num agente pra conversar só com ele, ou inicie um pedido geral e o orquestrador decide quem aciona; dá pra anexar imagens (png/jpg/webp/gif, até 10MB) no composer — o agente realmente enxerga a imagem (via ferramenta Read), não é só um anexo decorativo. Anexo de áudio não existe ainda (precisaria de um passo de transcrição, ex. Whisper, que não está instalado).

## Como funciona por baixo dos panos

O backend não reimplementa nada de IA — ele só invoca a CLI do Claude Code (`claude -p ...`) que você já usa, reaproveitando sua assinatura:

- **Chat direto**: `claude -p "<mensagem>" --agent <slug>` — carrega a persona do agente nativo direto
- **Pedido geral**: `claude -p "<mensagem>"` sem `--agent` — a sessão principal lê o `CLAUDE.md` do projeto e decide sozinha quais agentes acionar via Agent tool (o mesmo roteamento automático que já existe fora do portal)
- Conversas multi-turno usam `--resume <session_id>` pra manter contexto
- `--output-format stream-json` é usado para capturar quais agentes (`subagent_type`) foram acionados em cada resposta, mesmo sem você ver isso rodar na CLI
- Projetos, Memória e Auditoria são apenas leituras/escritas diretas em arquivo (`data/tasks.json`, `.claude/agents/memory/*.md`, histórico de threads) — nenhuma dessas telas usa dado fictício
- Configurações escaneia `.claude/skills/*/SKILL.md` procurando um campo `env:` no frontmatter (lista de `{name, label, secret}`) e cruza com o `.env` real — skills sem esse campo (ex: `edicao-video`, que depende de uma ferramenta local, não de credencial) não aparecem na tela
- Upload de imagem: `POST /api/uploads` (multer) salva o arquivo em `server/data/uploads/` (gitignored) e devolve uma URL servida estaticamente; ao enviar a mensagem, o caminho absoluto do arquivo é anexado ao texto passado pro `claude -p`, e o agente usa a ferramenta `Read` (que também lê imagens) pra realmente visualizar o anexo

## Rodar localmente

Em dois terminais (ou um gerenciador tipo `tmux`):

```bash
# Terminal 1 — backend (porta 4317)
cd portal/server
npm install   # só na primeira vez
npm run dev

# Terminal 2 — frontend (porta 5317)
cd portal/web
npm install   # só na primeira vez
npm run dev
```

Abra `http://localhost:5317`.

## O que ficou de fora da referência visual (Nexo AI Agentes.html) e por quê

O HTML original tem várias seções com dado só de exemplo (marcado como "demonstração"/"exemplo" no próprio arquivo): central de "Atendimento" com conversas fictícias, feed de atividade simulado, mapa de calor semanal, "autonomia por agente", e um fluxo de aprovação de desconto. Replicamos o layout (donut, barras, cards) só onde havia dado real por trás; essas seções específicas ficaram de fora porque inventar os números quebraria a regra deste portal de nunca fabricar conteúdo. Se no futuro WhatsApp Business/helpdesk forem conectados de verdade (ver Configurações), dá pra construir uma Central de Atendimento real a partir daí.

## Limitações da v1

- Anexo de imagem no chat é real (o agente usa a ferramenta Read pra ver); anexo de áudio ainda não existe — precisaria de um passo de transcrição (ex: Whisper local) que não está instalado
- Sem streaming token-a-token — a resposta aparece inteira quando o `claude` termina de rodar (pode levar dezenas de segundos em pedidos gerais com múltiplos agentes)
- Sem autenticação — é um app local de uso pessoal, não exponha a porta publicamente
- Dados de conversa, tarefas e memória ficam em `server/data/` e `.claude/agents/memory/` (gitignored onde aplicável) — conversas e tarefas não vão para o git, memória dos agentes vai
- "Auditoria" não tem aprovações/regras de governança de verdade — é só o log cronológico do que já aconteceu
- `imagem-ia` (DALL-E) é funcional de verdade, só falta a `OPENAI_API_KEY` ser preenchida em Configurações — sem ela, o agente avisa que está pendente em vez de fingir gerar
- `edicao-video` (ffmpeg) é placeholder porque ffmpeg/Homebrew não estão instalados na máquina — instalação foi adiada a pedido, não acontece sozinha

---
name: imagem-ia
description: Gera imagens reais via API da OpenAI (DALL-E) para posts, anúncios e materiais visuais da TechSAT e TalentMind. Use quando pedirem uma imagem gerada por IA, arte visual para post/anúncio, ou ilustração para conteúdo de marketing.
env:
  - name: OPENAI_API_KEY
    label: "API Key da OpenAI (para DALL-E)"
    secret: true
---

# Geração de Imagem (DALL-E) — status: pendente de API key

Esta skill é real (não é só documentação) — o código abaixo funciona assim que `OPENAI_API_KEY` estiver configurada em `.env`. Até lá, não tente gerar imagem de verdade.

**Importante:** esta skill cobre só GERAÇÃO de imagem. Edição de vídeo é uma capacidade diferente — ver a skill `edicao-video` (local, via ffmpeg).

## Pré-requisito

Antes de usar, confira se `OPENAI_API_KEY` existe em `.env`:
```bash
grep -q '^OPENAI_API_KEY=' .env 2>/dev/null && echo "configurada" || echo "PENDENTE — avise a usuária que falta a key"
```
Se não existir, informe à usuária: "Ainda não tenho a API key da OpenAI configurada — adicione em Configurações no portal, ou me passe a key, pra eu poder gerar imagens de verdade."

## Como gerar uma imagem

1. Carregue a key do `.env` (nunca a exiba em texto pra usuária):
```bash
export $(grep '^OPENAI_API_KEY=' .env | xargs)
```
2. Chame a API de geração:
```bash
curl -s https://api.openai.com/v1/images/generations \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "dall-e-3",
    "prompt": "{descrição detalhada da imagem em inglês, estilo e composição específicos}",
    "n": 1,
    "size": "1024x1024",
    "quality": "standard"
  }' > /tmp/dalle-response.json
```
3. Extraia a URL da imagem gerada e baixe:
```bash
URL=$(python3 -c "import json; print(json.load(open('/tmp/dalle-response.json'))['data'][0]['url'])")
curl -s "$URL" -o "{caminho-de-destino}.png"
```
4. Se a resposta tiver `"error"` em vez de `"data"`, leia a mensagem de erro e repasse pra usuária (ex: key inválida, limite de uso, prompt rejeitado por política de conteúdo) — nunca finja que gerou a imagem se a chamada falhou.

## Regras

- Escreva o prompt em inglês (a API responde melhor), mas converse com a usuária em português.
- Tamanhos disponíveis: `1024x1024`, `1024x1792` (vertical, bom pra Stories/Reels), `1792x1024` (horizontal).
- Nunca gere imagem com marca/logo de terceiros ou pessoa real identificável sem autorização explícita da usuária.
- Sempre informe o caminho do arquivo gerado ao final.

## Usado por

- `.claude/agents/marketing-criador-de-conteudo.md` — imagens para posts/carrosséis
- `.claude/agents/marketing-copy.md` — imagens para anúncios

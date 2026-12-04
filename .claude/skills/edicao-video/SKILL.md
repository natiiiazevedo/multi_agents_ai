---
name: edicao-video
description: Edita vídeo localmente (cortar, juntar, legendar, converter formato/resolução) via ffmpeg para TechSAT e TalentMind. Use quando pedirem para cortar, juntar, legendar, redimensionar ou converter um vídeo — diferente da skill imagem-ia, que gera imagem, não edita vídeo.
requires_local_tool: ffmpeg
---

# Edição de Vídeo (ffmpeg) — status: placeholder (ffmpeg não instalado)

`ffmpeg` (ferramenta local gratuita de edição de vídeo) e o Homebrew não estão instalados nesta máquina ainda. Essa instalação foi adiada a pedido da usuária — não instale sozinho sem perguntar de novo, já que é uma mudança no sistema, não só no projeto.

## O que fazer enquanto ffmpeg não está instalado

Confira antes de qualquer tentativa:
```bash
which ffmpeg
```
Se retornar vazio, informe à usuária: "Edição de vídeo real precisa do ffmpeg, que ainda não está instalado nesta máquina. Posso instalar agora (Homebrew + ffmpeg) se você autorizar, ou você instala quando quiser." Nunca tente editar vídeo sem essa ferramenta — não existe alternativa sem instalação local ou uma API paga (fora de escopo por enquanto).

## Quando ffmpeg estiver instalado

Receitas comuns (adaptar caminhos/parâmetros ao pedido):

**Cortar um trecho:**
```bash
ffmpeg -i entrada.mp4 -ss 00:00:10 -to 00:00:30 -c copy saida.mp4
```

**Juntar vídeos (mesma codificação):**
```bash
# lista.txt: uma linha "file 'caminho.mp4'" por vídeo, na ordem
ffmpeg -f concat -safe 0 -i lista.txt -c copy saida.mp4
```

**Adicionar legenda vinda de um .srt:**
```bash
ffmpeg -i entrada.mp4 -vf subtitles=legenda.srt saida.mp4
```

**Redimensionar pra formato vertical (Stories/Reels, 1080x1920):**
```bash
ffmpeg -i entrada.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2" saida.mp4
```

**Converter formato:**
```bash
ffmpeg -i entrada.mov -c:v libx264 -c:a aac saida.mp4
```

Sempre confira se o arquivo de saída foi gerado (`test -s saida.mp4`) antes de informar sucesso à usuária — nunca declare uma edição concluída sem essa checagem.

## Usado por

- `.claude/agents/marketing-criador-de-conteudo.md` — cortes e formatação de vídeo para redes sociais

import { useRef, useState } from "react";
import type { Thread, UploadedImage } from "../types";
import { tagFor } from "../agentTags";
import { renderMarkdown } from "../markdown";
import { api } from "../api";

interface Props {
  thread: Thread | null;
  sending: boolean;
  onSend: (text: string, images: UploadedImage[]) => void;
}

export function ChatView({ thread, sending, onSend }: Props) {
  const [draft, setDraft] = useState("");
  const [pendingImages, setPendingImages] = useState<UploadedImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!thread) {
    return (
      <main className="chat-view empty-state">
        <p>escolha um agente, ou ❯ novo pedido geral na barra lateral</p>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!draft.trim() && pendingImages.length === 0) || sending) return;
    onSend(draft.trim(), pendingImages);
    setDraft("");
    setPendingImages([]);
  };

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploadError(null);
    setUploading(true);
    try {
      const uploaded = await Promise.all(Array.from(files).map((f) => api.uploadImage(f)));
      setPendingImages((prev) => [...prev, ...uploaded]);
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Erro ao enviar imagem");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function removePending(url: string) {
    setPendingImages((prev) => prev.filter((img) => img.url !== url));
  }

  const headerSlug = thread.mode === "direct" ? thread.agentSlug! : "orquestrador";

  return (
    <main className="chat-view">
      <header className="chat-header">
        <span className="chat-header-prompt">natalia@techsat:~$</span>
        <span className="tag">{tagFor(headerSlug)}</span>
        <span className="chat-header-agent">{thread.mode === "direct" ? thread.agentSlug : "pedido-geral"}</span>
        {thread.mode === "orchestrate" && <span className="chat-header-tag">— roteamento automático entre agentes</span>}
      </header>

      <div className="messages">
        {thread.messages.length === 0 && <div className="sidebar-empty">(sem mensagens — escreva abaixo)</div>}
        {thread.messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            {msg.role === "assistant" && msg.agentsCalled && msg.agentsCalled.length > 0 && (
              <div className="agents-called">
                acionados:{" "}
                {msg.agentsCalled.map((a, j) => (
                  <span key={j} className="agent-chip" title={a.description}>
                    [{tagFor(a.subagentType)}] {a.subagentType}
                  </span>
                ))}
              </div>
            )}
            <div className="bubble">
              {msg.images && msg.images.length > 0 && (
                <div className="bubble-images">
                  {msg.images.map((url, j) => (
                    <img key={j} src={url} alt="anexo" />
                  ))}
                </div>
              )}
              {msg.role === "assistant" ? renderMarkdown(msg.text) : msg.text}
            </div>
            {msg.role === "assistant" && typeof msg.costUsd === "number" && (
              <div className="cost-tag">${msg.costUsd.toFixed(4)}</div>
            )}
          </div>
        ))}
        {sending && (
          <div className="message assistant">
            <div className="bubble typing">processando</div>
          </div>
        )}
      </div>

      {uploadError && <div className="error-banner">{uploadError}</div>}

      {pendingImages.length > 0 && (
        <div className="pending-images">
          {pendingImages.map((img) => (
            <div key={img.url} className="pending-image">
              <img src={img.url} alt="anexo" />
              <button type="button" onClick={() => removePending(img.url)} aria-label="remover anexo">
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <form className="composer" onSubmit={handleSubmit}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          multiple
          style={{ display: "none" }}
          onChange={(e) => handleFiles(e.target.files)}
        />
        <button
          type="button"
          className="attach-btn"
          disabled={sending || uploading}
          onClick={() => fileInputRef.current?.click()}
          title="Anexar imagem"
        >
          {uploading ? "…" : "📎"}
        </button>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="digite sua mensagem — enter envia, shift+enter quebra linha"
          rows={3}
          disabled={sending}
        />
        <button type="submit" disabled={sending || uploading || (!draft.trim() && pendingImages.length === 0)}>
          enviar
        </button>
      </form>
    </main>
  );
}

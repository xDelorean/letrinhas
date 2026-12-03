# Plano de Evolução — Letrinhas

Base atual: 8 modos de jogo, 100 palavras ilustradas (Níveis 1, 2 e 3), 26 mini-frases, suporte a teclado físico, áudio em pt-BR (`Web Audio` + `speechSynthesis` com ajuste fonético), álbum de figurinhas, suporte multi-usuário com perfis infantis (PIN opcional de 4 dígitos), backend Python + SQLite (`server.py`) e empacotamento Docker.

---

## Fase 1 — Ganhos rápidos (alto impacto, baixo esforço)

- [ ] **Áudio natural pré-gravado**: aproveitar o suporte a `wordObj.audio` em `js/audio.js` (com fallback automático para TTS) usando áudios limpos em MP3/OGG para as 100 palavras, sílabas e letras, eliminando variações de voz entre Android, iOS, Windows e Linux.
- [ ] **Transformar em PWA instalável**: adicionar `manifest.json`, ícones e Service Worker leve para permitir instalar na tela inicial de celulares/tablets e rodar em tela cheia.

---

## Fase 2 — Evolução pedagógica (aprendizado adaptativo)

- [ ] **Registro de erros e uso de dicas por palavra (SQLite)**: expandir `profile_progress` para registrar erros e dicas além de `count` e `modes`, permitindo:
  - repetição espaçada (priorizar palavras em que a criança teve mais dúvida);
  - adaptação automática de ajuda (ex.: dica visual após 3 tentativas incorretas seguidas).

---

## Fase 3 — Área de Pais / Professor (protegida por PIN)

- [ ] **Painel de acompanhamento**: visão consolidada dos perfis exibindo palavras dominadas por modo, palavras com maior dificuldade e evolução semanal.
- [ ] **Palavras personalizadas da família/turma**: cadastro de palavras extras no SQLite (nomes da criança, familiares, pets) com foto/ícone e gravação opcional de voz pelo microfone do navegador.
- [ ] **Configurações pedagógicas travadas por perfil**: definir opções de apoio adequadas à idade (ex.: *Letras Intrusas*, *minúsculas*, *Cores nas vogais*) bloqueadas contra alteração acidental pela criança.

---

## Fase 4 — Engajamento infantil saudável

- [x] **Medalhas e conquistas gentis** no álbum (ex.: completar uma categoria inteira ou concluir todas as palavras de um modo).
- [x] **Melhorias no Álbum**: filtrar por estrelas/modos pendentes e celebrar quando uma palavra completar todos os modos.
- [x] **Mais avatares e temas visuais de perfil** desbloqueáveis conforme o progresso no álbum.

---

## Fase 5 — Acesso pela internet e escala

- [ ] **Publicação com HTTPS**: configurar proxy reverso (ex.: Caddy) na frente do container para HTTPS automático (necessário para PWA e gravação de microfone fora de `localhost`).
- [ ] **Backup automático do SQLite**: rotina agendada usando `sqlite3 .backup` para preservar com segurança o progresso dos perfis.
- [ ] **Separação por turmas ou famílias**: agrupar perfis por código de sala/família caso o mesmo servidor atenda múltiplos grupos independentes.

---

## Priorização sugerida por cenário

- **Uso em casa (1–3 crianças):** começar pela **Fase 1** (áudios naturais + PWA) seguida de **palavras personalizadas com voz da família**.
- **Uso escolar / várias famílias:** priorizar **separação por turmas/salas**, **Painel do Professor** e **HTTPS + backup automático**.

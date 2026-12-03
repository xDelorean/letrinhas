# Plano de Evolução — Letrinhas

Base atual: 5 modos de jogo, 100 palavras ilustradas (Níveis 1, 2 e 3), áudio em pt-BR (`Web Audio` + `speechSynthesis`), álbum de figurinhas, suporte multi-usuário com perfis infantis (PIN opcional de 4 dígitos), backend Python + SQLite (`server.py`) e empacotamento Docker.

---

## Fase 1 — Ganhos rápidos (alto impacto, baixo esforço)

- [x] **Ativar progressão por nível (`level`)**: aproveitar o campo `level` (`1` e `2`) já existente em `js/words.js` para oferecer seletor *Fácil / Médio / Todos* (ou desbloqueio progressivo) e criar um nível 3 com dígrafos (`CH`, `NH`, `LH`, `RR`, `SS`) e acentos (`ã`, `é`, `ó`, `ç`).
- [ ] **Áudio natural pré-gravado**: aproveitar o suporte a `wordObj.audio` em `js/audio.js` (com fallback automático para TTS) usando áudios limpos em MP3/OGG para as 52 palavras, sílabas e letras, eliminando variações de voz entre Android, iOS, Windows e Linux.
- [ ] **Transformar em PWA instalável**: adicionar `manifest.json`, ícones e Service Worker leve para permitir instalar na tela inicial de celulares/tablets e rodar em tela cheia.
- [ ] **Ajustar pronúncia fonética no TTS**: refinar no fallback de voz do navegador os casos `F/L/R/S` (`éfe`, `éle`, `érre`, `ésse`), `O` isolado (`ô`) e vogais abertas/fechadas nas sílabas faladas.

---

## Fase 2 — Evolução pedagógica (aprendizado adaptativo)

- [ ] **Registro de erros e uso de dicas por palavra (SQLite)**: expandir `profile_progress` para registrar erros e dicas além de `count` e `modes`, permitindo:
  - repetição espaçada (priorizar palavras em que a criança teve mais dúvida);
  - adaptação automática de ajuda (ex.: dica visual após 3 tentativas incorretas seguidas).
- [ ] **Novos modos de jogo**:
  - **Qual sílaba falta?** (ponte entre *Qual letra falta?* e *Monte com sílabas*);
  - **Caça-rima / Som inicial** (consciência fonológica: identificar figuras que começam ou rimam com o mesmo som);
  - **Mini-frases** (nível avançado: montar 2–3 palavras simples, ex.: *"O GATO PULA"*).
- [ ] **Suporte a teclado físico no computador**: permitir digitar letras diretamente no teclado além de clicar e arrastar.

---

## Fase 3 — Área de Pais / Professor (protegida por PIN)

- [ ] **Painel de acompanhamento**: visão consolidada dos perfis exibindo palavras dominadas por modo, palavras com maior dificuldade e evolução semanal.
- [ ] **Palavras personalizadas da família/turma**: cadastro de palavras extras no SQLite (nomes da criança, familiares, pets) com foto/ícone e gravação opcional de voz pelo microfone do navegador.
- [ ] **Configurações pedagógicas travadas por perfil**: definir opções de apoio adequadas à idade (ex.: *Letras Intrusas*, *minúsculas*, *Cores nas vogais*) bloqueadas contra alteração acidental pela criança.

---

## Fase 4 — Engajamento infantil saudável

- [ ] **Medalhas e conquistas gentis** no álbum (ex.: completar uma categoria inteira ou concluir todas as palavras de um modo).
- [ ] **Melhorias no Álbum**: filtrar por estrelas/modos pendentes e celebrar quando uma palavra completar todos os modos.
- [ ] **Mais avatares e temas visuais de perfil** desbloqueáveis conforme o progresso no álbum.

---

## Fase 5 — Acesso pela internet e escala

- [ ] **Publicação com HTTPS**: configurar proxy reverso (ex.: Caddy) na frente do container para HTTPS automático (necessário para PWA e gravação de microfone fora de `localhost`).
- [ ] **Backup automático do SQLite**: rotina agendada usando `sqlite3 .backup` para preservar com segurança o progresso dos perfis.
- [ ] **Separação por turmas ou famílias**: agrupar perfis por código de sala/família caso o mesmo servidor atenda múltiplos grupos independentes.

---

## Priorização sugerida por cenário

- **Uso em casa (1–3 crianças):** começar pela **Fase 1** (áudios naturais + PWA + níveis) seguida de **palavras personalizadas com voz da família**.
- **Uso escolar / várias famílias:** priorizar **separação por turmas/salas**, **Painel do Professor** e **HTTPS + backup automático**.

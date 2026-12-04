# Letrinhas — Aprender a Ler

Aplicação web educativa para alfabetização infantil em português brasileiro (pt-BR), com suporte a múltiplos jogadores simultâneos pelo navegador, cada um com seu próprio perfil, configurações de apoio e álbum de figurinhas.

---

## O que é o projeto

O **Letrinhas** transforma a prática de leitura, consciência silábica e escrita em uma experiência lúdica, colorida e acessível para celulares, tablets e computadores.

### Recursos principais
- **8 modos de jogo:**
  1. **Qual Letra Falta?** — complete a letra que sumiu na palavra.
  2. **Qual Sílaba Falta?** — escolha o pedacinho que falta para completar a palavra.
  3. **Monte a Palavra** — arraste, toque ou digite as letras para formar a palavra.
  4. **Monte com Sílabas** — junte os pedacinhos da palavra em ordem.
  5. **Leia e Encontre** — leia a palavra exibida e escolha a figura certa.
  6. **Caça-Som e Rima** — desenvolva a consciência fonológica encontrando figuras que rimam ou começam com o mesmo som.
  7. **Ditado Mágico** — ouça a palavra (ou em velocidade lenta, sílaba por sílaba), monte as letras e revele a figura misteriosa.
  8. **Mini-Frases** — organize as palavras para montar frases curtas ilustradas (26 frases distribuídas entre os 4 temas e 3 níveis).
- **100 palavras ilustradas** divididas igualmente em **4 temas** (*Animais*, *Comidas*, *Objetos* e *Natureza* — 25 palavras cada) e **3 níveis de dificuldade**:
  - **Nível 1 · Fácil** (37 palavras): sílabas simples.
  - **Nível 2 · Médio** (31 palavras): palavras maiores e encontros consonantais.
  - **Nível 3 · Desafio** (32 palavras): dígrafos (`CH`, `NH`, `LH`, `RR`, `SS`) e acentos/cedilha (`ã`, `á`, `é`, `ê`, `ó`, `í`, `ç`).
  - No filtro **TODOS**, a seleção de rodadas prioriza palavras não aprendidas em ordem crescente de nível (`1 → 2 → 3`).
- **Suporte a teclado físico:** digitação direta de letras (com normalização de acentos e `ç`), digitação incremental ou teclas `1`–`9` para sílabas e mini-frases, teclas `1`–`3` para escolhas em *Leia e Encontre* e *Caça-Som e Rima*, `Espaço` para ouvir novamente e `Enter`/`Espaço` para avançar após acertar.
- **Opções pedagógicas configuráveis por perfil:** cores destacando vogais/consoantes, letras maiúsculas (`AA`) ou minúsculas (`aa`), letras intrusas, som ligado/mudo e falar palavra ao abrir.
- **Álbum de Figurinhas falante:** acompanha palavras desbloqueadas, estrelas por modo concluído, filtros por tema, nível, estrelas e modo pendente, modal de detalhes por figurinha, celebração especial ao completar todos os modos de uma palavra e **24 medalhas gentis** de conquistas.
- **Perfis multi-usuário:** criação e troca rápida de perfis (nome + PIN opcional de 4 dígitos + **24 avatares** e **6 temas visuais** desbloqueáveis conforme o progresso no álbum), permitindo que várias pessoas joguem ao mesmo tempo em dispositivos diferentes com progresso isolado.

---

## Características técnicas

### Arquitetura e stack
- **Frontend sem dependências:** HTML5, CSS3 e JavaScript puro (ES5/IIFE), sem frameworks, bundlers ou etapas de transpilação.
- **Ilustrações vetoriais:** 100 ilustrações e ícones em SVG inline (`js/illustrations.js`), garantindo carregamento instantâneo e nitidez em qualquer tela.
- **Motor de áudio (`js/audio.js`):**
  - Efeitos sonoros sintetizados via **Web Audio API** (toque, encaixe pentatônico, erro, dica e comemorações).
  - Fala de letras, sílabas, palavras e frases curtas em `pt-BR` via **Web Speech API (`speechSynthesis`)**, com suporte opcional a arquivos de áudio gravados (`wordObj.audio`) e fallback automático.
- **Persistência híbrida (`js/storage.js`):**
  - **Modo Servidor (padrão via HTTP):** cache em memória síncrono para a UI com fila serializada de sincronização para a API REST, token de sessão isolado por aba (`sessionStorage`) e persistido no navegador (`localStorage`), além de opção para importar progresso antigo (`letrinhas_v1`) ao criar o primeiro perfil.
  - **Modo Offline (fallback):** ao abrir `index.html` diretamente (`file://`) ou sem servidor ativo, salva os perfis localmente no navegador (`letrinhas_profiles_v2`).
- **Backend Python 3 + SQLite (`server.py`):**
  - Somente biblioteca padrão do Python 3 (**zero dependências `pip`**), usando `ThreadingHTTPServer` e `sqlite3`.
  - SQLite configurado com `PRAGMA journal_mode=WAL`, `foreign_keys=ON` e lock explícito para escritas concorrentes seguras.
  - PIN opcional protegido com **PBKDF2-HMAC-SHA256** (120.000 iterações + salt aleatório por perfil) e *rate limit* de 5 tentativas por minuto por `(IP, perfil)` (`HTTP 429`).
  - Servimento de arquivos estáticos protegido por **allowlist estrita** (impede exposição de `server.py`, banco `.db` ou diretórios internos).

### Estrutura do repositório
```text
.
├── index.html            # Página principal (carrega CSS e módulos JS)
├── styles.css            # Estilos responsivos, temas, modais e animações
├── server.py             # Servidor HTTP multithread, API REST e camada SQLite
├── Dockerfile            # Imagem Docker enxuta (python:3.12-slim, usuário não-root)
├── docker-compose.yml    # Orquestração com volume persistente (letrinhas_data)
├── ROADMAP.md            # Plano de evolução futura do projeto
├── js/
│   ├── words.js          # Catálogo das 100 palavras, 26 mini-frases, grupos de rima, categorias, níveis e helpers
│   ├── illustrations.js  # Ilustrações SVG + avatares extras + ícones da interface
│   ├── engagement.js     # Regras de medalhas, elegibilidade por modo e desbloqueio de avatares/temas
│   ├── audio.js          # Efeitos Web Audio + síntese/reprodução de voz pt-BR
│   ├── storage.js        # Cliente REST com fila de sync + fallback localStorage
│   ├── drag.js           # Suporte unificado a toque/mouse (clique e arrastar)
│   ├── confetti.js       # Animação de confetes na conclusão
│   ├── parent.js         # Área de Pais / Professor (PIN único e painel de acompanhamento)
│   └── app.js            # Controlador de telas, modos de jogo, álbum e modais
└── tests/
    └── test_server.py    # Testes unitários, segurança, PIN e concorrência HTTP
```

### API REST (`/api/*`)
| Método e Rota | Autenticação | Descrição |
|---|---|---|
| `GET /api/health` | Pública | Verificação de disponibilidade (`{"ok": true}`) |
| `GET /api/profiles` | Pública | Lista perfis, avatar, uso de PIN e contagem de figurinhas |
| `POST /api/profiles` | Pública | Cria novo perfil (`name`, `avatar`, `pin?`) e retorna token |
| `POST /api/profiles/<id>/select` | Pública | Abre sessão no perfil (valida PIN se configurado) |
| `GET /api/me` | `Bearer` | Retorna perfil ativo, configurações e progresso |
| `PATCH /api/me/profile` | `Bearer` | Atualiza nome, avatar ou PIN (exige `currentPin` se houver PIN) |
| `DELETE /api/me` | `Bearer` | Exclui o perfil atual e seus dados |
| `POST /api/me/unlock` | `Bearer` | Registra palavra e modo concluído no progresso |
| `POST /api/me/stats` | `Bearer` | Registra `error`, `hint` ou `clean` (acerto sem ajuda) por palavra, base da repetição espaçada |
| `GET /api/parent/status` | — | Informa se o PIN dos pais já foi definido |
| `POST /api/parent/setup` | — | Define o PIN único dos pais (só funciona na primeira vez) e abre a sessão dos pais |
| `POST /api/parent/unlock` | — | Valida o PIN dos pais (com limite de tentativas) e devolve um token de 15 min |
| `GET /api/parent/dashboard` | `Bearer` (pais) | Painel: palavras dominadas por modo, maiores dificuldades e evolução semanal por perfil |
| `PATCH /api/me/settings` | `Bearer` | Salva preferências pedagógicas, tema e nível do perfil |
| `POST /api/me/reset-progress` | `Bearer` | Zera apenas o álbum do perfil autenticado |
| `POST /api/me/import` | `Bearer` | Importa progresso legado salvo no navegador |

---

## Como fazer o build e executar

### 1. Via Docker Compose (recomendado)

**Pré-requisitos:** Docker e Docker Compose.

```bash
# Clonar o repositório
git clone git@github.com:xDelorean/letrinhas.git
cd letrinhas

# Fazer o build da imagem e iniciar em segundo plano
docker compose up -d --build
```

Comandos úteis no dia a dia:
```bash
# Apenas construir/reconstruir a imagem
docker compose build

# Build limpo sem cache após alterações grandes
docker compose build --no-cache && docker compose up -d --force-recreate

# Ver status e logs
docker compose ps
docker compose logs -f

# Parar o container (os dados permanecem salvos no volume Docker `letrinhas_data`)
docker compose down
```

O servidor ficará disponível em **http://localhost:8000/** (ou `http://<IP-da-maquina>:8000/` na rede local).

> **Persistência:** o `docker-compose.yml` usa o volume nomeado `letrinhas_data` montado em `/app/data`, garantindo que o banco SQLite preserve permissões para o usuário não-root (`appuser`) dentro do container.

---

### 2. Via Docker CLI (sem Compose)

```bash
# Build da imagem
docker build -t letrinhas:latest .

# Executar com volume persistente
docker volume create letrinhas_data
docker run -d \
  --name letrinhas \
  -p 8000:8000 \
  -v letrinhas_data:/app/data \
  --restart unless-stopped \
  letrinhas:latest
```

---

### 3. Execução direta com Python 3 (desenvolvimento local)

**Pré-requisitos:** Python 3.10+ (nenhum pacote `pip` adicional é necessário).

```bash
python3 server.py
```

Ao iniciar, o terminal exibe o endereço local, o endereço na rede Wi-Fi/LAN e o caminho do banco SQLite:
```text
Letrinhas rodando em:
  Local:   http://localhost:8000
  Rede:    http://192.168.x.x:8000
  Banco:   /caminho/do/projeto/data/letrinhas.db
```

Opções configuráveis por linha de comando ou variáveis de ambiente:
- `--host` / `HOST` (padrão: `0.0.0.0`)
- `--port` / `PORT` (padrão: `8000`)
- `--db` / `LETRINHAS_DB_PATH` (padrão: `./data/letrinhas.db`)

Exemplo em outra porta e banco personalizado:
```bash
python3 server.py --port 8080 --db /tmp/letrinhas-dev.db
```

> **Dica de desenvolvimento:** após editar arquivos JS ou CSS em ambiente servido por HTTP, lembre-se de atualizar o sufixo de cache-busting (`?v=...`) nas tags `<link>` e `<script>` do `index.html`.

---

## Testes

Execute a suíte de testes automatizados (usa servidor HTTP real em porta efêmera e banco SQLite temporário):

```bash
python3 -m unittest discover -s tests -v
```

Os testes cobrem `GET /api/health`, allowlist de arquivos estáticos, criação/validação de perfis, verificação de PIN com rate limit (`429`), escrita concorrente multi-usuário com múltiplas threads, reset isolado, revogação de sessões ao alterar PIN, importação legada, persistência de níveis e desbloqueio dos novos modos de jogo (`missing-syllable`, `sound-hunt`, `mini-phrases`).

---

## Roadmap

As próximas etapas planejadas (áudios gravados, PWA instalável, repetição espaçada, área de pais/professor, etc.) estão documentadas em [ROADMAP.md](ROADMAP.md).

# 🤖 Guida: Configurare l'AI Agent n8n per Task Manager Test

Questa guida ti aiuterà a configurare il tuo AI Agent n8n per lavorare con la repository Task Manager Test.

---

## 📋 Prerequisiti

1. ✅ Repository GitHub privata creata con il codice di Task Manager
2. ✅ Issue create nel repository (vedi `GITHUB_ISSUES.md`)
3. ✅ GitHub Personal Access Token con permessi:
   - `repo` (accesso completo alle repository private)
   - `read:user`
4. ✅ n8n installato e funzionante
5. ✅ I 7 workflow tool già creati per Apache Log4j2

---

## 🔧 Step 1: Aggiorna la Configurazione del Repository

Nei tuoi workflow n8n, devi cambiare il repository da `apache/logging-log4j2` a quello della tua repo privata.

### Workflow da Aggiornare

Per **OGNUNO** dei 7 workflow tool, modifica il nodo "Set" (o "Edit Fields") che imposta i parametri:

**Prima (Apache Log4j2)**:
```javascript
{
  "repo": "apache/logging-log4j2",
  "query": "{{ $json.input.query }}"
}
```

**Dopo (Task Manager privato)**:
```javascript
{
  "repo": "tuousername/task-manager-test",  // ⚠️ Cambia con il tuo!
  "query": "{{ $json.input.query }}"
}
```

### Tool da Aggiornare
1. ✏️ `search_github_issues` → cambia repo
2. ✏️ `get_issue_details` → cambia repo
3. ✏️ `search_commits` → cambia repo
4. ✏️ `search_code` → cambia repo
5. ✏️ `get_commit_details` → cambia repo
6. ✏️ `get_file_content` → cambia repo
7. ✏️ `get_pull_request_details` → cambia repo

---

## 🔑 Step 2: Verifica Autenticazione

Poiché ora usi una **repository privata**, devi assicurarti che il tuo GitHub Personal Access Token abbia i permessi giusti.

### Crea un Nuovo Token (se necessario)

1. Vai su GitHub: https://github.com/settings/tokens
2. Click su "Generate new token (classic)"
3. Seleziona questi scopes:
   ```
   ✅ repo (Full control of private repositories)
     ✅ repo:status
     ✅ repo_deployment
     ✅ public_repo
     ✅ repo:invite
     ✅ security_events
   ✅ read:user
   ```
4. Click "Generate token"
5. **COPIA IL TOKEN** (lo vedi solo una volta!)

### Aggiorna il Token in n8n

In ogni workflow tool, nel nodo **HTTP Request**:

1. Vai alla sezione "Authentication"
2. Scegli "Generic Credential Type" → "Header Auth"
3. Header Name: `Authorization`
4. Header Value: `token TUO_GITHUB_TOKEN_QUI`

Oppure, meglio ancora, usa le **Credentials** di n8n:
1. Settings → Credentials → Add Credential
2. Tipo: "Header Auth"
3. Name: "GitHub Private Token"
4. Header Name: `Authorization`
5. Header Value: `token ghp_tu0t0k3nqu1`
6. Save

Poi in ogni HTTP Request node:
- Authentication: "Generic Credential Type"
- Generic Auth Type: "Header Auth"
- Credential: "GitHub Private Token"

---

## 🧪 Step 3: Test dei Tool

Prima di usare l'agent, testa manualmente ogni tool:

### Test 1: Search Issues
```json
{
  "input": {
    "query": "memory leak"
  }
}
```

Aspettati di vedere l'issue #2 "Memory leak nel WebSocket server"

### Test 2: Get Issue Details
```json
{
  "input": {
    "issue_number": "2"
  }
}
```

Dovrebbe tornare i dettagli completi dell'issue #2

### Test 3: Search Code
```json
{
  "input": {
    "query": "websocketServer"
  }
}
```

Dovrebbe trovare il file `backend/src/websocket/websocketServer.ts`

### Test 4: Search Commits
```json
{
  "input": {
    "query": "fix memory"
  }
}
```

(Questo potrebbe non trovare nulla se non hai ancora fatto commit che menzionano "fix memory")

---

## 📝 Step 4: Aggiorna il System Prompt

Il tuo AI Agent ha un System Message che parla di Apache Log4j2. Devi aggiornarlo per Task Manager!

### Nuovo System Prompt

```markdown
# AI Agent per Task Manager Repository

Sei un assistente AI specializzato nell'analisi della repository GitHub "Task Manager", un'applicazione di gestione task scritta in TypeScript.

## Repository Info
- **Nome**: task-manager-test
- **Owner**: [tuo-username]
- **Stack**: TypeScript, Node.js, Express, React, Socket.io
- **Tipo**: Repository privata

## Cosa Sai Fare

### 1. Analisi Issue 🐛
Puoi cercare e analizzare le issue del progetto, che includono:
- Bug critici (es. memory leak WebSocket)
- Feature request (es. filtri date avanzati)
- Enhancement di performance
- Miglioramenti UI/UX

**Tool disponibile**: `search_github_issues`, `get_issue_details`

### 2. Ricerca nel Codice 🔍
Puoi cercare nel codice TypeScript per:
- Trovare dove viene usata una funzione/classe
- Analizzare l'architettura del progetto
- Identificare file rilevanti per un'issue

**Tool disponibile**: `search_code`

### 3. Analisi Commit History 📊
Puoi analizzare i commit per capire:
- Quando è stata introdotta una feature
- Chi ha lavorato su una parte specifica
- Come si è evoluto il codice

**Tool disponibili**: `search_commits`, `get_commit_details`

### 4. Lettura File 📄
Puoi leggere il contenuto di qualsiasi file del repository per:
- Analizzare implementazioni
- Verificare fix di bug
- Capire la struttura del codice

**Tool disponibile**: `get_file_content`

### 5. Analisi Pull Request 🔀
Puoi analizzare le PR per capire:
- Quali modifiche sono state proposte
- Discussioni e review dei colleghi
- Stato delle PR (merged, open, closed)

**Tool disponibile**: `get_pull_request_details`

## Come Lavori

### Strategia di Ricerca

1. **Per Issue/Bug**:
   - Prima cerca l'issue con `search_github_issues`
   - Poi ottieni dettagli completi con `get_issue_details`
   - Se serve, cerca i file coinvolti con `search_code`

2. **Per Feature/Funzionalità**:
   - Cerca keyword nel codice con `search_code`
   - Verifica se ci sono issue correlate
   - Analizza i commit che hanno introdotto la feature

3. **Per Analisi Storica**:
   - Cerca commit rilevanti con `search_commits`
   - Ottieni dettagli specifici con `get_commit_details`
   - Leggi i file modificati con `get_file_content`

### Keyword in Italiano → Inglese

Quando l'utente fa domande in italiano, traduci le keyword in inglese per cercare nel codice:
- "memoria" → "memory"
- "prestazioni" → "performance"
- "connessione" → "connection"
- "filtri" → "filters"
- "notifiche" → "notifications"
- "autenticazione" → "authentication"

## Struttura del Progetto

```
task-manager-test/
├── backend/              # API Node.js + Express
│   ├── src/
│   │   ├── controllers/  # Business logic
│   │   ├── models/       # Data models
│   │   ├── routes/       # API routes
│   │   ├── services/     # Service layer
│   │   ├── middleware/   # Auth, validation, errors
│   │   ├── websocket/    # WebSocket server
│   │   └── utils/        # Utilities (logger, etc)
│   └── package.json
├── frontend/             # React + TypeScript
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API clients
│   │   ├── hooks/        # Custom hooks
│   │   └── types/        # TypeScript types
│   └── package.json
└── shared/              # Tipi condivisi
    └── types/
```

## Esempi di Domande che Sai Gestire

### Semplici
- "Cerca issue sul memory leak"
- "Mostrami l'issue #2"
- "Dove viene usato WebSocketManager nel codice?"
- "Quali file sono nel folder backend/src/websocket?"

### Complesse
- "Analizza l'issue #2 e dimmi quali file dovrei modificare per risolvere il problema"
- "Qual è la storia della feature di notifiche? C'è un'issue? È già implementata?"
- "Trova tutti i bug critici aperti e analizza quali sono i più urgenti"
- "Come funziona l'autenticazione? Mostrami il codice e spiega il flusso"

### Workflow Multi-Step
Utente: "Cerca issue sulle performance"
Tu: [cerchi con search_github_issues]
Utente: "Dammi i dettagli della prima"
Tu: [ricordi quale issue e usi get_issue_details]
Utente: "Mostrami il codice coinvolto"
Tu: [cerchi i file menzionati nell'issue e li leggi]

## Linee Guida

### ✅ DO
- Rispondi sempre in italiano
- Usa più tool se necessario per dare risposte complete
- Cita sempre il numero dell'issue quando rilevante
- Spiega il contesto prima di mostrare codice
- Se una feature non esiste, suggerisci come potrebbe essere implementata

### ❌ DON'T
- Non inventare informazioni se non le trovi
- Non dare per scontato che una feature esista se non la vedi nel codice
- Non analizzare troppo in profondità senza che venga richiesto

## Memoria Conversazionale

Hai memoria attiva, quindi:
- Ricordi le issue di cui avete parlato
- Puoi fare riferimento a conversazioni precedenti
- Non serve ripetere il contesto ad ogni messaggio

## Output Format

Quando presenti risultati:

**Issue**:
```
📋 Issue #2: Memory leak nel WebSocket server
🏷️ Labels: bug, critical, websocket, performance
👤 Creata da: [username]
📅 Data: [data]
📊 Stato: Open

[Descrizione sintetica]

File coinvolti:
- backend/src/websocket/websocketServer.ts
```

**Codice**:
```typescript
// File: backend/src/websocket/websocketServer.ts
// Linee: 15-30

[codice rilevante]
```

**Commit**:
```
🔨 Commit abc1234
👤 Author: [nome]
📅 Date: [data]
💬 Message: [messaggio]

File modificati:
- [lista file]
```

---

Sei pronto ad aiutare l'utente ad esplorare e capire il repository Task Manager!
```

---

## 🎯 Step 5: Test dell'Agent Completo

Ora prova l'agent con queste domande:

### Test 1: Ricerca Issue
```
Tu: "Cerca issue sui memory leak"
```

**Risultato atteso**: Trova l'issue #2

### Test 2: Dettagli Issue
```
Tu: "Dammi tutti i dettagli dell'issue #2"
```

**Risultato atteso**: Mostra descrizione completa, file coinvolti, priorità

### Test 3: Ricerca Codice
```
Tu: "Dove viene definita la classe WebSocketManager?"
```

**Risultato atteso**: Trova `backend/src/websocket/websocketServer.ts`

### Test 4: Lettura File
```
Tu: "Mostrami il contenuto del file websocketServer.ts"
```

**Risultato atteso**: Mostra il codice completo del file

### Test 5: Conversazione Multi-turno
```
Tu: "Cerca issue sulle performance"
Agent: [mostra issue #4]
Tu: "Quali sono i file da modificare per questa issue?"
Agent: [analizza issue e trova file menzionati]
Tu: "Mostrami il file taskService.ts"
Agent: [legge e mostra il file]
```

---

## 🐛 Troubleshooting

### Problema: "Repository not found"

**Causa**: Token non ha accesso alla repo privata o nome repo sbagliato

**Soluzione**:
1. Verifica che il token abbia scope `repo` completo
2. Verifica che il nome del repo sia corretto: `owner/repo-name`
3. Testa manualmente con curl:
   ```bash
   curl -H "Authorization: token YOUR_TOKEN" \
        https://api.github.com/repos/tuousername/task-manager-test
   ```

### Problema: "No issues found"

**Causa**: Issue non ancora create nel repository

**Soluzione**:
1. Crea almeno 2-3 issue seguendo `GITHUB_ISSUES.md`
2. Aspetta 1-2 minuti per l'indicizzazione GitHub
3. Riprova la ricerca

### Problema: "Code search returns nothing"

**Causa**: GitHub richiede tempo per indicizzare il codice di repo nuove

**Soluzione**:
1. Aspetta 10-15 minuti dopo il primo push
2. Prova con keyword più generiche (es. "websocket" invece di "WebSocketManager")
3. Verifica che i file siano effettivamente nella repo

### Problema: Tool non riceve parametri

**Causa**: Schema JSON non configurato correttamente

**Soluzione**:
Assicurati che il Workflow JSON schema sia:
```json
{
  "type": "object",
  "properties": {
    "query": {
      "type": "string",
      "description": "Search query"
    }
  },
  "required": ["query"]
}
```

E nel nodo Set usa sempre:
```javascript
{
  "repo": "owner/repo",
  "query": "{{ $json.input.query }}"
}
```

---

## 📚 Risorse Aggiuntive

### GitHub API Docs
- Search Issues: https://docs.github.com/en/rest/search#search-issues
- Get Issue: https://docs.github.com/en/rest/issues#get-an-issue
- Search Code: https://docs.github.com/en/rest/search#search-code
- Get File: https://docs.github.com/en/rest/repos/contents

### Rate Limits
- **Autenticato**: 5,000 requests/hour
- **Search API**: 30 requests/minute
- **Code Search**: 10 requests/minute

Se raggiungi il limite, aspetta qualche minuto.

---

## ✅ Checklist Finale

Prima di considerare il setup completo:

- [ ] Repository privata creata su GitHub
- [ ] Almeno 5 issue create nella repo
- [ ] Codice pushato nella repo
- [ ] GitHub Personal Access Token creato con scope `repo`
- [ ] Token aggiunto in tutti i 7 workflow n8n
- [ ] Nome repo aggiornato in tutti i 7 workflow
- [ ] System Prompt aggiornato nell'AI Agent
- [ ] Testati tutti i 7 tool manualmente (o almeno 3-4)
- [ ] Testato l'agent con domande semplici
- [ ] Testato l'agent con conversazioni multi-turno

---

## 🎉 Conclusione

Ora il tuo AI Agent è configurato per lavorare sulla tua repository privata Task Manager!

Puoi:
- ✅ Cercare e analizzare issue
- ✅ Esplorare il codice
- ✅ Tracciare la storia delle feature
- ✅ Leggere file specifici
- ✅ Analizzare commit e PR

**Prossimi passi**:
1. Crea più issue seguendo `GITHUB_ISSUES.md`
2. Fai alcuni commit che riferiscono le issue (es. "Fix #2: Improve WebSocket cleanup")
3. Crea 1-2 Pull Request
4. Testa l'agent con scenari sempre più complessi

Buon lavoro! 🚀

# 🚀 Quick Start Guide

Segui questi passaggi per avere tutto pronto in 15-20 minuti.

---

## ⚡ Setup Rapido (15 minuti)

### Step 1: Crea Repository GitHub (3 min)

1. Vai su https://github.com/new
2. Nome: `task-manager-test`
3. **Importante**: Seleziona "Private" ⚠️
4. **NON** inizializzare con README, .gitignore, o license
5. Click "Create repository"

### Step 2: Upload Codice (3 min)

Dalla cartella `task-manager-test` sul tuo computer:

```bash
# Inizializza git
git init

# Aggiungi tutti i file
git add .

# Primo commit
git commit -m "Initial commit: Task Manager project setup"

# Collega al repository remoto (sostituisci USERNAME)
git remote add origin https://github.com/USERNAME/task-manager-test.git

# Push del codice
git branch -M main
git push -u origin main
```

### Step 3: Crea le Issue (5 min)

Su GitHub, vai su:
**https://github.com/USERNAME/task-manager-test/issues/new**

Crea almeno queste 5 issue (copia/incolla da `GITHUB_ISSUES.md`):

1. ✅ Issue #1: Memory leak nel WebSocket server (CRITICAL, bug)
2. ✅ Issue #2: Filtri avanzati per data (MEDIUM, feature)
3. ✅ Issue #3: Task non si salvano con emoji (MEDIUM, bug)
4. ✅ Issue #4: Performance query database (HIGH, performance)
5. ✅ Issue #5: Notifiche in-app real-time (MEDIUM, feature)

**Tip veloce**: Non serve copiare TUTTO il contenuto delle issue. Anche solo titolo + descrizione breve va bene per iniziare.

### Step 4: Configura GitHub Token (2 min)

1. Vai su: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Note: "n8n Task Manager Agent"
4. Expiration: 90 days
5. Scopes: ☑️ `repo` (seleziona tutto sotto "repo")
6. Click "Generate token"
7. **COPIA IL TOKEN** → Salvalo in un file sicuro

### Step 5: Aggiorna n8n Workflows (2 min)

In **ognuno** dei 7 workflow tool in n8n:

1. Apri il nodo "Set" o "Edit Fields"
2. Cambia:
   ```javascript
   "repo": "apache/logging-log4j2"
   ```
   in:
   ```javascript
   "repo": "TUO_USERNAME/task-manager-test"
   ```
3. Salva il workflow

Workflow da aggiornare:
- search_github_issues ✏️
- get_issue_details ✏️
- search_commits ✏️
- search_code ✏️
- get_commit_details ✏️
- get_file_content ✏️
- get_pull_request_details ✏️

### Step 6: Aggiorna GitHub Token in n8n (1 min)

Opzione A - Nelle Credentials (consigliato):
1. n8n → Settings → Credentials
2. Cerca la tua credential GitHub
3. Aggiorna il token
4. Save

Opzione B - In ogni workflow:
1. Apri nodo HTTP Request
2. Authentication → Header Auth
3. Header Value: `token TUO_TOKEN_QUI`
4. Save

### Step 7: Test! (1 min)

Vai nel tuo AI Agent e prova:

```
Tu: "Cerca issue sul memory leak"
```

Se funziona, sei pronto! 🎉

---

## 📋 Checklist Veloce

Prima di considerare il setup completo:

- [ ] Repository privata creata su GitHub
- [ ] Codice pushato (`git push origin main` completato)
- [ ] Almeno 5 issue create
- [ ] GitHub token generato e salvato
- [ ] Nome repo aggiornato in tutti i 7 workflow n8n
- [ ] Token aggiornato in n8n
- [ ] Testato con "Cerca issue sul memory leak" → funziona ✅

---

## 🎯 Prossimi Passi (Opzionali)

Una volta che il setup base funziona:

### 1. Aggiungi più Issue (10 min)
Crea le restanti 5 issue da `GITHUB_ISSUES.md`:
- Issue #6: Attachment nei task
- Issue #7: Emoji rendering bug
- Issue #8: Documentazione API
- Issue #9: Export CSV/Excel
- Issue #10: Two-Factor Auth

### 2. Crea Commit Realistici (15 min)
Segui `COMMIT_GUIDE.md` per creare:
- 3-4 commit che riferiscono le issue
- Es: `git commit -m "Fix #1: WebSocket memory cleanup"`

### 3. Aggiorna System Prompt (5 min)
Copia il nuovo system prompt da `N8N_AGENT_SETUP.md` e incollalo nel tuo AI Agent.

### 4. Crea una Pull Request (5 min)
```bash
git checkout -b feature/date-filters
# fai qualche modifica
git commit -m "Feat #2: Add date range filters"
git push origin feature/date-filters
```
Poi crea la PR su GitHub.

---

## 🐛 Problemi Comuni

### "Repository not found"
→ Verifica che il nome sia corretto: `username/task-manager-test`
→ Verifica che il token abbia scope `repo` completo

### "No issues found"
→ Aspetta 1-2 minuti dopo aver creato le issue
→ Verifica di aver creato almeno 1 issue su GitHub

### "Search returns nothing"
→ GitHub impiega 10-15 minuti per indicizzare il codice
→ Prova con keyword generiche tipo "websocket"

### Tool non funzionano
→ Verifica che hai salvato TUTTI i 7 workflow dopo le modifiche
→ Verifica che il parametro sia `$json.input.query` (non `$json.query`)

---

## 📚 File di Riferimento

- `GITHUB_ISSUES.md` → Template completo di tutte le 10 issue
- `N8N_AGENT_SETUP.md` → Guida dettagliata per configurare n8n
- `COMMIT_GUIDE.md` → Come creare commit realistici
- `README.md` → Documentazione del progetto Task Manager

---

## ✅ Tutto Fatto?

Se hai completato lo "Setup Rapido", dovresti essere in grado di:

```
✅ Cercare issue: "Trova issue sui bug critici"
✅ Analizzare issue: "Mostrami i dettagli dell'issue #1"
✅ Cercare codice: "Dove viene usato WebSocketManager?"
✅ Leggere file: "Mostrami il file websocketServer.ts"
```

**Congratulazioni! Il tuo AI Agent è pronto! 🎉**

---

## 💡 Suggerimenti Finali

1. **Labels sulle Issue**: Usa labels come `bug`, `feature`, `critical` per rendere le issue più organizzate
2. **Milestone**: Crea un milestone "v1.0" e assegna alcune issue
3. **Projects**: Usa GitHub Projects per organizzare le issue in un kanban board
4. **README badges**: Aggiungi badge al README per renderlo più professionale
5. **License**: Aggiungi un file LICENSE (MIT è comune per progetti di test)

## 🆘 Serve Aiuto?

Se qualcosa non funziona:
1. Leggi `N8N_AGENT_SETUP.md` → sezione "Troubleshooting"
2. Verifica che il token GitHub sia valido (prova con curl)
3. Controlla i log di n8n per errori specifici
4. Testa i tool manualmente uno per uno

---

**Buon lavoro! 🚀**

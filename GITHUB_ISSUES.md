# 📋 GitHub Issues per Task Manager Test Repository

Copia e incolla queste issue nel tuo repository GitHub privato.

---

## Issue #1: 🐛 Memory leak nel WebSocket server

**Labels**: `bug`, `critical`, `websocket`, `performance`

**Descrizione**:
Il server WebSocket sta accumulando memoria nel tempo e non rilascia le connessioni chiuse correttamente. 

### Problema
Dopo circa 2 ore di uptime con ~50 connessioni attive, l'utilizzo di memoria passa da 150MB a oltre 800MB. Il problema si manifesta quando:
- Gli utenti chiudono il browser senza logout esplicito
- Le connessioni vengono interrotte bruscamente
- Si verificano timeout di rete

### Comportamento Atteso
Le connessioni WebSocket dovrebbero essere rimosse dalla memoria quando vengono chiuse, mantenendo l'utilizzo di memoria stabile nel tempo.

### Comportamento Attuale
La Map `connectedUsers` in `websocketServer.ts` continua a crescere perché l'evento `disconnect` non viene sempre triggerato correttamente.

### Riproduzione
1. Avvia il server
2. Connetti 20+ client WebSocket
3. Chiudi i browser senza logout
4. Monitora l'utilizzo di memoria con `htop` o simili
5. La memoria continua a crescere

### Soluzione Proposta
- Implementare heartbeat/ping-pong per verificare connessioni attive
- Aggiungere timeout per connessioni inattive
- Implementare cleanup periodico della Map connectedUsers
- Migliorare gestione evento disconnect

### File Coinvolti
- `backend/src/websocket/websocketServer.ts`
- `backend/src/index.ts`

### Ambiente
- Node.js: v18.17.0
- Socket.io: v4.6.2
- OS: Ubuntu 22.04

### Priorità
🔴 **CRITICAL** - Il server va in out-of-memory in produzione

---

## Issue #2: ✨ Aggiungi filtri avanzati per data nelle task list

**Labels**: `feature`, `frontend`, `enhancement`

**Descrizione**:
Gli utenti hanno richiesto la possibilità di filtrare i task usando range di date personalizzati, non solo i preset (Oggi, Questa settimana, Questo mese).

### User Story
Come utente, voglio poter filtrare i task selezionando una data di inizio e una data di fine personalizzate, così posso vedere i task assegnati in un periodo specifico (es. "Task dal 1 al 15 marzo").

### Requisiti Funzionali
1. Aggiungere date picker per "Data inizio" e "Data fine" nel pannello filtri
2. Il filtro deve supportare:
   - Solo data inizio (tutti i task da quella data in poi)
   - Solo data fine (tutti i task fino a quella data)
   - Range completo (data inizio - data fine)
3. I preset esistenti devono rimanere disponibili
4. Aggiungere pulsante "Cancella filtri data"

### Requisiti Tecnici
- Usare il componente DatePicker di Material-UI
- Aggiungere parametri `startDate` e `endDate` all'API `/api/tasks`
- Filtrare sulla proprietà `dueDate` dei task
- Salvare i filtri in localStorage per persistenza

### Mockup
```
┌─────────────────────────────────────┐
│ Filtri                              │
├─────────────────────────────────────┤
│ ▼ Per data                          │
│   ○ Oggi                            │
│   ○ Questa settimana                │
│   ○ Questo mese                     │
│   ● Range personalizzato            │
│                                     │
│   Da: [📅 01/12/2024]              │
│   A:  [📅 31/12/2024]              │
│                                     │
│   [Applica] [Cancella]             │
└─────────────────────────────────────┘
```

### File da Modificare
- Frontend:
  - `frontend/src/components/TaskList.tsx` (aggiungere UI filtri)
  - `frontend/src/components/DateFilter.tsx` (nuovo componente)
  - `frontend/src/services/taskService.ts` (passare parametri)
  
- Backend:
  - `backend/src/services/taskService.ts` (implementare filtro date)
  - `backend/src/controllers/taskController.ts` (parsing parametri)

### Priorità
🟡 **MEDIUM**

---

## Issue #3: 🐛 Task non si salvano se il titolo contiene emoji

**Labels**: `bug`, `backend`, `validation`

**Descrizione**:
Quando un utente tenta di creare o aggiornare un task con emoji nel titolo (es. "🚀 Deploy to production"), la richiesta fallisce con errore 500.

### Comportamento Atteso
I task dovrebbero supportare emoji nei campi titolo e descrizione, come la maggior parte delle applicazioni moderne.

### Comportamento Attuale
```
POST /api/tasks
{
  "title": "🎉 Feature completata",
  "description": "...",
  ...
}

Response: 500 Internal Server Error
{
  "success": false,
  "message": "Invalid character encoding"
}
```

### Causa Sospetta
Il problema sembra essere nella validazione del middleware o nella gestione dell'encoding del database. Potrebbe essere:
1. Regex di validazione nel middleware che non supporta unicode
2. Collation del database non configurata per utf8mb4
3. Encoding delle richieste HTTP non gestito correttamente

### Riproduzione
1. Vai alla pagina di creazione task
2. Inserisci titolo: "🔥 Urgent fix"
3. Compila gli altri campi
4. Clicca "Crea Task"
5. Errore 500

### Emoji Testate (falliscono tutte)
- 🚀 🎉 🔥 ✅ ❌ 💡 🐛 ⚠️

### Log di Errore
```
[ERROR] ValidationError: Title contains invalid characters
  at validateTask (middleware/validation.ts:12)
```

### Fix Proposto
1. Aggiornare regex validazione per supportare unicode: `/^[\p{L}\p{N}\p{Emoji}\s\-_.,!?]+$/u`
2. Verificare encoding database (deve essere utf8mb4)
3. Aggiungere test specifici per emoji

### File Coinvolti
- `backend/src/middleware/validation.ts`
- Possibilmente configurazione database

### Priorità
🟡 **MEDIUM** - Non blocca il lavoro ma crea frustrazione negli utenti

---

## Issue #4: 📝 Migliorare performance query database per task list

**Labels**: `enhancement`, `performance`, `backend`, `database`

**Descrizione**:
La query per recuperare la lista dei task impiega troppo tempo quando ci sono più di 1000 task nel database.

### Metriche Attuali
- 100 task: ~50ms ✅
- 500 task: ~200ms ⚠️
- 1000 task: ~850ms 🔴
- 5000 task: ~4.2s 🔴🔴

### Problemi Identificati
1. **N+1 Query Problem**: Per ogni task viene fatta una query separata per:
   - Ottenere dettagli dell'utente assegnato
   - Ottenere dettagli del progetto
   - Contare i commenti

2. **Mancanza di Indici**: Le colonne usate nei filtri non hanno indici:
   - `status`
   - `priority`
   - `projectId`
   - `assignedTo`
   - `dueDate`

3. **Fetch di Dati Inutilizzati**: La query base recupera TUTTI i campi, anche quando la UI usa solo un subset

### Obiettivo
Ridurre il tempo di risposta a:
- 1000 task: < 100ms
- 5000 task: < 300ms

### Ottimizzazioni Proposte

#### 1. Usare JOIN invece di query separate
```typescript
// Prima (N+1)
const tasks = await getTasks();
for (const task of tasks) {
  task.assignedUser = await getUser(task.assignedTo);
  task.project = await getProject(task.projectId);
}

// Dopo (1 query)
const tasks = await getTasksWithJoins();
```

#### 2. Aggiungere Indici Database
```sql
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_project ON tasks(projectId);
CREATE INDEX idx_tasks_assigned ON tasks(assignedTo);
CREATE INDEX idx_tasks_due_date ON tasks(dueDate);
CREATE INDEX idx_tasks_created_at ON tasks(createdAt);
```

#### 3. Paginazione
Implementare paginazione per evitare di caricare migliaia di record:
```
GET /api/tasks?page=1&limit=50
```

#### 4. Caching con Redis
Cachare le query più frequenti:
- Lista progetti (cambiano raramente)
- Utenti attivi
- Statistiche dashboard

### File da Modificare
- `backend/src/services/taskService.ts` (ottimizzare query)
- `backend/prisma/schema.prisma` (aggiungere indici)
- `backend/src/controllers/taskController.ts` (aggiungere paginazione)

### Testing
Creare script di load testing con 10k task per verificare miglioramenti.

### Priorità
🟠 **HIGH** - Impatta l'esperienza utente con database grandi

---

## Issue #5: ✨ Implementare notifiche in-app per aggiornamenti task

**Labels**: `feature`, `frontend`, `websocket`

**Descrizione**:
Gli utenti vogliono ricevere notifiche real-time quando:
- Un task a loro assegnato viene modificato
- Vengono menzionati nei commenti
- Un task scade entro 24h
- Un task a cui sono iscritti cambia stato

### User Stories

**US1**: Come utente, voglio vedere un badge di notifica nell'header quando ci sono aggiornamenti, così non devo ricaricare la pagina continuamente.

**US2**: Come utente, voglio poter cliccare sulla notifica per andare direttamente al task correlato.

**US3**: Come utente, voglio poter marcare le notifiche come lette o eliminarle.

### Requisiti Funzionali

#### Frontend
1. Badge notifiche in header con contatore
2. Dropdown con lista notifiche (max 10 più recenti)
3. Ogni notifica mostra:
   - Icona/avatar dell'utente che ha fatto l'azione
   - Messaggio descrittivo
   - Timestamp relativo (es. "2 minuti fa")
   - Stato letto/non letto
4. Click su notifica → navigazione al task
5. Pulsante "Marca tutte come lette"
6. Suono opzionale per nuove notifiche

#### Backend
1. Inviare notifiche WebSocket agli utenti interessati
2. Persistere notifiche nel database
3. API endpoints:
   - `GET /api/notifications` - lista notifiche utente
   - `PUT /api/notifications/:id/read` - marca come letta
   - `DELETE /api/notifications/:id` - elimina notifica
   - `PUT /api/notifications/read-all` - marca tutte come lette

### Tipi di Notifica
```typescript
enum NotificationType {
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TASK_UPDATED = 'TASK_UPDATED', 
  TASK_COMMENTED = 'TASK_COMMENTED',
  TASK_MENTIONED = 'TASK_MENTIONED',
  TASK_DUE_SOON = 'TASK_DUE_SOON',
  TASK_COMPLETED = 'TASK_COMPLETED'
}
```

### Mockup UI
```
┌──────────────────────────────────┐
│  📋 Task Manager    🔔 (3)  👤  │
└──────────────────────────────────┘
                      │
                      ▼
            ┌──────────────────────────┐
            │ 🔔 Notifiche             │
            ├──────────────────────────┤
            │ ● Mario ha commentato    │
            │   "Fix urgente server"   │
            │   2 minuti fa            │
            ├──────────────────────────┤
            │ ○ Task assegnato a te    │
            │   "Implementa API users" │
            │   1 ora fa               │
            ├──────────────────────────┤
            │ ○ Scadenza imminente     │
            │   "Deploy produzione"    │
            │   3 ore fa               │
            ├──────────────────────────┤
            │ [Marca tutte come lette] │
            │ [Vedi tutte →]           │
            └──────────────────────────┘
```

### File Nuovi
- Frontend:
  - `frontend/src/components/NotificationBadge.tsx`
  - `frontend/src/components/NotificationDropdown.tsx`
  - `frontend/src/components/NotificationItem.tsx`
  - `frontend/src/hooks/useNotifications.ts`
  - `frontend/src/services/notificationService.ts`

- Backend:
  - `backend/src/models/Notification.ts`
  - `backend/src/services/notificationService.ts`
  - `backend/src/controllers/notificationController.ts`
  - `backend/src/routes/notificationRoutes.ts`

### Priorità
🟡 **MEDIUM** - Feature molto richiesta dagli utenti

---

## Issue #6: 🔧 Aggiungere supporto per attachment nei task

**Labels**: `feature`, `backend`, `frontend`, `file-upload`

**Descrizione**:
Gli utenti hanno bisogno di allegare file ai task (screenshot, documenti, log, ecc.).

### Requisiti

#### Upload
- Supportare file fino a 10MB
- Formati consentiti: jpg, png, pdf, txt, log, zip, doc, docx, xls, xlsx
- Drag & drop nell'editor task
- Preview per immagini
- Max 5 file per task

#### Storage
- Usare cloud storage (AWS S3, Google Cloud Storage, o Cloudinary)
- Generare URL firmati per il download
- Scansione antivirus dei file uploadati

#### Security
- Validare tipo file (non solo estensione)
- Sanitize nomi file
- Virus scan prima di salvare
- Rate limiting su upload

### API Endpoints
```
POST /api/tasks/:id/attachments - Upload file
GET /api/tasks/:id/attachments - Lista attachment
GET /api/attachments/:id/download - Download file
DELETE /api/attachments/:id - Elimina attachment
```

### Database Schema
```typescript
interface Attachment {
  id: string;
  taskId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  storageUrl: string;
  uploadedBy: string;
  uploadedAt: Date;
}
```

### Priorità
🟢 **LOW** - Nice to have ma non essenziale

---

## Issue #7: 🐛 Le emoji nei task title causano errori di rendering

**Labels**: `bug`, `frontend`, `ui`

**Descrizione**:
Quando un task ha emoji nel titolo, il rendering della card nel kanban board si rompe visivamente.

### Problema
Le emoji non vengono renderizzate correttamente e occupano più spazio del previsto, causando:
- Card troppo alte
- Testo disallineato
- Overflow del contenitore

### Riproduzione
1. Crea task con titolo: "🚀🎉🔥 Super feature"
2. Vai alla vista Kanban
3. Le card con emoji sono più alte delle altre

### Screenshot Necessari
(Aggiungere screenshot del problema)

### Fix Proposto
Usare font che supporti bene le emoji o normalizzare la line-height delle card.

### Priorità
🟢 **LOW**

---

## Issue #8: 📚 Documentazione API mancante

**Labels**: `documentation`, `enhancement`

**Descrizione**:
Manca documentazione completa delle API. Serve:
1. Swagger/OpenAPI spec
2. Esempi di richieste/risposte
3. Guida autenticazione
4. Rate limits
5. Error codes

### Tool Suggerito
- Swagger UI
- Redoc
- Postman Collection

### Priorità
🟡 **MEDIUM**

---

## Issue #9: ✨ Esportare task in formato CSV/Excel

**Labels**: `feature`, `export`, `backend`

**Descrizione**:
Gli utenti manager vogliono esportare i task filtrati in CSV o Excel per reporting.

### Requisiti
- Pulsante "Esporta" nella task list
- Rispettare filtri attivi
- Include tutte le colonne rilevanti
- Nome file: `tasks_export_YYYY-MM-DD.csv`

### Priorità
🟢 **LOW**

---

## Issue #10: 🔐 Implementare Two-Factor Authentication (2FA)

**Labels**: `security`, `feature`, `authentication`

**Descrizione**:
Per migliorare la sicurezza, soprattutto per account admin, implementare autenticazione a due fattori.

### Metodi Supportati
1. TOTP (Google Authenticator, Authy)
2. SMS (opzionale, costo aggiuntivo)
3. Email con codice

### Flusso
1. Utente abilita 2FA in Settings
2. Scansiona QR code con authenticator app
3. Conferma con primo codice
4. Al prossimo login → richiede codice 2FA

### Librerie Suggerite
- `speakeasy` per TOTP
- `qrcode` per generare QR codes

### Priorità
🟢 **LOW** - Security improvement

---

# 📌 Note Finali

Queste issue coprono diversi aspetti del progetto:
- 🐛 **Bug critici** che impattano produzione
- ✨ **Feature** richieste dagli utenti
- 🔧 **Miglioramenti** tecnici e performance
- 📚 **Documentazione** 
- 🔐 **Security**

Crea le issue nel tuo repository GitHub seguendo questo formato. Puoi aggiungere labels, milestone, e assegnare le issue a te stesso o ad altri collaboratori simulati.

Per un'esperienza ancora più realistica, puoi:
1. Creare delle Pull Request che riferiscono alcune issue
2. Aggiungere commenti alle issue simulando discussioni
3. Linkare commit alle issue con messaggi tipo "Fix #2: Implement date filters"

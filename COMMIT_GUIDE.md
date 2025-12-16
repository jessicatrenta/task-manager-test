# 🔨 Guida: Creare Commit Realistici

Dopo aver creato le issue su GitHub, è utile creare alcuni commit che le riferiscono per rendere la repo più realistica e testare meglio l'agent.

## 📝 Template per Commit Messages

GitHub riconosce automaticamente i riferimenti alle issue nei commit. Usa questi pattern:

### Fix di Bug
```bash
git commit -m "Fix #2: Implement WebSocket connection cleanup

- Add heartbeat mechanism with 30s interval
- Implement proper disconnect event handling
- Add periodic cleanup of stale connections
- Reduce memory usage by 75% in tests"
```

### Implementazione Feature
```bash
git commit -m "Feat #3: Add date range filters to task list

- Add DateRangePicker component
- Update TaskService to support startDate/endDate params
- Add filter persistence in localStorage
- Update API documentation"
```

### Enhancement/Refactor
```bash
git commit -m "Perf #4: Optimize task queries with database indexes

- Add indexes on status, priority, projectId columns
- Implement eager loading for related entities
- Reduce query time from 850ms to 95ms for 1000 tasks
- Add pagination support (50 tasks per page)"
```

## 🎯 Commit da Creare (Suggeriti)

### 1. Setup Iniziale
```bash
git add backend/
git commit -m "Initial backend setup with Express and TypeScript

- Setup Express server with CORS and middleware
- Configure TypeScript with strict mode
- Add JWT authentication middleware
- Implement basic task CRUD operations
- Setup Winston logger"
```

### 2. Frontend Setup
```bash
git add frontend/
git commit -m "Initial frontend setup with React and Material-UI

- Setup React 18 with TypeScript
- Configure Redux Toolkit for state management
- Add Material-UI components and theme
- Implement TaskList component with filters
- Add Axios API client with interceptors"
```

### 3. WebSocket Feature
```bash
git add backend/src/websocket/
git commit -m "Add real-time notifications via WebSocket

- Implement Socket.io server
- Add room-based broadcasting for projects
- Emit events for task CRUD operations
- Add authentication for WebSocket connections
- Track connected users in memory map

Related to #5"
```

### 4. Bug Fix (riferisce Issue #2)
```bash
# Prima modifica il file websocketServer.ts aggiungendo un commento
# Es: aggiungere un TODO o un commento che dice "Fixed memory leak"

git add backend/src/websocket/websocketServer.ts
git commit -m "Fix #2: Resolve WebSocket memory leak

The Map of connected users was growing indefinitely because
disconnect events weren't always triggered properly.

Changes:
- Add heartbeat ping/pong mechanism
- Implement timeout for inactive connections (60s)
- Add periodic cleanup of disconnected sockets
- Improve error handling in disconnect handler

Tested with 100 concurrent connections for 4 hours:
- Before: Memory grew from 150MB to 900MB
- After: Memory stable at 180MB

Closes #2"
```

### 5. Feature Implementation (riferisce Issue #3)
```bash
# Modifica TaskList.tsx aggiungendo un commento sulle date
git add frontend/src/components/TaskList.tsx
git commit -m "Feat #3: Implement advanced date filters

Users can now filter tasks using custom date ranges.

Changes:
- Add DateRangePicker component with MUI DatePicker
- Support filtering by startDate, endDate, or both
- Add preset options (Today, This Week, This Month)
- Persist filter selection in localStorage
- Update API to accept date range parameters
- Add tests for date filtering logic

Resolves #3"
```

### 6. Performance Improvement (riferisce Issue #4)
```bash
# Modifica taskService.ts aggiungendo un commento sulle performance
git add backend/src/services/taskService.ts
git commit -m "Perf #4: Dramatically improve task query performance

Query time reduced from 850ms to 95ms for 1000 tasks.

Optimizations:
- Add database indexes on frequently queried columns
- Implement eager loading instead of N+1 queries
- Add result caching for 30 seconds
- Implement pagination (50 tasks per page)
- Only fetch required fields, not all columns

Benchmark results (1000 tasks):
- getAllTasks: 850ms → 95ms (-89%)
- getTaskById: 45ms → 12ms (-73%)
- filterTasks: 920ms → 110ms (-88%)

Partially addresses #4 (caching remains TODO)"
```

### 7. Emoji Bug Fix (riferisce Issue #7)
```bash
git add backend/src/middleware/validation.ts
git commit -m "Fix #7: Support emoji in task titles

Updated validation regex to properly handle unicode characters
including emoji.

Changes:
- Use unicode-aware regex: /^[\p{L}\p{N}\p{Emoji}\s\-_.,!?]+$/u
- Add test cases for various emoji
- Update documentation

Fixes #7"
```

### 8. Documentation
```bash
git add README.md
git commit -m "Docs: Update README with setup instructions

- Add prerequisites section
- Document environment variables
- Add API endpoint reference
- Include troubleshooting guide
- Add screenshots

Addresses #8"
```

## 🔄 Creare una Pull Request Simulata

Dopo alcuni commit, puoi creare un branch e una PR:

```bash
# Crea branch per la feature
git checkout -b feature/date-filters

# Fai i commit relativi alla feature
git commit -m "..."

# Push del branch
git push origin feature/date-filters
```

Poi su GitHub:
1. Crea la Pull Request
2. Nel titolo: "Feature: Add advanced date filters (#3)"
3. Nella descrizione:
   ```markdown
   ## Description
   Implements advanced date filtering for task lists as requested in #3.
   
   ## Changes
   - ✅ Added DateRangePicker component
   - ✅ Updated API to support date parameters
   - ✅ Added filter persistence
   - ✅ Updated documentation
   
   ## Testing
   - Tested with various date ranges
   - Verified persistence across page reloads
   - Checked API response correctness
   
   ## Screenshots
   [Add screenshot here]
   
   Closes #3
   ```
4. Puoi anche "Merge" la PR per avere una storia completa

## 📊 Statistiche Consigliate

Per una repo realistica, crea:
- **10-15 commit** totali
- **2-3 Pull Request** (alcune merged, alcune open)
- **5-8 issue** riferite nei commit
- **2-3 issue** ancora aperte senza commit

## 🎯 Ordine Consigliato

1. Setup iniziali (2 commit)
2. Bug fix memoria (#2) - 1 commit
3. Feature filtri date (#3) - 2-3 commit in un branch + PR
4. Performance optimization (#4) - 1 commit
5. Minor fixes e docs - 2-3 commit

## 💡 Tips

- Usa emoji nei commit per renderli più leggibili
- Riferisci sempre le issue con `#numero`
- Usa `Closes #X`, `Fixes #X`, o `Resolves #X` per chiudere automaticamente le issue
- Aggiungi dettagli nei commit body (dopo la prima riga vuota)
- Simula date diverse con `--date`:
  ```bash
  git commit --date="2024-11-15 10:30:00" -m "..."
  ```

## ✅ Verifica

Dopo aver creato i commit:

1. Vai su GitHub nella tab "Commits"
2. Clicca su un commit
3. Verifica che mostri "Related issues" con link all'issue
4. L'issue dovrebbe mostrare il commit nella timeline

Questo rende la repo molto più realistica per testare il tuo AI Agent! 🎉

# Finals_Q2 – Todo App (React + Vite Frontend)

> **Rodriguez** · Phase 2 Finals · Vite + React + TS

---

## Overview

**Finals_Q2** is the premium frontend application for the Integrated Todo Management System, implementing the Phase 2 requirements with React, Vite, and TypeScript. 

It connects to the `TodoApi` (Finals_Q1) backend over `http://localhost:5000` and features a dark-mode, glassmorphism UI, a robust Context API matching REST operations, dynamic routing, and implements Bonus Challenge A and B logic.

---

## Architecture Patterns Used

| Concept | Implementation |
|---|---|
| **Vite Scaffold** | `react-ts` template for rapid compiling |
| **Routing** | `react-router-dom` providing `/` and `/about` views |
| **Global Theme** | `ThemeContext` tracking state + `index.css` applying CSS variables for glassmorphism |
| **State Context** | `TodoContext` serving as the global store; enforcing immutability & backend syncing |
| **Clean Forms** | `react-hook-form` utilized in `AddTodoForm` for client-side validations |
| **Modals** | Controlled `EditTodoModal` for updating `TodoItem` |

---

## Technical Debt Resolutions (From Audit)

We identified 3 critical logic flaws in the technical audit. They have been resolved natively in this codebase:

1. **Defective filter logic (ID vs Title mismatch)**
   - *Fix:* Deletions correctly filter out the target GUID: `prev.filter(t => t.id !== id)`
2. **Defective update logic (Filter used instead of Map)**
   - *Fix:* Immediate local state updates appropriately use `.map`: `prev.map(t => t.id === id ? { ...t, ...updates } : t)`
3. **Defective Reconciliation (Index used as key)**
   - *Fix:* The `TodoList` component uses `todo.id` inside mapping: `key={todo.id}`

---

## Bonus Challenges Implemented

### Challenge A: The "Focus-Flow" Constraint
**Implemented.** A firm ceiling restricts active tasks to a maximum of 5 items. The `AddTodoForm` automatically calculates capacity, grays itself out, shows a visual warning ("Capacity reached"), and strictly prevents additional items from being added through early `return` checks if `todos.length >= 5`.

### Challenge B: Blockchain-Style Immutability
**Implemented.** 
The backend creates a linked chain of SHA-256 hashes per Todo (`Hash` and `PreviousHash`). 
The `TodoContext` utilizes a `verifyChain` function calling `GET /api/todos/verify` after every state modification.
A globally persisting `BlockchainBanner` sits across all routes. If the chain is valid, it reads "LEDGER SECURE". Should the verification fail (e.g. backend manipulation or bad hash traversal), it flashes intensely displaying "REDACTED / TAMPERED - Ledger verification failed!".

---

## Setup & Execution

### Prerequisites
- Node.js (v18+)
- Ensure `Finals_Q1` (the `.NET Web API`) is actively running on `http://localhost:5000`

### Start Application

1. Install dependencies
```bash
npm install
```

2. Start the Vite dev server
```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`. 
The `package.json` setup is already configured for cross-origin requests accepted by the API.

# Architecture Overview

## Project Type
Professional React application written in TypeScript.

The project follows:
- Clean architecture principles
- Separation of concerns
- Feature-based modular structure
- Strong typing and predictable state

---

## Core Stack

- React (TypeScript)
- Zustand – State Management
- Konva – Canvas & drawing engine
- Axios – HTTP communication
- Feature-based folder architecture

---

## Architectural Principles

### 1. Separation of Concerns

The application is divided into:

- UI Layer (Presentational Components)
- Smart/Container Layer (Orchestration & logic binding)
- State Layer (Zustand stores)
- API Layer (Axios services)
- Canvas Logic Layer (Drawing abstraction over Konva)
- Types Layer (Centralized TypeScript types)

No business logic inside pure UI components.  
No API calls inside components.  
No direct Konva manipulation outside canvas abstraction layer.

---

### 2. Feature-Based Architecture

Each feature is isolated and self-contained.

Features:
- Own components
- Own store
- Own services
- Own types
- Own utils

Shared logic lives only inside `/shared`.

---

### 3. Code Quality Standards

- Strict TypeScript typing
- No usage of `any`
- Small, reusable components
- Clear naming conventions
- No duplicated logic
- Predictable state updates
- Readability over cleverness

---

### 4. UI/UX Philosophy

- Modern and clean design
- Responsive layout
- Clear user feedback
- Smooth canvas interaction
- Performance-aware rendering

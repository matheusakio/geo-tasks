# GeoTasks — Todo List Geoespacial (React + Vite)

Mini-aplicação para gerenciar tarefas com localização no mapa.

## Tecnologias
- Vite + React + TypeScript
- MUI (tema claro cinza/verde)
- React Hook Form v7 + Zod
- TanStack Query v5
- Axios (API mock com interceptors)
- React Leaflet (mapa)
- Recharts (dashboard)
- i18next (pt/en)
- ESLint + Prettier + Husky (pre-commit)
- Vitest (utils)

## Rodando

yarn install
yarn dev
yarn lint
yarn test

## Estrutura

src/
  app/App.tsx
  core/
    api/axios.ts
    i18n/index.ts
    theme/muiTheme.ts
    providers/
      AppProviders.tsx
      SnackProvider.tsx
  features/
      api/{getTodos,createTodo,updateTodo,deleteTodo}.ts
      components/{TodoTable,TodoForm,TodoDetailDrawer,TodoMap,TodoFiltersModal,TodoFilters}.tsx
      hooks/{useTodoFilters.ts}
      pages/{TodosPage,TodoMapPage,TodoDashboardPage}.tsx
      schemas/todo.schema.ts
      types/todo.types.ts
      utils/aggregate.ts

## Funcionalidades

CRUD de tarefas com validação (RHF + Zod)

Filtros (texto, status, prioridade, período) com modal

Tabela com paginação

Mapa (Leaflet) com marcadores por prioridade

Dashboard (status e prioridade)

Toast global (sucesso verde, exclusão vermelho)

Títulos de página dinâmicos (GeoTasks — …)

i18n (pt/en) em todos textos visíveis

##  Mock API

A API é mockada via axios.interceptors dentro de core/api/axios.ts.

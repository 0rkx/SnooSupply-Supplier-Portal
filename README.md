# Fresh Farms Vendor Dashboard

This project is a React-based frontend prototype for a vendor dashboard. It helps QA managers and farm vendors monitor live deliveries, check inventory health, and review daily metrics from a single view. The current implementation focuses on the UI and component structure, using local data to map out how the final dashboard will look and behave before it is connected to a live backend.

## Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Folder Structure](#folder-structure)
- [Important Code Concepts](#important-code-concepts)
- [Architectural Decisions](#architectural-decisions)
- [Data Model](#data-model)
- [Main User Flows](#main-user-flows)
- [Setup Instructions](#setup-instructions)
- [Available Scripts](#available-scripts)
- [Configuration Notes](#configuration-notes)
- [Testing](#testing)
- [Deployment](#deployment)
- [Future Improvements](#future-improvements)
- [Learning Outcomes](#learning-outcomes)
- [Screenshots](#screenshots)
- [License](#license)

## About the Project

The dashboard solves the problem of tracking multiple operational tasks—like active orders and low stock warnings—without needing to open several different tools.

Currently, the application runs entirely on the client side using mock data located in `constants.ts`. This makes sense for the prototype stage, as the main goal is to test the dashboard layout, component interactions, and responsive sidebar behavior. The UI components rely on strict TypeScript interfaces, which means the app is structurally ready to accept real API responses once a backend is introduced.

## Key Features

### Metric Tracking
The `KPICard` component reads from the `KPIS` array to display top-level metrics. It currently shows daily revenue, active deliveries, average review scores, and an urgent dispatch counter.

### Live Order Queue
The `OrderQueue` component renders a list of current orders grouped by status (Pending, Processing, Dispatched). It shows customer details and an active status timer.

### Inventory Health Visualization
The `StockStatus` component breaks down the current inventory based on the `InventoryStats` object. It uses horizontal progress bars to show the percentage of healthy stock versus low or out-of-stock items.

### Top Ingredients List
The `TopSelling` component maps over the `PRODUCTS` array to generate a table of popular items, displaying product images, total units sold, and current stock status.

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | React / TypeScript | Component rendering and strict typing |
| Styling | Tailwind CSS | Utility classes for layout and visual design |
| Build Tool | Vite | Local development server and bundling |
| Data | Local Constants | Mock data for testing the UI without a backend |

## System Architecture

The application uses a standard Single Page Application (SPA) architecture. At this point, the data flow is strictly top-down from local files.

```txt
constants.ts (Mock Data)
  ↓
App.tsx (Main Layout)
  ├── KPICard.tsx
  ├── OrderQueue.tsx
  └── StockStatus.tsx / TopSelling.tsx
```

State management is kept simple, mostly handling UI toggles like the sidebar collapse state directly inside `App.tsx`.

## Folder Structure

```txt
components/
  KPICard.tsx          # Renders individual metric cards
  OrderQueue.tsx       # Renders the list of active orders
  Sidebar.tsx          # Handles the collapsible left navigation
  StockStatus.tsx      # Renders the inventory health bars
  TopSelling.tsx       # Renders the table of top products
App.tsx                # Main application shell combining all components
constants.ts           # Contains the mock data arrays
types.ts               # Shared TypeScript interfaces
vite.config.ts         # Vite build configuration
```

## Important Code Concepts

### Component Isolation
The dashboard is split into distinct components so that the logic for orders is completely separate from the logic for inventory. The `App.tsx` file acts as the grid container, passing the relevant sections of data down as props.

### Typed Data Models
The `types.ts` file acts as the central definition for domain objects. By strongly typing the `Order` and `Product` shapes, the React components know exactly what props to expect. This prevents UI bugs caused by missing data fields.

### Simulated Data Layer
Instead of hardcoding text directly into the HTML, data is imported from `constants.ts`. This acts as a stand-in for an API layer. When a real backend is implemented, these imports can simply be replaced with a `fetch` call or a React Query hook, leaving the UI components untouched.

## Architectural Decisions

### Mock Data Over Immediate Backend Integration
The project relies on `constants.ts` because the priority is to get the frontend layout and workflow right. Waiting to build a database schema before building the UI can slow down UI iteration. The tradeoff is that data cannot be modified or saved yet, but it allows for fast visual testing.

### TypeScript from the Start
Even though this is a prototype, TypeScript was included from day one. Defining `types.ts` early on forces the developer to think about what an `Order` actually consists of (id, customerName, status, qualityGrade). It makes the future transition to a backend much safer.

### Tailwind for Rapid Styling
The project uses Tailwind CSS to style the dashboard quickly. This keeps the CSS tied directly to the components (like the conditional color classes on the order status timers) without needing to maintain separate stylesheet files.

## Data Model

The main entities defined in `types.ts` are:

- **Order**: Represents a single customer order. It tracks `id`, `customerName`, `status` (Pending, Processing, Dispatched), and UI-specific fields like `timerColorBg` for visual priority.
- **Product**: Represents a sellable item. It tracks `id`, `name`, `stockStatus`, and `soldCount`.
- **KPI**: Used for the top-level metrics, tracking a `title`, `value`, and `icon`.
- **InventoryStats**: A simple object that holds percentage values for `healthy`, `low`, and `out` of stock items.

## Main User Flows

### Dashboard Overview
When the app loads, `App.tsx` renders the main dashboard. It reads the mock data arrays and passes them into the KPI, Order, and Inventory components. The user gets an immediate overview of the day's operations.

### Sidebar Navigation Interaction
The user can click the toggle button in the `Sidebar` component to collapse or expand the navigation menu. The `isSidebarCollapsed` state is kept in `App.tsx` and dynamically adjusts the margin of the main content area to accommodate the sidebar width. Note that while links like "Ingredients" and "Payouts" exist in the UI, they do not currently route to different pages.

## Setup Instructions

### Prerequisites
- Node.js
- npm

### Installation
Clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd <repository-folder>
npm install
```

### Environment Variables
The `vite.config.ts` file references the following environment variable. You can create a `.env` file in the root if needed, though the app currently runs mainly on local mock data:

```env
GEMINI_API_KEY=
```

### Running Locally
To start the Vite development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Compiles TypeScript and builds the app for production |
| `npm run preview` | Serves the production build locally to test the output |

## Configuration Notes

- **`vite.config.ts`**: Configures the React plugin and explicitly sets the local development server to use port 3000. It also manages environment variable injection.
- **`tsconfig.json`**: Configures TypeScript compiler options for Vite, including path aliases and strict type checking.

## Testing

Automated tests are not currently included in the codebase.

Realistic areas for future testing include:
- Component tests for `OrderQueue` to verify that orders map to the correct status categories.
- Logic tests for the sidebar toggle state.
- Data fetching tests once an API layer is added.

## Deployment

No deployment configuration files (like `vercel.json` or `netlify.toml`) are present. Because this is a static Vite application, it can generally be deployed directly to services like Vercel, Netlify, or Cloudflare Pages by running the `npm run build` command and serving the `dist` folder.

## Future Improvements

- **Backend Integration**: Replace the `constants.ts` mock data with API calls to a real database like Supabase or PostgreSQL.
- **Client-Side Routing**: Add React Router so that clicking the sidebar links actually changes the page view.
- **State Management**: Introduce Zustand or the React Context API if the dashboard state (like filtering or editing orders) becomes too complex for simple prop drilling.
- **Interactive Forms**: Add the ability to click an order and change its status from "Pending" to "Dispatched."

## Learning Outcomes

This project demonstrates an ability to build clean, component-driven user interfaces. It shows practical decision-making by focusing on the frontend domain model first, using strict TypeScript interfaces to define exactly what the data should look like. It also proves an understanding of layout composition and responsive design using Tailwind CSS.

## Screenshots

Screenshots can be added here to show the main dashboards, workflows, and role-specific views once they are finalized.

## License

License information has not been specified yet.
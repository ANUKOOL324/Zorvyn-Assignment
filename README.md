# FinanceIQ Dashboard 

A robust, interactive, and visually striking finance dashboard built to evaluate frontend architecture, state management, and design intuition.

## Overview

FinanceIQ is a pure frontend application built with **React and Vite**. It features a modern, "dark-mode-first" aesthetic utilizing custom CSS variables, smooth animations, and clean data visualizations. 

This project explicitly focuses on creating a seamless user experience, handling edge cases gracefully, and proving advanced component composition, avoiding heavy off-the-shelf component libraries (like MUI or Bootstrap) to demonstrate raw styling proficiency.

## Key Features

- **Dashboard:** At-a-glance financial summary cards mapped to overall trends, a continuous balance area chart, an interactive donut chart breaking down spending, and a recent transactions feed.
- **Transactions Management:** Full data table view supporting custom filtering (search, category, positive/negative type, date range), column sorting, and CSV export.
- **Role-Based UI:** Header integrated role-switcher.
  - **Admin:** Full read/write capability to add, edit, or delete transactions via modal forms.
  - **Viewer:** Read-only mode where destructive operations and action buttons are safely hidden or disabled.
- **Insights:** Deep-dive cards showing Highest Spending Category, Average Daily Spend, rank-ordered top spending categories with visual progression bars, and a Month-over-Month comparison graph.
- **Local Persistence & Settings:** Application state (transactions and preferences) is securely cached to `localStorage`. Fully responsive and supports Light/Dark theme switching.

## Tech Stack

- **Framework:** React 18 
- **Build Tool:** Vite 5
- **Styling:** Vanilla CSS (CSS Modules approach via custom properties for maximum control)
- **Charts:** Recharts (React wrapper around D3 for lightweight, native charting)
- **Icons:** Lucide React
- **State Management:** React Context API + `useReducer` to simulate a predictable Redux-like global store.

## Installation & Setup

You need Node.js installed.

1. Clone or download the directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`.

## Architecture & Code Structure

The source code follows a clear, scalable pattern:
- `/components` - Modular building blocks (Header, Sidebar, Charts, Table).
- `/pages` - Top-level route containers pulling components together (Dashboard layout, Transactions layout, etc.).
- `/context` - Houses the `AppContext` with a central reducer coordinating global state (similar to Redux but leaner).
- `/data` - Houses `mockData.js`, containing ~70 realistically scaffolded pre-filled transaction records spanning 6 months.
- `/utils` - Home to `helpers.js`, extracting heavy logic (Stats calculation, formatting, advanced table filtering, CSV blob generation).
- `index.css` - Global design system, token variable mapping for robust theming.

Everything handles "0 data" empty states gracefully. Responsive media queries trigger at `1024px`, `768px`, and `480px` standard breakpoints.

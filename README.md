# 🌌 International Fixed Calendar (13-Month Calendar) Explorer

A fully functional, futuristic web application modeling the **International Fixed Calendar (IFC)**, also known as the Cotsworth Plan. This calendar reforms the standard Gregorian year into a uniform system where every month has exactly 28 days, ensuring that any given date always falls on the same weekday year after year.

Built with **React, TypeScript, Tailwind CSS v4**, and featuring a deep space "Cosmic/Antigravity" glassmorphic UI.

---

## 🚀 Key Features

*   **Uniform Monthly Grid**: All months are styled as perfect 4x7 grids (28 days). By default, the 1st of every month is a **Sunday**, meaning **Friday the 13th occurs every single month**!
*   **Dual-Date Converter**: An interactive sidebar widget that translates dates bijectively between the standard Gregorian Calendar and the International Fixed Calendar.
*   **"Sol" (The 13th Month)**: Inserts the 13th month named **Sol** between June and July at the year's solar midpoint.
*   **Intercalary Holidays**:
    *   **Year Day**: The 365th day of the year, placed after December 28. It is a global holiday, belongs to no month, and sits outside the weekly cycle.
    *   **Leap Day**: Inserted after June 28 on leap years, also sitting outside the weekly cycle to preserve calendar alignment.
*   **Event Scheduler**: Illustrates the IFC advantage: scheduling a recurring event (e.g., "Every 18th of the month") locks it to the exact same weekday (Wednesday) forever.
*   **Aesthetics**: Glassmorphism cards, neon accents, and subtle space glow micro-animations.

---

## 🛠️ Tech Stack

*   **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/) (configured with verbatim module syntax)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 💻 Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18 or higher recommended)
*   npm (v9 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/piyush-1803/International-Fixed-Calender.git
   cd International-Fixed-Calender
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To launch the local development server:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to view the application.

### Building for Production

To compile and bundle the application:
```bash
npm run build
```
The output files will be generated in the `dist/` directory.

---

## 📂 Codebase Overview

*   `src/utils/calendar.ts`: Core conversion math (Gregorian ⇄ IFC) mapping dates via Day-of-Year indexing.
*   `src/context/CalendarContext.tsx`: App-wide state, weekday alignment options, and LocalStorage event persistence.
*   `src/components/SidebarConverter.tsx`: Interface for date conversion and system configuration.
*   `src/components/MonthGrid.tsx`: Visual calendar month grids, handling standard and intercalary days.
*   `src/components/YearGridOverview.tsx`: Visual yearly orbit overview displaying all 13 months at a glance.
*   `src/components/EventModal.tsx`: Inspector for scheduling and viewing events.

---

## 🔬 Mathematical Conversion Rules

Both calendars share the exact same number of days in any year (365 in common years, 366 in leap years). Alignment is calculated by mapping dates to their absolute day-of-year index $D$:

1. **Common Year**:
    *   $D \in [1, 364]$: Maps to $M = \lfloor(D-1)/28\rfloor$ and $Day = ((D-1) \bmod 28) + 1$.
    *   $D = 365$: Maps to **Year Day** (December 29 / Intercalary).
2. **Leap Year**:
    *   $D \in [1, 168]$ (Jan 1 to Jun 28): Maps standard.
    *   $D = 169$: Maps to **Leap Day** (June 29 / Intercalary).
    *   $D \in [170, 365]$: Shifts by 1 day, mapping to $M = \lfloor(D-2)/28\rfloor$ and $Day = ((D-2) \bmod 28) + 1$.
    *   $D = 366$: Maps to **Year Day** (December 29 / Intercalary).

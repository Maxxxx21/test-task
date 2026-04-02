# Wallet App

A mobile-first React + TypeScript wallet application that displays credit card balance, daily points, and a list of recent transactions with a detail screen for each one.

---

## Tech Stack

| Tool | Version |
|---|---|
| React | 19 |
| TypeScript | 4.9 |
| FontAwesome | 7 (solid + brands) |
| Create React App | 5 (react-scripts) |

---

## Project Structure

```
src/
├── components/
│   ├── TransactionsList.tsx   # Main screen
│   ├── TransactionsList.css
│   ├── TransactionDetail.tsx  # Detail screen
│   ├── TransactionDetail.css
│   └── TransactionIcon.tsx    # Reusable icon with colored background
├── data/
│   └── transactions.json      # Static test data (10 transactions)
├── types/
│   └── index.ts               # Transaction interface
├── utils/
│   └── index.ts               # Points, date, amount helpers
├── App.tsx                    # Screen router (useState-based)
└── App.css
```

---

## Getting Started

### Prerequisites

- Node.js 16+
- npm 8+

### Installation

```bash
# Clone or unzip the project
cd wallet-app

# Install dependencies
npm install

# Start development server
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

### Other Scripts

```bash
npm test      # Run tests with Jest / React Testing Library
npm run build # Production build → /build
```

---

## Screens

### TransactionsList

The main screen contains four blocks:

**Card Balance Block**
- Maximum card limit is fixed at **$1 500**
- Card balance is a random number generated once on mount (up to $1 500)
- Available amount = limit − balance

**No Payment Due Block**
- Always shows "You've paid your balance." with a checkmark icon

**Daily Points Block**
- Shows the user's points for today, calculated from the current day of the season

**Latest Transactions Block**
- Shows up to 10 transactions loaded from `src/data/transactions.json`
- Each row displays: merchant icon, name, amount, description, date, and an optional cashback badge
- Transactions within the last 7 days show the day name (e.g. "Monday"); older ones show a date (e.g. "9/28/24")
- If a transaction is pending, "Pending ·" appears before the description
- If a transaction was made by an authorized user, their name appears before the date
- Tapping a row opens the **TransactionDetail** screen

### TransactionDetail

Opens when a transaction row is tapped. Shows all fields from the transaction:

- Amount (large hero text, green for Payment, default for Credit)
- Merchant name and date/time
- Status card (Pending / Approved, transaction type, total)
- Details card: Type, Name, Description, Date, Status, Authorized User (if present), Cashback % (if present), Category
- Merchant icon preview
- Back button (chevron-left) returns to the list

---

## Transaction Data Format

Transactions are stored in `src/data/transactions.json` as an array. Each object follows the `Transaction` interface:

```ts
interface Transaction {
  id: string;
  type: 'Payment' | 'Credit'; // Payment = top-up (+), Credit = expense
  name: string;               // Merchant name, e.g. "IKEA"
  description: string;        // Free text description
  amount: number;             // Positive number
  date: string;               // ISO date string, e.g. "2024-10-01"
  pending: boolean;
  authorizedUser: string | null; // Name of another cardholder, or null
  category: string;           // Used to pick the FontAwesome icon
  iconBg: string;             // CSS hex color for the icon background
  cashbackPercent: number | null; // e.g. 3 means 3%
}
```

**Supported categories** and their icons:

| category | Icon |
|---|---|
| `apple` | fa-apple (brand) |
| `payment` | fa-arrow-down |
| `food` | fa-utensils |
| `shopping` | fa-shopping-bag |
| `store` | fa-store |
| anything else | fa-credit-card |

---

## Daily Points Calculation

Points are based on the current **day of the season** (Spring starts March 1, Summer June 1, Autumn September 1, Winter December 1).

| Day of season | Points |
|---|---|
| Day 1 | 2 |
| Day 2 | 3 |
| Day N (N ≥ 3) | `round( points[N-2] × 1.0 + points[N-1] × 0.6 )` |

When points exceed 1 000 they are displayed in **K** format (e.g. 28 745 → "29K").

**Example:** October 2 is day 32 of Autumn (Autumn starts September 1).

The helpers live in `src/utils/index.ts`:

```ts
getDayOfSeason(date)         // → number (1-based day within current season)
calculatePointsForDay(n)     // → points for day n
calculateTodayPoints()       // → points for today
formatPoints(points)         // → "42" or "29K"
```

---

## Icons

The project uses **FontAwesome** via the official React wrapper:

```
@fortawesome/react-fontawesome
@fortawesome/free-solid-svg-icons
@fortawesome/free-brands-svg-icons
```

Every transaction icon renders inside a rounded square whose background color comes from the `iconBg` field in the JSON (e.g. `#1a1a1a` for Apple, `#cc0000` for Target).

---

## Layout Notes

- Only **mobile layout** is implemented
- The app shell (`App.css`) renders a centered phone frame on desktop
- Navigation is handled with a single `useState<Transaction | null>` in `App.tsx` — no router library is required
- Card balance is regenerated on every full page refresh (it is generated at module level outside the component)
# ✈️ SmartVoyage – Travel Planning App

> Made by **Supratim Sarkar** | 2nd Year CSE | VIT Chennai | 2026

## 🚀 Run the Project

```bash
npm install
npm run dev
# → http://localhost:5173
```

## 📁 Project Structure

```
smartvoyage/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx              ← React entry point
    ├── App.jsx               ← Routes & layout wrapper
    ├── index.css             ← Global styles + Tailwind
    ├── api/
    │   └── client.js         ← API helpers (weather, currency)
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx    ← Top nav + bottom mobile nav
    │   │   └── AdminLayout.jsx ← Admin section wrapper
    │   └── shop/
    │       ├── DestCard.jsx  ← Destination card component
    │       └── DestModal.jsx ← Destination detail modal
    ├── context/
    │   ├── AppContext.jsx    ← Global state (page, shared dest/date)
    │   └── TripContext.jsx   ← Trip planner state (itinerary, budget)
    └── pages/
        ├── admin/
        │   └── ProfilePage.jsx
        └── user/
            ├── HomePage.jsx
            ├── ExplorePage.jsx
            ├── FlightsPage.jsx
            ├── ItineraryPage.jsx
            ├── BudgetPage.jsx
            ├── PackingPage.jsx
            ├── CurrencyPage.jsx
            └── CabPage.jsx
```

## 🌟 Features
- 53 destinations (31 domestic + 23 international)
- Day-by-day trip itinerary with start date picker
- Smart packing list generator (climate/terrain-based)
- Live currency rates (frankfurter.app API)
- Live weather (wttr.in API)
- Multi-stop cab fare estimator
- Detailed budget tracker with expense log
- Flight search across all 53 destinations

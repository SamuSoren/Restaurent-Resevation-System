# 🍽️ Restaurant Reservation & Table Management System

🔗 **Live demo:** https://YOUR-USERNAME.github.io/restaurant-reservation-system/

A single-page web app built with React that helps restaurant staff book tables, track reservations, and see which tables are free at any date and time. It prevents double bookings by checking table availability and only offers tables that can seat the party size.

## Features

- **Dashboard** with today's reservations, total bookings, and number of tables
- **Booking form** with validation for name, guest count, date, time, and table, with clear error messages
- **Conflict checking** so the same table can't be booked twice at the same date and time
- **Reservation list** with search by customer name, filter by date, and cancellation
- **Table layout** showing available (green) and booked (red) tables for a selected date and time
- **Data persistence** using the browser's local storage, so reservations survive a page reload
- **Responsive design** for desktop and mobile

## Tech Stack

- React (functional components, `useState`, `useEffect`, `useReducer`)
- React Router (`HashRouter`) for navigation
- Context API for shared state
- CSS Modules, global CSS, and inline styles
- Local Storage for persistence
- GitHub Actions and GitHub Pages for deployment

## Project Structure

```
src/
├── components/     Header, Footer, ReservationForm, ReservationList, TableLayout
├── context/        ReservationContext (useReducer + Context API + local storage)
├── pages/          Home, Reservations, Tables, NewReservation
├── App.js          Routes and layout
├── index.js        App entry point
└── index.css       Global styles
```

## Getting Started

Requires [Node.js](https://nodejs.org) (LTS version).

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/restaurant-reservation-system.git
cd restaurant-reservation-system

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Then open http://localhost:3000 in your browser.

## Build for Production

```bash
npm run build
```

The optimized app is created in the `build` folder.

## Deployment

The app deploys automatically to GitHub Pages through a GitHub Actions workflow (`.github/workflows/deploy.yml`) every time code is pushed to the `main` branch.

## Usage

1. Open **Book a Table** and enter the guest's name, party size, date, and time.
2. Choose from the list of available tables that fit the party.
3. View and search all bookings under **Reservations**, or cancel one if plans change.
4. Check the **Tables** page to see which tables are free at any date and time.

## Notes

Reservations are stored in each visitor's own browser, so data isn't shared between users. Sharing data would need a backend.

## Future Improvements

- Edit existing reservations
- Backend and database for shared data
- User login for staff
- Email or SMS confirmations

## License

This project is open source and available under the [MIT License](LICENSE).

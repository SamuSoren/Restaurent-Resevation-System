import { createContext, useContext, useEffect, useReducer } from "react";

// Step 4: tables are fixed restaurant data. Availability is worked out per date/time.
export const TABLES = [
  { id: 1, capacity: 2 },
  { id: 2, capacity: 2 },
  { id: 3, capacity: 4 },
  { id: 4, capacity: 4 },
  { id: 5, capacity: 6 },
  { id: 6, capacity: 8 },
];

const STORAGE_KEY = "reservations";
const ReservationContext = createContext(null);

// Step 9: useReducer manages add/delete in one place
function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, action.payload];
    case "delete":
      return state.filter((r) => r.id !== action.id);
    default:
      return state;
  }
}

// Step 10: load saved reservations once, on first render
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function ReservationProvider({ children }) {
  const [reservations, dispatch] = useReducer(reducer, [], loadSaved);

  // Step 10: save whenever reservations change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
  }, [reservations]);

  const isTableFree = (tableId, date, time) =>
    !reservations.some(
      (r) => r.tableId === tableId && r.date === date && r.time === time
    );

  return (
    <ReservationContext.Provider
      value={{ reservations, dispatch, tables: TABLES, isTableFree }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export const useReservations = () => useContext(ReservationContext);

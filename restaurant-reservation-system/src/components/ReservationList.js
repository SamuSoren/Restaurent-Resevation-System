import { useState } from "react";
import { useReservations } from "../context/ReservationContext";

export default function ReservationList() {
  const { reservations, dispatch } = useReservations();
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");

  // filter by customer name and date, then sort by date/time
  const shown = reservations
    .filter((r) => r.name.toLowerCase().includes(search.toLowerCase()))
    .filter((r) => !date || r.date === date)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  return (
    <>
      <div className="filters">
        <input placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      {shown.length === 0 && <p>No reservations found.</p>}
      <ul className="list">
        {shown.map((r) => (
          <li key={r.id} className="card item">
            <div>
              <strong>{r.name}</strong> · {r.guests} guest{r.guests > 1 && "s"}
              <br />
              {r.date} at {r.time} · Table {r.tableId}
            </div>
            <button className="btn danger" onClick={() => dispatch({ type: "delete", id: r.id })}>
              Cancel
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

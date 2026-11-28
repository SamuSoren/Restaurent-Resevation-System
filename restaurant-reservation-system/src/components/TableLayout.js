import { useState } from "react";
import { useReservations } from "../context/ReservationContext";

export default function TableLayout() {
  const { tables, isTableFree } = useReservations();
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [time, setTime] = useState("19:00");
  const [onlyFree, setOnlyFree] = useState(false);

  const shown = onlyFree ? tables.filter((t) => isTableFree(t.id, date, time)) : tables;

  return (
    <>
      <div className="filters">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        <label>
          <input type="checkbox" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} /> Available only
        </label>
      </div>
      <div className="tables">
        {shown.map((t) => {
          const free = isTableFree(t.id, date, time);
          return (
            // Step 7: inline style for a dynamic value
            <div key={t.id} className="table" style={{ background: free ? "#dcfce7" : "#fee2e2", borderColor: free ? "#16a34a" : "#dc2626" }}>
              <strong>Table {t.id}</strong>
              <span>Seats {t.capacity}</span>
              <span>{free ? "Available" : "Booked"}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

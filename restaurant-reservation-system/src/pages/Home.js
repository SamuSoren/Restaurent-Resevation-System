import { Link } from "react-router-dom";
import { useReservations } from "../context/ReservationContext";

export default function Home() {
  const { reservations, tables } = useReservations();
  const today = new Date().toLocaleDateString("en-CA");
  const todays = reservations.filter((r) => r.date === today);

  return (
    <>
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="card stat"><strong>{todays.length}</strong> reservations today</div>
        <div className="card stat"><strong>{reservations.length}</strong> total reservations</div>
        <div className="card stat"><strong>{tables.length}</strong> tables</div>
      </div>
      <Link to="/new-reservation" className="btn">Book a Table</Link>
    </>
  );
}

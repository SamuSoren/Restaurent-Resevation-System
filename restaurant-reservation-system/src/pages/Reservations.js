import { useLocation } from "react-router-dom";
import ReservationList from "../components/ReservationList";

export default function Reservations() {
  const { state } = useLocation();
  return (
    <>
      <h2>Reservations</h2>
      {state?.message && <p className="success">{state.message}</p>}
      <ReservationList />
    </>
  );
}

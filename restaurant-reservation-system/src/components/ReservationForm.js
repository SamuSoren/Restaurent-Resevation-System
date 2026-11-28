import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReservations } from "../context/ReservationContext";

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
const empty = { name: "", guests: 2, date: "", time: "", tableId: "" };

export default function ReservationForm() {
  const { tables, isTableFree, dispatch } = useReservations();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty); // controlled inputs (Step 8)
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value, ...(name !== "tableId" && { tableId: "" }) }));
  };

  // filter: only tables that are free at this date/time and big enough
  const options =
    form.date && form.time
      ? tables.filter(
          (t) => t.capacity >= Number(form.guests) && isTableFree(t.id, form.date, form.time)
        )
      : [];

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    const g = Number(form.guests);
    if (!Number.isInteger(g) || g < 1 || g > 8) e.guests = "Guests must be between 1 and 8.";
    if (!form.date) e.date = "Pick a date.";
    else if (form.date < today()) e.date = "Date cannot be in the past.";
    if (!form.time) e.time = "Pick a time.";
    if (!form.tableId) e.tableId = "Choose an available table.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    const tableId = Number(form.tableId);
    if (!isTableFree(tableId, form.date, form.time)) {
      setErrors({ tableId: "Sorry, that table is no longer available." }); // Step 11
      return;
    }
    dispatch({
      type: "add",
      payload: { ...form, id: Date.now(), name: form.name.trim(), guests: Number(form.guests), tableId },
    });
    navigate("/reservations", { state: { message: `Reservation confirmed for ${form.name.trim()}!` } });
  };

  const field = (label, name, input) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {input}
      {errors[name] && <span className="error">{errors[name]}</span>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="card form">
      {field("Name", "name", <input id="name" name="name" value={form.name} onChange={handleChange} />)}
      {field("Guests", "guests", <input id="guests" name="guests" type="number" min="1" max="8" value={form.guests} onChange={handleChange} />)}
      {field("Date", "date", <input id="date" name="date" type="date" min={today()} value={form.date} onChange={handleChange} />)}
      {field("Time", "time", <input id="time" name="time" type="time" value={form.time} onChange={handleChange} />)}
      {field(
        "Table",
        "tableId",
        <select id="tableId" name="tableId" value={form.tableId} onChange={handleChange}>
          <option value="">
            {form.date && form.time ? (options.length ? "Select a table" : "No tables available") : "Pick date & time first"}
          </option>
          {options.map((t) => (
            <option key={t.id} value={t.id}>Table {t.id} (seats {t.capacity})</option>
          ))}
        </select>
      )}
      <button type="submit" className="btn">Confirm Reservation</button>
    </form>
  );
}

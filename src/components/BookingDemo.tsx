import { useState } from 'react';

/** Browser-only illustration of the double-booking problem TutorSlot solves. */
export default function BookingDemo() {
  const [guard, setGuard] = useState(true);
  const [log, setLog] = useState<string[]>([]);

  const race = () =>
    setLog(
      guard
        ? ['Student A: slot 5:00 PM booked.', 'Student B: rejected by the database constraint. Pick another slot.']
        : ['Student A: slot 5:00 PM booked.', 'Student B: slot 5:00 PM booked. The tutor is now double-booked.'],
    );

  return (
    <div className="demo">
      <h4>Try it: two students book 5:00 PM at once</h4>
      <label className="check">
        <input
          id="guard"
          type="checkbox"
          checked={guard}
          onChange={(e) => {
            setGuard(e.target.checked);
            setLog([]);
          }}
        />
        Unique slot constraint on
      </label>
      <button className="btn" onClick={race}>
        Send both bookings
      </button>
      <ul className="log" aria-live="polite">
        {log.map((l) => (
          <li key={l} className={l.includes('double') || l.includes('rejected') ? 'warn' : ''}>
            {l}
          </li>
        ))}
      </ul>
      <small>Simulation that runs in your browser.</small>
    </div>
  );
}

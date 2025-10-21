import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
// import "/.calendarview.css";

export default function CalendarView({ subs }) {
  const events = subs.map(sub => ({
    title: `${sub.name} (${sub.amount} KES)`,
    start: sub.end_date,
  }));

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Calendar View</h2>
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
         
        
      />
    </div>
  );
}

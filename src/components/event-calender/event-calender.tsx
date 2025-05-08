import { useState, ChangeEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const EventCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date("2025-04-01"));

  const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

  const startDay = startOfMonth.getDay();
  const totalDays = endOfMonth.getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleMonthChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setCurrentDate(new Date(currentDate.getFullYear(), parseInt(e.target.value), 1));
  };

  const handleYearChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setCurrentDate(new Date(parseInt(e.target.value), currentDate.getMonth(), 1));
  };

  const renderCalendarCells = () => {
    const cells = [];
    let dayCounter = 1;
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === currentDate.getFullYear() && today.getMonth() === currentDate.getMonth();

    for (let i = 0; i < 42; i++) {
      if (i < startDay || dayCounter > totalDays) {
        cells.push(<div key={i} className="h-24 border border-neutral-800"></div>);
      } else {
        const isToday = isCurrentMonth && dayCounter === today.getDate();
        cells.push(
          <div key={i} className={`h-24 flex justify-center items-center border border-neutral-800 p-1 text-sm ${isToday ? "bg-primary text-black font-bold" : ""}`}>
            <span>{dayCounter}</span>
          </div>
        );
        dayCounter++;
      }
    }
    return cells;
  };

  const currentYear = currentDate.getFullYear();

  return (
    <div className="bg-[#232428] text-white p-6 min-h-screen w-full rounded-xl">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold text-primary">Event Calendar</h1>
          <div className="flex gap-4 items-center">
            <select className="bg-[#2C2D31] px-4 py-2 rounded-md text-sm text-gray-300">
              <option>Event label</option>
            </select>
            <select className="bg-[#2C2D31] px-4 py-2 rounded-md text-sm text-gray-300">
              <option>Event Type</option>
            </select>
            <button className="bg-primary text-black font-semibold px-4 py-2 rounded-md flex items-center gap-2 cursor-pointer">
                <Image src={"/svg/add.svg"} alt="add" width={18} height={24} />
                <span>Add Event</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button onClick={prevMonth}><ChevronLeft /></button>
            <button onClick={() => setCurrentDate(new Date())}>Today</button>
            <button onClick={nextMonth}><ChevronRight /></button>
          </div>
          <div className="flex items-center gap-2">
            <select value={currentDate.getMonth()} onChange={handleMonthChange} className="bg-zinc-800 px-3 py-1 rounded-md text-sm text-white">
              {months.map((month, index) => (
                <option key={index} value={index}>{month}</option>
              ))}
            </select>
            <select value={currentYear} onChange={handleYearChange} className="bg-zinc-800 px-3 py-1 rounded-md text-sm text-white">
              {Array.from({ length: 30 }, (_, i) => 2015 + i).map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          {/* <div className="flex gap-2">
            <button>Month</button>
            <button>Week</button>
          </div> */}
        </div>

        <div className="grid grid-cols-7 border border-neutral-800 rounded-md overflow-hidden">
          {daysOfWeek.map((day, i) => (
            <div key={i} className="text-center py-2 bg-zinc-800 text-sm font-medium border-b border-neutral-700">
              {day}
            </div>
          ))}
          {renderCalendarCells()}
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
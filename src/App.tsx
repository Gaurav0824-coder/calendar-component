import React from "react";
import { CalendarView } from "./components/Calendar/CalendarView";

export const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <CalendarView />
    </div>
  );
};

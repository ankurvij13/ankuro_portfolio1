import { useEffect, useState } from "react";

function Clock() {

  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {

    const updateClock = () => {

      const now = new Date();

      const formattedTime = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const formattedDate = now.toLocaleDateString([], {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      setTime(formattedTime);
      setDate(formattedDate);
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="clock">

      <div className="clock-time">
        {time}
      </div>

      <div className="clock-date">
        {date}
      </div>

    </div>
  );
}

export default Clock;
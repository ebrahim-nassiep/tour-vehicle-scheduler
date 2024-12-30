import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";

interface Booking {
  time: string;
  description: string;
  vehicle: string;
}

const ScheduleCalendar = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [schedules, setSchedules] = useState<Booking[]>([]);

  useEffect(() => {
    // Get bookings from localStorage
    const getBookings = () => {
      const storedBookings = localStorage.getItem("bookings");
      if (storedBookings) {
        const bookings = JSON.parse(storedBookings);
        console.log("Retrieved bookings:", bookings);
        return bookings;
      }
      return [];
    };

    // Filter bookings for selected date
    const filterBookingsForDate = () => {
      const allBookings = getBookings();
      if (date) {
        const selectedDate = date.toISOString().split('T')[0];
        const filteredBookings = allBookings.filter((booking: any) => 
          booking.date === selectedDate
        ).map((booking: any) => ({
          time: booking.time,
          description: `${booking.airport} to ${booking.destination}`,
          vehicle: "Mercedes-Benz S-Class", // Default vehicle assignment
        }));
        console.log("Filtered bookings for date:", selectedDate, filteredBookings);
        setSchedules(filteredBookings);
      }
    };

    filterBookingsForDate();
  }, [date]);

  return (
    <Card className="p-6 animate-fade-in">
      <h2 className="text-2xl font-semibold mb-6">Schedule</h2>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-medium mb-4">
            {date ? date.toLocaleDateString('en-ZA', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
          <div className="space-y-4">
            {schedules.length > 0 ? (
              schedules.map((event, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-md hover:bg-muted/50 transition-colors"
                >
                  <p className="font-medium text-primary">{event.time}</p>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                  <p className="text-sm text-muted-foreground">{event.vehicle}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No schedules for this date</p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ScheduleCalendar;
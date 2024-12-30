import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { useState } from "react";

const ScheduleCalendar = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());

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
          <h3 className="text-lg font-medium mb-4">Today's Schedule</h3>
          <div className="space-y-4">
            {[
              {
                time: "09:00 AM",
                description: "Airport Transfer - JNB to Sandton",
                vehicle: "Mercedes-Benz S-Class",
              },
              {
                time: "02:00 PM",
                description: "City Tour - Johannesburg Highlights",
                vehicle: "BMW X7",
              },
              {
                time: "07:00 PM",
                description: "Airport Transfer - CPT to V&A Waterfront",
                vehicle: "Mercedes-Benz V-Class",
              },
            ].map((event, index) => (
              <div
                key={index}
                className="p-4 border rounded-md hover:bg-muted/50 transition-colors"
              >
                <p className="font-medium text-primary">{event.time}</p>
                <p className="text-sm text-muted-foreground">{event.description}</p>
                <p className="text-sm text-muted-foreground">{event.vehicle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ScheduleCalendar;
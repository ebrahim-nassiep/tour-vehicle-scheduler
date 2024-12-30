import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import DashboardStats from "@/components/DashboardStats";
import ScheduleCalendar from "@/components/ScheduleCalendar";
import VehicleList from "@/components/VehicleList";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container py-8 space-y-8">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">South African Fleet Management</h1>
            <p className="text-muted-foreground">
              Manage your fleet, schedules, and invoices for JNB and CPT operations
            </p>
          </div>
          <Button onClick={() => navigate("/booking")}>
            New Booking
          </Button>
        </div>
        
        <DashboardStats />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ScheduleCalendar />
          <div className="space-y-8">
            <VehicleList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
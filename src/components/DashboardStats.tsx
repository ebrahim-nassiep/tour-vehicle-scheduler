import { Car, Calendar, FileText } from "lucide-react";

const DashboardStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 animate-fade-in">
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/5 rounded-full">
            <Car className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Vehicles</p>
            <h3 className="text-2xl font-semibold">12</h3>
          </div>
        </div>
      </div>
      
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/5 rounded-full">
            <Calendar className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Today's Trips</p>
            <h3 className="text-2xl font-semibold">8</h3>
          </div>
        </div>
      </div>
      
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/5 rounded-full">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending Invoices</p>
            <h3 className="text-2xl font-semibold">5</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
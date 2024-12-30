import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const vehicles = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class",
    status: "Available",
    type: "Luxury Sedan",
    capacity: "4 passengers",
    lastService: "2024-03-15",
  },
  {
    id: 2,
    name: "BMW X7",
    status: "In Service",
    type: "Luxury SUV",
    capacity: "6 passengers",
    lastService: "2024-03-10",
  },
  {
    id: 3,
    name: "Mercedes-Benz V-Class",
    status: "On Trip",
    type: "Luxury Van",
    capacity: "7 passengers",
    lastService: "2024-03-12",
  },
];

const VehicleList = () => {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Vehicle Fleet</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <Card key={vehicle.id} className="p-6 hover:shadow-md transition-shadow duration-200">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold">{vehicle.name}</h3>
                <Badge 
                  variant={
                    vehicle.status === "Available" 
                      ? "default" 
                      : vehicle.status === "In Service" 
                      ? "secondary" 
                      : "outline"
                  }
                >
                  {vehicle.status}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>{vehicle.type}</p>
                <p>{vehicle.capacity}</p>
                <p>Last Service: {vehicle.lastService}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VehicleList;
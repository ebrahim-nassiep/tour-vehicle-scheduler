import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { calculateTransferPrice } from "@/lib/pricing";

const locations = {
  JNB: [
    { id: "sandton", name: "Sandton", basePrice: 650 },
    { id: "rosebank", name: "Rosebank", basePrice: 600 },
    { id: "fourways", name: "Fourways", basePrice: 750 },
  ],
  CPT: [
    { id: "waterfront", name: "V&A Waterfront", basePrice: 450 },
    { id: "camps-bay", name: "Camps Bay", basePrice: 550 },
    { id: "stellenbosch", name: "Stellenbosch", basePrice: 850 },
  ],
};

const Booking = () => {
  const [airport, setAirport] = useState<"JNB" | "CPT">("JNB");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [price, setPrice] = useState<number | null>(null);
  
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCalculatePrice = () => {
    if (!destination || !date || !time || !passengers) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to calculate the price",
        variant: "destructive",
      });
      return;
    }

    const selectedLocation = locations[airport].find(loc => loc.id === destination);
    if (!selectedLocation) return;

    const calculatedPrice = calculateTransferPrice({
      basePrice: selectedLocation.basePrice,
      passengers: parseInt(passengers),
      date: new Date(date),
      time,
    });

    setPrice(calculatedPrice);
    console.log("Price calculated:", calculatedPrice);
  };

  const handleBooking = () => {
    if (!price) return;
    
    // Get existing bookings or initialize empty array
    const existingBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    
    // Add new booking
    const selectedLocation = locations[airport].find(loc => loc.id === destination);
    const newBooking = {
      airport,
      destination: selectedLocation?.name,
      date,
      time,
      passengers,
      price,
    };
    
    // Save updated bookings
    localStorage.setItem("bookings", JSON.stringify([...existingBookings, newBooking]));
    console.log("Booking saved:", newBooking);
    
    toast({
      title: "Booking Confirmed",
      description: `Your transfer has been booked for ${new Date(date).toLocaleDateString()} at ${time}`,
    });
    
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container max-w-2xl py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Book Airport Transfer</h1>
          <p className="text-muted-foreground">
            Book your transfer from {airport} Airport
          </p>
        </div>

        <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Airport</label>
              <Select
                value={airport}
                onValueChange={(value: "JNB" | "CPT") => {
                  setAirport(value);
                  setDestination("");
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select airport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JNB">Johannesburg (JNB)</SelectItem>
                  <SelectItem value="CPT">Cape Town (CPT)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Destination</label>
              <Select value={destination} onValueChange={setDestination}>
                <SelectTrigger>
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent>
                  {locations[airport].map((loc) => (
                    <SelectItem key={loc.id} value={loc.id}>
                      {loc.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Date</label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Time</label>
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Passengers</label>
              <Input
                type="number"
                min="1"
                max="8"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
              />
            </div>
          </div>

          <Button
            className="w-full"
            onClick={handleCalculatePrice}
          >
            Calculate Price
          </Button>

          {price && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-lg font-medium">Total Price</p>
                <p className="text-3xl font-bold">R {price.toFixed(2)}</p>
              </div>
              <Button
                className="w-full"
                onClick={handleBooking}
              >
                Confirm Booking
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;